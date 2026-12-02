'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight, AudioLines, BookOpen, Building2, Camera, ChevronRight, Globe2, Home, MessageCircle, Microscope, Mic, Settings, Users, Volume2, Keyboard, Menu, X, ShieldCheck } from 'lucide-react'
import { t, tr, descriptions, sections, type Lang, type Section } from '@/lib/copy'
import { load, save, clearLocal } from '@/lib/local'
import { Connect } from './connect'
import { v } from '@/lib/v11-copy'
import { Homepage } from './homepage'
import { Learn, Access, Community, Research, Feedback, Privacy } from './modules'
const icons={connect:MessageCircle,learn:BookOpen,access:Building2,community:Users,research:Microscope}
const defaults={theme:'system',font:'normal',contrast:false,motion:false}
type Prefs=typeof defaults
function Mark(){return <svg viewBox="0 0 36 36" aria-hidden="true" className="mark"><path d="M7 14C7 8 13 5 18 5h7v8h-7c-2 0-3 1-3 3v4H7z" fill="currentColor"/><path d="M29 22c0 6-6 9-11 9h-7v-8h7c2 0 3-1 3-3v-4h8z" fill="currentColor"/><circle cx="18" cy="18" r="2.4" fill="currentColor"/></svg>}
export function Site({page}:{page:string}){
 const [lang,setLang]=useState<Lang>('uz'),[prefs,setPrefs]=useState<Prefs>(defaults),[ready,setReady]=useState(false),[menu,setMenu]=useState(false)
 useEffect(()=>{const l=load<Lang>('lang','uz');setLang(['uz','ru','en'].includes(l)?l:'uz');setPrefs({...defaults,...load<Prefs>('prefs',defaults)});setReady(true)},[])
 useEffect(()=>{if(!ready)return;document.documentElement.lang=lang;document.documentElement.dataset.theme=prefs.theme;document.documentElement.dataset.font=prefs.font;document.documentElement.dataset.contrast=String(prefs.contrast);document.documentElement.dataset.motion=String(prefs.motion);save('lang',lang);save('prefs',prefs)},[ready,lang,prefs])
 const skipRef=useRef<HTMLAnchorElement>(null)
 const menuRef=useRef<HTMLButtonElement>(null)
 useEffect(()=>{if(!menu)return;const close=(event:KeyboardEvent)=>{if(event.key==='Escape'){setMenu(false);menuRef.current?.focus()}};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[menu])
 useEffect(()=>{const viewport=window.visualViewport;if(!viewport)return;const update=()=>{const active=document.activeElement;const editing=active instanceof HTMLInputElement||active instanceof HTMLTextAreaElement;document.documentElement.dataset.softKeyboard=String(editing&&viewport.height<window.innerHeight-130)};viewport.addEventListener('resize',update);document.addEventListener('focusin',update);document.addEventListener('focusout',update);return()=>{viewport.removeEventListener('resize',update);document.removeEventListener('focusin',update);document.removeEventListener('focusout',update);delete document.documentElement.dataset.softKeyboard}},[])
 useEffect(()=>{
   const keyboard=(event:KeyboardEvent)=>{if(event.key==='Tab')document.documentElement.dataset.keyboardNav='true'}
   const pointer=()=>{delete document.documentElement.dataset.keyboardNav;if(document.activeElement===skipRef.current)skipRef.current?.blur()}
   document.addEventListener('keydown',keyboard,true)
   document.addEventListener('pointerdown',pointer,true)
   return ()=>{document.removeEventListener('keydown',keyboard,true);document.removeEventListener('pointerdown',pointer,true);delete document.documentElement.dataset.keyboardNav}
 },[])
 useEffect(()=>{setMenu(false);if(document.activeElement===skipRef.current)skipRef.current?.blur()},[page])
 const nav=(section:Section)=>{const Icon=icons[section];return <Link key={section} className={'navlink '+(page===section?'current':'')} aria-current={page===section?'page':undefined} href={'/'+section} onClick={()=>setMenu(false)}><Icon size={18}/><span>{t(lang,section)}</span></Link>}
 const language=<label className="lang-control"><Globe2 size={17}/><span className="sr-only">{t(lang,'language')}</span><select value={lang} onChange={e=>setLang(e.target.value as Lang)}><option value="uz">UZ</option><option value="ru">RU</option><option value="en">EN</option></select></label>
 return <>
 <a ref={skipRef} className="skip" href="#main" onClick={event=>{const main=document.getElementById('main');if(main){event.preventDefault();main.focus({preventScroll:true});main.scrollIntoView({block:'start',behavior:'instant'})}}}>{t(lang,'skip')}</a>
 <header className="top"><div className="nav-wrap">
  <Link className="brand" href="/" aria-label="Sado AI"><Mark/><span>sado<span className="brand-ai">.</span></span></Link>
  <nav className="desktop-nav" aria-label={v(lang,'primaryNav')}><Link className="navlink" href="/" aria-current={page==='home'?'page':undefined}>{t(lang,'home')}</Link>{(['connect','learn'] as const).map(nav)}</nav>
  <div className="nav-right">{language}<Link className="settings-btn icon-btn" href="/settings" aria-label={t(lang,'settings')}><Settings size={20}/></Link><Link className="nav-start btn dark" href="/connect">{t(lang,'start')}<ArrowUpRight size={16}/></Link><button ref={menuRef} className="ecos-menu-toggle icon-btn" aria-label={v(lang,'ecosNav')} aria-controls="ecos-menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X size={20}/>:<Menu size={20}/>}<span>{t(lang,'more')}</span></button></div>
 </div>{menu&&<nav id="ecos-menu" className="menu-drawer v11-menu" aria-label={v(lang,'ecosNav')}><div className="menu-primary">{(['connect','learn'] as const).map(nav)}</div>{(['access','community','research'] as const).map(section=><div key={section} className="menu-module">{nav(section)}<small>{t(lang,'planned')}</small></div>)}<Link href="/settings" onClick={()=>setMenu(false)}>{t(lang,'settings')}</Link><Link href="/privacy" onClick={()=>setMenu(false)}>{t(lang,'privacy')}</Link></nav>}</header>
 <main id="main" tabIndex={-1}>{page==='home'?<Homepage lang={lang}/>:page==='connect'?<Connect lang={lang}/>:page==='learn'?<Learn lang={lang}/>:page==='access'?<Access lang={lang}/>:page==='community'?<Community lang={lang}/>:page==='research'?<Research lang={lang}/>:page==='privacy'?<Privacy lang={lang}/>:<div className="wrap inner"><span className="eyebrow">SADO / {t(lang,'settings')}</span><h1>{t(lang,'settings')}</h1><div className="settings-layout"><section className="panel"><h2>{t(lang,'language')}</h2><div className="segmented">{(['uz','ru','en'] as const).map(l=><button key={l} aria-pressed={lang===l} onClick={()=>setLang(l)}>{l==='uz'?'O‘zbekcha':l==='ru'?'Русский':'English'}</button>)}</div><h2>{t(lang,'theme')}</h2><div className="segmented">{(['system','light','dark'] as const).map(k=><button key={k} aria-pressed={prefs.theme===k} onClick={()=>setPrefs(p=>({...p,theme:k}))}>{t(lang,k)}</button>)}</div><h2>{t(lang,'font')}</h2><div className="segmented">{(['normal','large'] as const).map(k=><button key={k} aria-pressed={prefs.font===k} onClick={()=>setPrefs(p=>({...p,font:k}))}>{t(lang,k)}</button>)}</div><label className="check-row"><input type="checkbox" checked={prefs.contrast} onChange={e=>setPrefs(p=>({...p,contrast:e.target.checked}))}/>{t(lang,'contrast')}</label><label className="check-row"><input type="checkbox" checked={prefs.motion} onChange={e=>setPrefs(p=>({...p,motion:e.target.checked}))}/>{t(lang,'motion')}</label></section><section className="panel"><h2>{t(lang,'privacy')}</h2><p>{t(lang,'localNote')}</p><button className="btn outline" onClick={()=>{clearLocal();setPrefs(defaults);setLang('uz')}}>{t(lang,'reset')}</button><p><Link className="text-link" href="/privacy">{t(lang,'privacy')} <ArrowRight size={16}/></Link></p><Feedback lang={lang}/></section></div></div>}</main>
 <footer className="footer"><div className="wrap footer-content"><div><Link className="brand" href="/"><Mark/><span>sado<span className="brand-ai">.</span></span></Link><p>{t(lang,'uzbekistan')}</p></div><div className="footer-links">{sections.map(s=><Link key={s} href={'/'+s}>Sado {s[0].toUpperCase()+s.slice(1)}</Link>)}<Link href="/privacy">{t(lang,'privacy')}</Link><Link href="/settings">{t(lang,'settings')}</Link></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Sado AI</span><span>{t(lang,'tag')}</span></div></footer>
 <nav className="bottom-nav v11-bottom" aria-label={v(lang,'primaryNav')}><Link href="/" aria-current={page==='home'?'page':undefined}><Home size={21}/><span>{t(lang,'home')}</span></Link>{(['connect','learn'] as const).map(s=>{const Icon=icons[s];return <Link href={'/'+s} key={s} aria-current={page===s?'page':undefined}><Icon size={21}/><span>{t(lang,s)}</span></Link>})}<Link href="/settings" aria-current={page==='settings'?'page':undefined}><Settings size={21}/><span>{t(lang,'settings')}</span></Link></nav>
 </>
}
