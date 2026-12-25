"use client";import {useEffect,useState} from "react";
const slides=["/bluffhill/sanctuary.jpg","/bluffhill/preaching-2.jpg","/bluffhill/choir.jpg","/bluffhill/bible-study.jpg"];
export default function Hero(){const [i,setI]=useState(0);const [cms,setCms]=useState<any>({});
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setCms(j.content?.find((c:any)=>c.key==="home")?.value||{})).catch(()=>{})},[]);
useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),5200);return ()=>clearInterval(t)},[]);
return <section className="bg-white text-[#123D2A]"><div className="mx-auto grid max-w-[1500px] lg:grid-cols-12">
<div className="flex flex-col justify-center px-6 py-20 lg:col-span-5 lg:px-16 lg:py-32">
<p className="flex items-center gap-4 text-xs font-black tracking-[.4em] text-[#087443]"><span className="h-px w-16 bg-[#087443]"/>WELCOME TO BLUFF HILL</p>
<h1 className="serif mt-8 text-6xl leading-[.98] lg:text-8xl">Bluff Hill<br/><em className="text-[#087443]">SDA Church</em></h1>
<p className="serif mt-8 text-3xl italic leading-snug text-[#26332B]/80">Growing in Faith. Living in Hope.<br/>Sharing Gods Love.</p>
<div className="mt-10 flex flex-wrap gap-8 border-t border-[#123D2A]/15 pt-8">
<a href="/visit" className="border-b-2 border-[#087443] pb-2 font-black text-[#087443]">Plan Your Visit ?</a>
<a href="/resources" className="border-b-2 border-[#123D2A]/20 pb-2 font-black">Watch Sermons ?</a></div>
<p className="mt-12 text-sm font-bold tracking-widest text-[#26332B]/60">SABBATH SCHOOL 9:00 &nbsp;|&nbsp; DIVINE WORSHIP 11:00</p></div>
<div className="relative min-h-[560px] overflow-hidden lg:col-span-7 lg:min-h-[840px]">
{cms.heroVideo?<video src={cms.heroVideo} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover"/>:slides.map((s,k)=><img key={s} src={k===0&&cms.heroImage?cms.heroImage:s} alt="Bluff Hill worship" className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms]" style={{opacity:k===i?1:0}}/>)}
<p className="absolute bottom-6 left-6 bg-white px-5 py-3 text-xs font-black tracking-[.3em] text-[#087443]">0{i+1} / 04 ? WORSHIP</p>
</div></div></section>}
