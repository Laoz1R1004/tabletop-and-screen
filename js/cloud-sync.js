import {cloudState, coverIds, same, mergeCloud, mergeImages} from './cloud-domain.js';
import {loadState, rememberVerifiedImages, verifiedImages, imageKeys, getImage, loadCloudMeta, applyCloudState, loadLocalRevision} from './storage.js';
import {digest, validateDocument} from './cloud-protocol.js';

const ENDPOINT='https://tabletop-screen-sync.pages.dev/api/sync';
const CREDENTIAL='tts-device-session';
let running=false, timer, status={kind:'loading',message:'正在读取收藏'}, paused=false;
let blocked=()=>false;
const channel=typeof BroadcastChannel==='function' ? new BroadcastChannel('tts-cloud-events') : null;
if(channel)channel.onmessage=()=>{if(!blocked())window.dispatchEvent(new Event('tts-cloud-applied'));};
export function setCloudGuard(guard) {blocked=guard;}
export function cloudStatus() {return status;}
function report(kind,message,extra={}) {
  status={kind,message,...extra};window.dispatchEvent(new CustomEvent('tts-sync-status',{detail:status}));
}
export function isConnected() {return /^[a-f0-9]{64}$/.test(localStorage.getItem(CREDENTIAL)||'');}
export async function loginCloud(pin,legacyKey) {
  const response=await fetch(ENDPOINT+'/session',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(legacyKey?{legacyKey}:{pin}),signal:AbortSignal.timeout(60000)});
  const data=await response.json();
  if(!response.ok)throw Error(({UNAUTHORIZED:'密码不正确',LOGIN_LIMIT:'尝试次数过多，请15分钟后重试',
    COLLECTION_NOT_READY:'请先在原电脑打开一次网页，完成收藏升级'})[data.error]||'暂时无法登录，请稍后重试');
  if(!/^[a-f0-9]{64}$/.test(data.token||''))throw Error('登录响应无效');
  localStorage.setItem(CREDENTIAL,data.token);localStorage.removeItem('tts-cloud-key');paused=false;
  report('loading','正在读取收藏');schedule();
}
async function request(key,query='',options={}) {
  let response;
  const stage=query ? (options.method==='PUT'?'上传封面':'下载封面') : options.method==='PUT'?'保存云端记录':'连接云端';
  try {
    // The server already sends Cache-Control: no-store. A client cache override
    // can add Cache-Control/Pragma headers and fail Safari's CORS preflight.
    response=await fetch(ENDPOINT+query,{...options,
      headers:{...options.headers,Authorization:`Bearer ${key}`},signal:AbortSignal.timeout(60000)});
  } catch(error) {
    throw Object.assign(Error(`${stage}失败：${error.name==='TimeoutError'?'请求超时':'网络请求未完成（Load failed）'}。本地收藏已保留。`),{transient:true});
  }
  if (response.status===409) throw Error('REMOTE_CHANGED');
  if(response.status===401){localStorage.removeItem(CREDENTIAL);report('login','请验证密码');throw Error('请重新验证密码');}
  if (!response.ok) {
    const data=await response.json().catch(()=>({}));
    throw Object.assign(Error(({UNAUTHORIZED:'请重新验证密码',IMAGE_BUDGET_EXCEEDED:'云端图片达到100 MB预算，本地修改已保留',
      IMAGE_SIZE_LIMIT:'单张图片超过8 MB，本地修改已保留',REQUEST_TOO_LARGE:'收藏数据超过云端单次容量限制'})[data.error] || '云端暂不可用，本地收藏保持不变'),{transient:response.status>=500 && !data.error});
  }
  return response;
}
export async function inspectCloud(key) {
  let remote;
  for (let attempt=0;attempt<3;attempt++) {
    try { remote=await (await request(key)).json(); break; }
    catch (error) {
      if (attempt===2 || !navigator.onLine || !isConnected() || (!error.transient && error.name!=='TypeError')) throw error;
      await new Promise(resolve=>setTimeout(resolve,600*2**attempt));
    }
  }
  if (!Number.isSafeInteger(remote.revision) || remote.revision<0 || (remote.document && !validateDocument(remote.document)))throw Error('云端数据格式无效');
  return remote;
}
// Covers get a new ID on replacement. A restore invalidates the index atomically.
async function localImages(state) {
  const [index, keys] = await Promise.all([verifiedImages(), imageKeys()]);
  const verified = new Map((index || []).map(item=>[item.id,item]));
  const present = new Set(keys), manifest=[];
  for (const id of coverIds(state)) {
    if (!present.has(id)) throw Error('本地封面缺失，请恢复完整备份后再同步');
    if (verified.has(id)) {
      manifest.push(verified.get(id));
      continue;
    }
    const original=await getImage(id,'original');
    if (!original) throw Error('LOCAL_CHANGED');
    manifest.push({id,hash:await digest(await original.arrayBuffer()),bytes:original.size,mime:original.type});
  }
  return {manifest,indexed:!!index};
}

// Keep verified blobs only for this device session and unfinished remote revision.
const pendingImages=new Map();
let pendingRevision, pendingKey;
async function downloadImage(key,item,index,total) {
  for(let attempt=0;attempt<3;attempt++) {
    try {
      const blob=await (await request(key,`?image=${item.hash}`)).blob();
      if(blob.size!==item.bytes || await digest(await blob.arrayBuffer())!==item.hash)
        throw Error('IMAGE_INCOMPLETE');
      const original=new Blob([blob],{type:item.mime});
      pendingImages.set(item.hash,original);
      return original;
    } catch(error) {
      // Downloads are immutable and safe to retry. Do not retry authentication errors.
      if(error.message.includes('验证密码'))throw error;
      if(attempt===2)throw Error(`下载第 ${index} / ${total} 张封面失败：${error.message==='IMAGE_INCOMPLETE'?'文件不完整':error.message}。稍后自动重试，原收藏未替换。`);
      report('syncing',`第 ${index} / ${total} 张封面下载中断，重试 ${attempt+1} / 2`);
      await new Promise(resolve=>setTimeout(resolve,800*(attempt+1)));
    }
  }
}
async function prepared(state,selectedImages,localImages,remote,key) {
  if (pendingRevision!==remote.revision || pendingKey!==key) {
    pendingImages.clear();
    pendingRevision=remote.revision;
    pendingKey=key;
  }
  const {manifest}=localImages;
  const localHashes=new Map(manifest.map(i=>[i.id,i.hash]));
  const available=new Map(selectedImages.map(i=>[i.id,i]));
  const complete=new Set((remote.document?.images || []).map(i=>i.hash));
  const images=[], downloaded=[];
  const ids=coverIds(state);
  const transfers=new Map();
  let cursor=0,finished=0;
  async function prepareOne(n) {
    const id=ids[n], known=available.get(id);
    if (known && localHashes.get(id)===known.hash) {
      const item=known;
      if (!complete.has(item.hash)) {
        if (!transfers.has(item.hash)) transfers.set(item.hash,(async()=>{
          const original=await getImage(id,'original');
          if (!original || original.size!==item.bytes || await digest(await original.arrayBuffer())!==item.hash) throw Error('LOCAL_CHANGED');
          return request(key,`?image=${item.hash}`,{method:'PUT',headers:{'x-image-type':item.mime},body:original});
        })());
        await transfers.get(item.hash);
        complete.add(item.hash);
      }
      images[n]=item;
    } else if (known) {
      if(!transfers.has(known.hash))transfers.set(known.hash,pendingImages.get(known.hash) || downloadImage(key,known,n+1,ids.length));
      const original=await transfers.get(known.hash);
      downloaded.push({id,name:'cover',type:known.mime,original,thumbnail:original});
      images[n]=known;
    } else throw Error('封面文件缺失，本地收藏保持不变');
    finished++;
    if (finished===ids.length || finished%5===0) report('syncing',`正在同步封面 ${finished} / ${ids.length}`);
  }
  // Bound memory and connections on phones; finish all workers before returning an error.
  const workers=await Promise.allSettled(Array.from({length:Math.min(3,ids.length)},async()=>{
    while(cursor<ids.length)await prepareOne(cursor++);
  }));
  const failed=workers.find(worker=>worker.status==='rejected');
  if(failed)throw failed.reason;
  return {document:{state,images},downloaded};
}
async function exchange(key) {
  const identity='tabletop-screen-shared-collection';
  const localRevision=await loadLocalRevision();
  const local=cloudState(await loadState());
  const [meta,remote]=await Promise.all([loadCloudMeta(),inspectCloud(key)]);
  // A new device always reads the canonical collection; it never uploads an empty library.
  const source=!meta?.document ? (remote.document?'remote':'local') : null;
  const files=await localImages(local);
  let next, selectedImages, conflict=false;
  if (source==='local') {next=local;selectedImages=files.manifest;}
  else if(source==='remote') {
    if(!remote.document)throw Error('云端尚无收藏，请先从电脑上传');
    next=remote.document.state;selectedImages=remote.document.images;
  } else {
    if(!remote.document)throw Error('云端收藏暂时不可用，本地收藏已保留');
    if(same(local,remote.document.state) && same(files.manifest,remote.document.images) && remote.revision===meta.revision) {
      if(await loadLocalRevision()!==localRevision)throw Error('LOCAL_CHANGED');
      if (!files.indexed) await rememberVerifiedImages(files.manifest,localRevision);
      pendingImages.clear();
      report('synced','已同步', {imageBytes:remote.imageBytes,imageBudget:remote.imageBudget});return;
    }
    const merged=mergeCloud(meta.document.state,local,remote.document.state);
    const imageMerge=mergeImages(meta.document.images,files.manifest,remote.document.images);
    if (merged.conflicts.length || imageMerge.conflicts.length) {
      conflict=true;
      // Keep the entire local version in the atomic checkpoint before showing the canonical version.
      next=remote.document.state;selectedImages=remote.document.images;
      report('waiting','同一条目有新的修改，正在显示云端版本；本机版本已保留');
    } else {
      next=merged.state;selectedImages=imageMerge.images;
    }

  }
  const {document,downloaded}=await prepared(next,selectedImages,files,remote,key);
  // Check both the local state and the user's connection before publishing changes.
  if(blocked() || await loadLocalRevision()!==localRevision || !same(cloudState(await loadState()),local))throw Error('LOCAL_CHANGED');
  if(!source && localStorage.getItem(CREDENTIAL)!==key)throw Error('连接已更换，操作取消');
  let revision=remote.revision;
  if(!same(document,remote.document)) {
    const saved=await (await request(key,'',{method:'PUT',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({expected:remote.revision,document})})).json();
    revision=saved.revision;
  }
  if(blocked())throw Error('LOCAL_CHANGED');
  await applyCloudState(local,next,downloaded,{identity,revision,document,conflict},localRevision);
  pendingImages.clear();
  window.dispatchEvent(new Event('tts-cloud-applied'));
  channel?.postMessage('applied');
  report('synced','已同步', {imageBytes:remote.imageBytes,imageBudget:remote.imageBudget});
}
export async function syncCloud() {
  if(running || paused || !isConnected() || document.hidden)return;
  if(blocked()) return;
  if(!navigator.onLine) {report('offline','离线可编辑，联网后自动同步');return;}
  running=true;
  try {report('syncing','正在检查云端');await exchange(localStorage.getItem(CREDENTIAL));}
  catch(error) {
    if(['REMOTE_CHANGED','LOCAL_CHANGED'].includes(error.message)) {
      report('waiting','保存期间有新修改，正在重新检查');schedule();
    } else report(isConnected()?'error':'login',error.message);
  } finally {running=false;}
}
function schedule() {clearTimeout(timer);timer=setTimeout(syncCloud,1200);}
export function startCloudSync() {
  window.addEventListener('tts-local-save',schedule);
  window.addEventListener('online',schedule);
  window.addEventListener('focus',schedule);
  window.addEventListener('storage',event=>{if(event.key===CREDENTIAL){paused=false;schedule();}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
  setInterval(()=>{if(!document.hidden)syncCloud();},15000);
  if(isConnected())schedule();
  else {
    const legacy=localStorage.getItem('tts-cloud-key');
    if(legacy)loginCloud(null,legacy).catch(error=>report('login',error.message));
    else report('login','输入现有六位密码，打开你的收藏');
  }
}
