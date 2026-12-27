"use client";import {usePathname} from "next/navigation";import {useState} from "react";import {useSettings} from "./site-settings";
const DEF=[["About Us","/churches"],["Plan Your Visit","/visit"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Leadership","/leadership"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Giving","/giving"],["Prayer","/prayer"],["Contact","/contact"]];
export default function Nav(){const s=useSettings();const path=usePathname();const [open,setOpen]=useState(false);
const links=(s.menuLinks?String(s.menuLinks).split("\n").map((l:string)=>l.split("|").map(x=>x.trim())).filter((l:any)=>l[0]&&l[1]):DEF).filter((l:any)=>l[1]!=="/center-of-hope");
const size=Number(s.navSize||14);
const btn=(active:boolean)=>"px-5 py-3 font-bold tracking-[.25em] transition "+(active?"border-b-2 border-[#d8b45a] text-white":"text-white/90 hover:text-white");
return <nav className="relative flex items-center gap-2" style={{fontSize:size}}>{(path.startsWith("/admin")||path.startsWith("/login"))?<style>{"header{display:none}"}</style>:path!=="/"?<style>{"header{background:rgba(11,46,31,.96);box-shadow:0 10px 40px rgba(0,0,0,.25);backdrop-filter:blur(12px)}"}</style>:<style>{"header{background:transparent!important;box-shadow:none!important}"}</style>}
<a href="/" aria-current={path==="/"?"page":undefined} style={{color:"#ffffff"}} className={btn(path==="/")}>{String(s.homeLabel||"").trim()||"HOME"}</a>
<button type="button" onClick={()=>setOpen(!open)} className={btn(open||links.some((l:any)=>path.startsWith(l[1])))+" cursor-pointer"}>{open?"CLOSE":(String(s.menuLabel||"").trim()||"MENU")} <span className="text-[#d8b45a]">v</span></button>
<a href="/login" style={{color:"#ffffff"}} className="rounded-full border-2 border-white/60 px-6 py-2.5 font-black tracking-[.25em] text-white transition hover:border-[#d8b45a] hover:bg-[#d8b45a] hover:text-[#123D2A]"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="mr-2 inline h-5 w-5 align-[-4px]"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>{String(s.loginLabel||"").trim()||"LOGIN"}</a>
{open&&<><div onClick={()=>setOpen(false)} className="fixed inset-0 z-[80] bg-black/30"/><div className="fixed inset-x-3 top-[92px] z-[90] max-h-[calc(100dvh-110px)] overflow-y-auto rounded-[2rem] border border-white/35 bg-[#0b2e1f]/90 text-white shadow-[0_30px_80px_rgba(0,0,0,.45)] backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:w-[min(92vw,560px)] lg:right-14">
<div style={{background:s.menuPanelBg||"#123D2A"}} className="border-b border-white/15 px-7 py-6 text-white"><b className="serif text-3xl font-normal italic">{s.menuTitle||"Bluff Hill SDA Church"}</b><p className="mt-1 text-[11px] font-bold uppercase tracking-[.25em] text-[#e3c37a]">{s.menuSubtitle||"Growing in Faith. Living in Hope. Sharing Gods Love."}</p></div>
<div className="grid gap-2.5 p-5 sm:grid-cols-2">{links.map((l:any)=>
<a key={l[0]+l[1]} href={l[1]} aria-current={path.startsWith(l[1])?"page":undefined} onClick={()=>setOpen(false)} className={"flex items-center justify-between rounded-2xl border px-5 py-4 font-extrabold transition "+(path.startsWith(l[1])?"border-[#d8b45a] bg-[#d8b45a] text-[#123D2A]":"border-white/25 bg-white/10 text-white hover:border-[#d8b45a] hover:bg-white/20")}>{l[0]}<span className="text-[#e3c37a]">-&gt;</span></a>)}
</div>
<div className="grid grid-cols-2 gap-3 border-t border-white/15 p-5">
<a href="/visit" className="rounded-full border border-white/50 bg-white/10 px-5 py-3.5 text-center font-black text-white backdrop-blur transition hover:bg-white/20">Plan Visit</a>
<a href="/prayer" className="rounded-full bg-gradient-to-r from-[#0a6b3c] to-[#12a35c] px-5 py-3.5 text-center font-black text-white shadow-lg transition hover:brightness-110">Request Prayer</a></div>
</div></>}
</nav>}
