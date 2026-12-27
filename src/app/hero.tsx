"use client";import {useEffect,useState} from "react";
const slides=["/hero1.jpg","/choir.jpg","/hero4.jpg","/bible-study.jpg"];
export default function Hero(){const [i,setI]=useState(0);const [cms,setCms]=useState<any>({});
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setCms(j.content?.find((c:any)=>c.key==="home")?.value||{})).catch(()=>{})},[]);
useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),5200);return ()=>clearInterval(t)},[]);
return <section data-loc="hero" className="relative isolate flex min-h-[100svh] w-full max-w-none flex-col overflow-hidden bg-[#0b2e1f] text-white">
{cms.heroVideo?<video src={cms.heroVideo} autoPlay muted loop playsInline className="absolute inset-0 -z-20 h-full w-full object-cover"/>:<img src={cms.heroImage||"/hero.jpg"} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover"/>}
<div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#062417]/95 via-[#0b3d28]/75 to-[#0b3d28]/20"/>
<div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#04170f]/90 via-transparent to-black/20"/>
<div className="pointer-events-none absolute right-[4%] top-[15%] hidden lg:block">
<div className="relative h-[420px] w-[420px] overflow-hidden rounded-full shadow-[0_40px_90px_rgba(0,0,0,.45)] ring-1 ring-white/50"><img src={slides[i]} alt="" className="h-full w-full object-cover transition-opacity duration-700"/><div className="absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(255,255,255,.35)]"/><div className="absolute left-[18%] top-[10%] h-24 w-40 rotate-[-25deg] rounded-full bg-white/35 blur-xl"/></div>
<div className="absolute -left-28 bottom-2 h-52 w-52 overflow-hidden rounded-full shadow-2xl ring-1 ring-white/50"><img src="/church.jpg" alt="" className="h-full w-full object-cover"/><div className="absolute left-[20%] top-[12%] h-10 w-20 rotate-[-25deg] rounded-full bg-white/40 blur-lg"/></div>
<div className="absolute -right-4 -top-10 h-36 w-36 overflow-hidden rounded-full shadow-2xl ring-1 ring-white/50"><img src="/praying.jpg" alt="" className="h-full w-full object-cover"/><div className="absolute left-[20%] top-[12%] h-8 w-16 rotate-[-25deg] rounded-full bg-white/40 blur-lg"/></div>
<div className="absolute bottom-24 right-2 h-24 w-24 overflow-hidden rounded-full shadow-xl ring-1 ring-white/50"><img src="/bible-study.jpg" alt="" className="h-full w-full object-cover"/></div>
</div>
<div className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center px-6 pb-10 pt-32 lg:px-16">
<p className="text-xs font-black tracking-[.45em] text-[#d8b45a]">- ?entity-SEVENTH-DAY ADVENTIST?canonical_name=SEVENTH-DAY ADVENTIST? -</p>
<h1 className="serif mt-6 max-w-3xl text-6xl italic leading-[.95] sm:text-7xl lg:text-8xl">{cms.heroTitle||"Bluff Hill SDA Church"}</h1>
<p className="mt-7 max-w-xl text-lg leading-relaxed text-emerald-50/90">{cms.heroSubtitle||"Rooted in faith. Growing in grace. A welcoming community in Bluff Hill, Harare."}</p>
<div className="mt-9 flex flex-wrap gap-4">
<a href="/visit" className="rounded-full bg-[#0e7a45] px-8 py-4 font-black shadow-xl transition hover:bg-[#109653]">Plan Your Visit</a>
<a href="/resources" className="rounded-full border border-white/40 bg-white/10 px-8 py-4 font-black backdrop-blur transition hover:bg-white/20">Watch Sermons</a>
</div>
<blockquote className="mt-12 max-w-md border-l-2 border-[#d8b45a] pl-5 italic text-emerald-50/85">Your word is a lamp for my feet, a light on my path.<span className="mt-2 block text-xs font-black not-italic tracking-[.3em] text-[#d8b45a]">PSALM 119:105</span></blockquote>
<div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
{[["Sabbath Worship","Sabbath School 9:00 AM - Divine Worship 11:00 AM","/visit"],["Bible Study","Grow deeper in Gods Word together","/resources"],["Community","Ministries for every age and stage","/departments"],["Visit Us","25 Northolt Road, Bluff Hill, Harare","/visit"]].map(([t,d,h])=><a key={t} href={h} className="rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur-md transition hover:bg-white/20"><b className="serif text-2xl italic">{t}</b><p className="mt-2 text-sm leading-relaxed text-emerald-50/85">{d}</p><span className="mt-4 block font-black text-[#d8b45a]">Learn more</span></a>)}
</div>
</div>
</section>}