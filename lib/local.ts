export function load<T>(key:string,fallback:T):T{try{const raw=localStorage.getItem('sado-new:'+key);return raw===null?fallback:JSON.parse(raw) as T}catch{return fallback}}
export function save(key:string,value:unknown){try{localStorage.setItem('sado-new:'+key,JSON.stringify(value))}catch{}}
export function clearLocal(){try{for(const key of Object.keys(localStorage))if(key.startsWith('sado-new:'))localStorage.removeItem(key)}catch{}}
export async function copyText(text:string){if(!navigator.clipboard)throw Error('clipboard unavailable');await navigator.clipboard.writeText(text)}
export function exportText(text:string){const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='sado-note.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
