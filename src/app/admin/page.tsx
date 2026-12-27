"use client";import SaveFeedback from "./save-feedback";
import {useEffect,useState} from "react";
import Managers from "./managers";
import MediaUpload from "./upload";
const tabs=["Overview","Preview Website","Homepage","Events","News","Sermons","Ministries","Prayer Inbox","Messages","Users","Bot","Media","Pages","All Page Blocks","Visit & Leadership","Settings","Location Setting"];
const pages=[["Home","/"],["About","/about"],["Beliefs","/beliefs"],["Ministries","/departments"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Contact","/contact"]];
export default function Admin(){
const [d,setD]=useState<any>(null);const [tab,setTab]=useState("Overview");const [menuOpen,setMenuOpen]=useState(false);const [msg,setMsg]=useState("");
const [path,setPath]=useState("/");const [device,setDevice]=useState("desktop");const [home,setHome]=useState<any>({});
async function load(){const r=await fetch("/api/admin");if(r.status===401){location.href="/login";return}const j=await r.json();setD(j);
const draft=j.content?.find((c:any)=>c.key==="home_draft")?.value;const live=j.content?.find((c:any)=>c.key==="home")?.value;setHome(draft||live||{})}
useEffect(()=>{load()},[]);
async function save(body:any,text="Saved"){const r=await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));setMsg(r.ok?text:(j.error||"Failed"));await load()}
if(!d)return <main className="min-h-screen bg-[#F3F8F4] p-10 text-[#123D2A]"><h1 className="text-4xl font-black">Loading Bluff Hill Control Centre...</h1></main>;
const drafts=(d.events||[]).filter((x:any)=>x.status==="draft").length+(d.posts||[]).filter((x:any)=>x.status==="draft").length+(d.content||[]).some((c:any)=>c.key.endsWith("_draft"))?1:0;
const stats=[["Events",(d.events||[]).length],["News Stories",(d.posts||[]).length],["Prayer Requests",(d.prayers||[]).length],["Users",(d.users||[]).length],["Drafts Waiting",drafts],["Sermons",(d.sermons||[]).length]];
const field=(k:string,label:string,area=false)=><label className="block"><span className="text-sm font-black text-[#123D2A]">{label}</span>{area?<textarea rows={4} value={home[k]||""} onChange={e=>setHome({...home,[k]:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-100 bg-white p-3 text-slate-800"/>:<input value={home[k]||""} onChange={e=>setHome({...home,[k]:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-100 bg-white p-3 text-slate-800"/>}</label>;
return <main className="admin-shell min-h-screen w-full max-w-full overflow-x-hidden bg-[#F3F8F4] text-slate-800 lg:flex">
<div className="sticky top-0 z-[80] flex items-center gap-3 bg-[#123D2A] p-4 text-white lg:hidden"><button onClick={()=>setMenuOpen(true)} className="rounded-xl bg-[#c9a45c] px-4 py-3 font-black text-[#061633]">Options</button><b className="truncate text-lg">{tab}</b></div><div onClick={()=>setMenuOpen(false)} className={"fixed inset-0 z-[84] bg-black/60 transition-opacity duration-300 lg:hidden "+(menuOpen?"opacity-100":"pointer-events-none opacity-0")}/><aside className={"fixed left-0 top-0 z-[85] h-[100dvh] w-[86vw] max-w-[340px] overflow-y-auto bg-[#123D2A] p-5 text-white shadow-2xl transition-transform duration-300 lg:static lg:h-auto lg:min-h-screen lg:w-72 lg:shrink-0 lg:translate-x-0 "+(menuOpen?"translate-x-0":"-translate-x-full")}><button onClick={()=>setMenuOpen(false)} className="mb-4 ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-xl font-black lg:hidden">X</button>
<p className="text-xs font-black tracking-[.25em] text-emerald-200">BLUFF HILL SDA</p>
<h1 className="mt-2 text-3xl font-black leading-tight">Church Control Centre</h1>
<p className="mt-2 text-sm text-emerald-50">Role: <b className="capitalize">{d.me?.role}</b></p>
<nav className="mt-6 grid gap-2">{tabs.map(t=><button key={t} onClick={()=>{setTab(t);setMenuOpen(false)}} className={"whitespace-nowrap rounded-xl px-4 py-3 text-left font-bold "+(tab===t?"bg-white text-[#123D2A]":"bg-white/10 text-white hover:bg-white/20")}>{t}</button>)}</nav>
<button onClick={async()=>{await save({type:"logout"},"Logged out");location.href="/login"}} className="mt-6 w-full rounded-xl bg-red-600 px-4 py-3 font-black text-white">Logout</button>
</aside>
<section className="min-w-0 flex-1 p-5 md:p-8">
<div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-4xl font-black text-[#123D2A]">{tab}</h2><p className="text-[#26332B]/70">Draft first. Preview. Then publish live.</p></div>
{drafts>0&&<span className="rounded-full bg-emerald-50 px-4 py-2 font-black text-rose-800">{drafts} draft waiting</span>}</div>
{msg&&<p className="mt-4 rounded-xl bg-emerald-50 p-4 font-bold text-[#123D2A]">{msg}</p>}

{tab==="Overview"&&<><div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{stats.map(([a,b]:any)=><button key={a} onClick={()=>setTab(a==="News Stories"?"News":a==="Prayer Requests"?"Prayer Inbox":a==="Drafts Waiting"?"Homepage":a)} className="rounded-3xl bg-white p-6 text-left shadow-sm ring-1 ring-emerald-50"><p className="text-5xl font-black text-[#087443]">{b}</p><p className="mt-1 font-bold text-[#26332B]/70">{a}</p></button>)}</div>
<div className="mt-6 grid gap-4 lg:grid-cols-2"><div className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="text-2xl font-black text-[#123D2A]">Quick Actions</h3><div className="mt-4 flex flex-wrap gap-2">{["Homepage","Events","News","Preview Website"].map(t=><button key={t} onClick={()=>{setTab(t);setMenuOpen(false)}} className="rounded-full bg-[#087443] px-5 py-3 font-black text-white">{t}</button>)}</div></div>
<div className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="text-2xl font-black text-[#123D2A]">Recent Activity</h3>{(d.activity||[]).length?(d.activity||[]).slice(0,6).map((a:any)=><p key={a.id} className="mt-3 border-b border-slate-100 pb-2"><b>{a.action}</b> {a.detail}<span className="block text-xs text-[#26332B]/60">{new Date(a.created_at).toLocaleString()}</span></p>):<p className="mt-3 text-[#26332B]/70">No activity yet. Save a draft to start.</p>}</div></div></>}

{tab==="Preview Website"&&<div className="mt-6 rounded-3xl bg-white p-4 shadow-sm">
<div className="flex flex-wrap gap-2">{pages.map(([n,p])=><button key={p} onClick={()=>setPath(p)} className={"rounded-full px-4 py-2 font-bold "+(path===p?"bg-[#087443] text-white":"bg-#F3F8F4 text-[#123D2A]")}>{n}</button>)}
<span className="mx-2 hidden h-8 w-px bg-slate-200 md:block"/>
<button onClick={()=>setDevice("desktop")} className={"rounded-full px-4 py-2 font-bold "+(device==="desktop"?"bg-[#123D2A] text-white":"bg-slate-100")}>Desktop</button>
<button onClick={()=>setDevice("mobile")} className={"rounded-full px-4 py-2 font-bold "+(device==="mobile"?"bg-[#123D2A] text-white":"bg-slate-100")}>Mobile</button>
<a href={path} target="_blank" className="rounded-full bg-emerald-50 px-4 py-2 font-black text-rose-900">Open Live Page</a></div>
<div className="mt-4 flex justify-center overflow-auto rounded-2xl bg-slate-100 p-3"><iframe key={path+device} src={path} title="Website preview" className="h-[720px] rounded-xl bg-white shadow" style={{width:device==="mobile"?"390px":"100%",maxWidth:"100%"}}/></div></div>}

{tab==="Homepage"&&<div className="mt-6 grid gap-6 xl:grid-cols-2">
<div className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm">
{field("heroTitle","Hero Title")}{field("heroSubtitle","Hero Subtitle",true)}<MediaUpload label="Hero Background Video" video value={home.heroVideo||""} onChange={(v:string)=>setHome({...home,heroVideo:v})}/><MediaUpload label="Hero Picture" value={home.heroImage||""} onChange={(v:string)=>setHome({...home,heroImage:v})}/>
{field("announcementTitle","Announcement Title")}{field("announcementText","Announcement Text",true)}{field("oneVoiceTitle","OneVoice / Mission Title")}{field("oneVoiceText","OneVoice / Mission Text",true)}<MediaUpload label="OneVoice Picture" value={home.oneVoiceImage||""} onChange={(v:string)=>setHome({...home,oneVoiceImage:v})}/>{field("welcomeTitle","Welcome Title")}{field("welcomeText","Welcome Text",true)}
<MediaUpload label="Praying Picture" value={home.prayingImage||""} onChange={(v:string)=>setHome({...home,prayingImage:v})}/><MediaUpload label="Bible Study Picture" value={home.studyImage||""} onChange={(v:string)=>setHome({...home,studyImage:v})}/><MediaUpload label="Preaching Picture" value={home.preachingImage||""} onChange={(v:string)=>setHome({...home,preachingImage:v})}/><MediaUpload label="Choir Picture" value={home.choirImage||""} onChange={(v:string)=>setHome({...home,choirImage:v})}/>
<div className="flex flex-wrap gap-2 pt-2">
<button onClick={()=>save({type:"draft-content",key:"home",value:home},"Draft saved. Not live yet.")} className="rounded-full bg-slate-800 px-6 py-3 font-black text-white">Save Draft</button>
<button onClick={()=>save({type:"publish-content",key:"home"},"Published live on website.")} className="rounded-full bg-[#087443] px-6 py-3 font-black text-white">Publish Live</button>
<button onClick={()=>save({type:"discard-draft",key:"home"},"Draft discarded.")} className="rounded-full bg-red-100 px-6 py-3 font-black text-red-700">Discard Draft</button></div>
<p className="text-sm text-[#26332B]/60">Editors save drafts. Only Admin publishes.</p></div>
<div><p className="mb-2 font-black text-[#123D2A]">Draft Preview</p><div className="overflow-hidden rounded-3xl bg-[#123D2A] text-white shadow">
{home.heroImage?<img src={home.heroImage} alt="" className="h-72 w-full object-cover"/>:<div className="flex h-72 items-center justify-center bg-rose-800 font-bold">Hero picture preview</div>}
<div className="p-7"><h3 className="text-4xl font-black">{home.heroTitle||"Bluff Hill SDA Church"}</h3><p className="mt-3 text-emerald-50">{home.heroSubtitle||"Welcome home."}</p>
<h4 className="mt-6 text-2xl font-black">{home.welcomeTitle||"Welcome"}</h4><p className="mt-2 text-emerald-50">{home.welcomeText||""}</p></div></div>
<div className="mt-4 rounded-3xl bg-white p-5 shadow-sm"><h3 className="font-black text-[#123D2A]">Version History</h3>{(d.revisions||[]).filter((r:any)=>r.key==="home").slice(0,5).map((r:any)=><p key={r.id} className="mt-2 flex justify-between gap-3 text-sm"><span>{new Date(r.created_at).toLocaleString()}</span><button onClick={()=>save({type:"rollback",key:"home",id:r.id},"Rolled back live homepage.")} className="font-black text-[#087443]">Rollback</button></p>)||<p>No versions yet.</p>}</div></div></div>}

{!["Overview","Preview Website","Homepage"].includes(tab)&&<Managers d={d} tab={tab} save={save}/>}
</section><SaveFeedback/></main>}
