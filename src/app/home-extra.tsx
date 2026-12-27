"use client";
import {useEffect,useState} from "react";
export default function HomeExtra(){const [h,setH]=useState<any>({});
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setH(j.content?.find((x:any)=>x.key==="home")?.value||{})).catch(()=>{})},[]);
if(!h.announcementTitle&&!h.oneVoiceTitle)return null;
return <>{h.announcementTitle&&<section className="bg-white px-6 py-10 text-center">
<p className="font-extrabold tracking-[.3em] text-emerald-700">CHURCH ANNOUNCEMENT</p>
<h2 className="mt-2 text-4xl font-black text-[#123D2A]">{h.announcementTitle}</h2>
<p className="mx-auto mt-3 max-w-3xl text-lg text-slate-700">{h.announcementText}</p></section>}
{h.oneVoiceTitle&&<section className="mx-auto grid max-w-[1300px] items-center gap-10 px-6 py-16 lg:grid-cols-2">
<img src={h.oneVoiceImage||"/onevoice27.jpg"} alt="" className="h-96 w-full rounded-3xl object-cover"/>
<div><p className="font-extrabold tracking-[.3em] text-[#d8b45a]">MISSION</p>
<h2 className="mt-3 text-5xl font-normal text-[#123D2A]">{h.oneVoiceTitle}</h2>
<p className="mt-5 text-lg leading-loose text-slate-600">{h.oneVoiceText}</p>
<a href="/events" className="mt-7 inline-block rounded-full bg-[#087443] px-8 py-4 font-black text-white">See Events</a></div></section>}</>}
