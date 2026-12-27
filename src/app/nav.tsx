"use client";import {usePathname} from "next/navigation";import {useState} from "react";
const links=[["About Us","/churches"],["Plan Your Visit","/visit"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Leadership","/leadership"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Giving","/giving"],["Prayer","/prayer"],["Contact","/contact"]];
export default function Nav(){const path=usePathname();const [open,setOpen]=useState(false);
const btn=(active:boolean)=>"rounded-full px-6 py-3 text-[15px] font-black tracking-wide transition "+(active?"bg-[#0e7a45] text-white shadow-md":"text-white hover:bg-white/15");
return <nav className="relative flex items-center gap-2">{(path.startsWith("/admin")||path.startsWith("/login"))&&<style>{"header{display:none}"}</style>}
<a href="/" className={btn(path==="/")}>HOME</a>
<button onClick={()=>setOpen(!open)} className={btn(open||links.some(l=>path.startsWith(l[1])))+" cursor-pointer"}>{open?"CLOSE ?":"MENU ?"}</button>
<a href="/login" className="rounded-full border-2 border-white/60 px-6 py-2.5 text-[15px] font-black tracking-wide text-white transition hover:border-[#d8b45a] hover:bg-[#d8b45a] hover:text-[#123D2A]">LOGIN</a>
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
