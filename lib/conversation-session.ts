'use client'
import { useSyncExternalStore } from 'react'
import type {Message,Speaker,Range} from './communication'
type Session={draft:string;role:Speaker;messages:Message[];range:Range;names:Record<Speaker,string>;font:number;nextId:number}
const empty:Session={draft:'',role:'you',messages:[],range:{start:0,end:0},names:{you:'',other:''},font:24,nextId:1}
let current=empty
const listeners=new Set<()=>void>()
const subscribe=(cb:()=>void)=>{listeners.add(cb);return ()=>{listeners.delete(cb)}}
export function changeSession(fn:(s:Session)=>Session){current=fn(current);listeners.forEach(cb=>cb())}
export function getSession(){return current}
export function useSession(){return useSyncExternalStore(subscribe,getSession,()=>empty)}
