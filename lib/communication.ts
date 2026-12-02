export type Speaker='you'|'other'
export type Message={id:number;role:Speaker;text:string}
export type Range={start:number;end:number}
export function insertText(draft:string,value:string,range:Range={start:draft.length,end:draft.length}){
 const start=Math.max(0,Math.min(draft.length,range.start)),end=Math.max(start,Math.min(draft.length,range.end))
 const text=value.trim();if(!text)return {text:draft,cursor:start}
 const left=draft.slice(0,start),right=draft.slice(end)
 const before=left&&!/\s$/.test(left)&&! /^[,.;:!?…)}\]]/.test(text)&&!/[([{]$/.test(left)?' ':''
 const after=right&&!/^\s/.test(right)&&! /^[,.;:!?…)}\]]/.test(right)&&!/[([{]$/.test(text)?' ':''
 const inserted=before+text+after
 return {text:left+inserted+right,cursor:left.length+inserted.length}
}
export function restoreMessages(old:Message[],current:Message[]):Message[]{const ids=new Set(old.map(m=>m.id));return [...old,...current.filter(m=>!ids.has(m.id))]}
export type CameraState='idle'|'requesting_permission'|'active'|'stopping'|'permission_denied'|'device_unavailable'|'error'
export function classifyCameraError(error:unknown):CameraState {const name=typeof error==='object'&&error!==null&&'name'in error?String(error.name):'';return name==='NotAllowedError'||name==='SecurityError'?'permission_denied':['NotFoundError','NotReadableError','OverconstrainedError','DevicesNotFoundError'].includes(name)?'device_unavailable':'error'}
export class CameraLifecycle{
 private generation=0
 private stream:MediaStream|null=null
 private element:HTMLVideoElement|null=null
 private current:CameraState='idle'
 constructor(private notify:(s:CameraState)=>void){}
 private publish(s:CameraState){this.current=s;this.notify(s)}
 attach(element:HTMLVideoElement|null){if(this.element&&this.element!==element)this.element.srcObject=null;this.element=element;if(element)element.srcObject=this.stream}
 async start(request:()=>Promise<MediaStream>){
  if(this.current==='active'||this.current==='requesting_permission')return
  const generation=++this.generation;this.publish('requesting_permission')
  try{const stream=await request();if(generation!==this.generation){stream.getTracks().forEach(t=>t.stop());return}
   const tracks=stream.getTracks();if(!tracks.some(t=>t.kind==='video'&&t.readyState==='live')){tracks.forEach(t=>t.stop());this.publish('device_unavailable');return}
   this.stream=stream;for(const track of tracks)track.addEventListener('ended',()=>{if(generation===this.generation){this.release();this.publish('device_unavailable')}},{once:true})
   if(this.element)this.element.srcObject=stream;this.publish('active')
  }catch(e){if(generation===this.generation){this.release();this.publish(classifyCameraError(e))}}
 }
 private release(){this.generation++;const stream=this.stream;this.stream=null;if(this.element)this.element.srcObject=null;stream?.getTracks().forEach(t=>t.stop())}
 stop(){this.publish('stopping');this.release();this.publish('idle')}
 dispose(){this.release();this.current='idle';this.element=null}
}
