"use client";import {usePathname} from "next/navigation";import {useState} from "react";
const links=[["About Us","/churches"],["Plan Your Visit","/visit"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Leadership","/leadership"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Giving","/giving"],["Prayer","/prayer"],["Contact","/contact"]];
export default function Nav(){const path=usePathname();const [open,setOpen]=useState(false);
const btn=(active:boolean)=>"px-5 py-3 text-sm font-bold tracking-[.25em] transition "+(active?"border-b-2 border-[#d8b45a] text-white":"text-white/90 hover:text-white");
return <nav className="relative flex items-center gap-2">{(path.startsWith("/admin")||path.startsWith("/login"))&&<style>{"header{display:none}"}</style>}
<a href="/" className={btn(path==="/")}>HOME</a>
<button onClick={()=>setOpen(!open)} className={btn(open||links.some(l=>path.startsWith(l[1])))+" cursor-pointer"}>{open?"CLOSE ?":"MENU ?"}</button>
<a href="/login" className="rounded-full border-2 border-white/60 px-6 py-2.5 text-[15px] font-black tracking-[.25em] text-white transition hover:border-[#d8b45a] hover:bg-[#d8b45a] hover:text-[#123D2A]"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="mr-2 inline h-5 w-5 align-[-4px]"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>LOGIN</a>
{open&&<div className="absolute right-0 top-[calc(100%+14px)] z-[90] w-[min(92vw,560px)] overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-emerald-50">
<div className="bg-[#123D2A] px-7 py-5 text-white"><b className="text-xl">Bluff Hill SDA Church</b><p className="text-sm text-emerald-100">Growing in Faith. Living in Hope. Sharing Gods Love.</p></div>
<div className="grid gap-1 p-4 sm:grid-cols-2">{links.map(l=>
<a key={l[0]} href={l[1]} onClick={()=>setOpen(false)} className={"rounded-2xl px-5 py-3.5 font-extrabold transition "+(path.startsWith(l[1])?"bg-[#087443] text-white":"text-[#123D2A] hover:bg-[#F3F8F4]")}>{l[0]}<span className="float-right opacity-50">?</span></a>)}
</div>
<div className="grid grid-cols-2 gap-3 bg-[#F3F8F4] p-4">
<a href="/visit" className="rounded-full bg-white px-5 py-3 text-center font-black text-[#123D2A]">Plan Visit</a>
<a href="/prayer" className="rounded-full bg-[#087443] px-5 py-3 text-center font-black text-white">Request Prayer</a></div>
</div>}
</nav>}
