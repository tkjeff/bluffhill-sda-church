"use client";
import {useEffect,useState} from "react";
const G:any={"Homepage": ["A Church Family", "for Everyone", "Learn More About Us", "Plan Your Visit", "Learn More", "Play", "Pastor", "Sabbath Sermon", "View All Sermons", "View All Events", "Request Prayer", "OneVoice27 and Events", "Latest News", "Join 40 Days of Prayer", "CHURCH ANNOUNCEMENT", "MISSION", "See Events", "NEXT SABBATH DIVINE WORSHIP", "Saturday 11:00 AM", "WELCOME TO", "Harare City Center", "SDA Church", "THIS SABBATH", "Sabbath School", "Divine Worship", "9:00", "11:00", "Come to me, all who are weary, and I will give you rest.", "I will refresh the weary and satisfy the faint.", "Jeremiah 31:25", "Harare City Center, Harare, Zimbabwe", "Sabbath Services Every Saturday"], "Beliefs": ["OUR BELIEFS", "The Bible Is Our Only Creed", "What Seventh-day Adventists Believe", "DISTINCTIVE TRUTHS", "Beliefs That Shape Adventist Life", "Study the Bible With Us", "Request Bible Study", "About Harare City Center"], "News": ["Follow Adventist News", "Adventist News", "SID News", "Harare City Center Events"], "Ministries": ["Ministry for Every Age and Calling", "YOUTH CLUBS", "Growing Up Adventist", "Find Your Place to Serve", "Join a Ministry", "Ministry Events"], "Events": ["ONEVOICE27: MISSION FOR ALL", "The Largest Evangelistic Initiative of Our Generation", "Visit OneVoice27.org", "Join Harare City Center Mission Team", "Harare City Center CALENDAR", "Events Throughout the Year", "Are You In?", "Register Your Interest", "Find Your Ministry"], "Leadership": ["SERVANT LEADERSHIP", "Leadership Hierarchy", "Department Leaders", "Need Pastoral Help?", "Request prayer, Bible study, visitation or speak to an elder.", "Contact Leadership"], "Sermons": ["SERMONS AND BIBLE STUDIES", "Faith Comes by Hearing the Word", "SERMON SERIES", "Study a Topic Deeply", "WORSHIP LIFE", "Inside an Adventist Sabbath", "Watch Adventist Sermons Online", "Trusted Adventist media ministries broadcast sermons and Bible studies daily.", "Request a Bible Study or Speaker", "SERMON LIBRARY", "Search Sermons", "Show All", "LATEST SERMON"], "Visit": ["FIRST TIME HERE", "WHAT TO EXPECT", "No Pressure. Just Welcome.", "Find Us", "Get Directions", "Meet Leadership"], "Prayer": ["PRAYER REQUESTS", "Private by default. Shared only if you tick permission.", "Full name *", "Phone", "Local church", "Category", "Prayer request *", "You may share this with the prayer team / church", "Submit Prayer Request"], "Giving": ["Bank Transfer", "EcoCash", "Mission Projects"], "Header Footer Bot": ["Plan Visit", "Worship Service Times", "Our Address", "WhatsApp Church", "Privacy Policy", "Terms of Use", "Sitemap", "Adventist Assistant", "Ready to help with your questions", "Send", "FROM HARARE CITY CENTER DASHBOARD", "Watch / Listen", "Open"]};
const IMGS=["/hero.jpg", "/hero1.jpg","/hero4.jpg","/hero3.jpg","/hero2.jpg", "/church.jpg", "/praying.jpg", "/preaching.jpg", "/bible-study.jpg", "/choir.jpg", "/logo.png", "/onevoice27.jpg", "/onevoice27-logo.png", "/onevoice27-zim.jpg", "/impact-zim.jpg", "/event-camp.jpg", "/event-pathfinder.jpg", "/event-women.jpg", "/event-youth.jpg", "/sermon-baptism.jpg", "/sermon-choir.jpg", "/sermon-congregation.jpg", "/sermon-pastor.jpg", "/sermon-pathfinders.jpg", "/sermon-study.jpg", "/sermon-worship.jpg", "/sermon-youth.jpg"];
const PAGE_IMGS:any={
"Homepage":["/hero.jpg","/hero1.jpg","/hero2.jpg","/hero3.jpg","/hero4.jpg","/church.jpg","/praying.jpg","/onevoice27.jpg","/onevoice27-logo.png","/impact-zim.jpg"],
"Beliefs":["/bible-study.jpg","/sermon-study.jpg"],
"News":["/onevoice27-zim.jpg","/event-women.jpg","/event-youth.jpg"],
"Ministries":["/event-pathfinder.jpg","/sermon-youth.jpg","/choir.jpg"],
"Events":["/event-camp.jpg","/event-pathfinder.jpg","/event-women.jpg","/event-youth.jpg","/onevoice27.jpg"],
"Leadership":["/preaching.jpg","/sermon-pastor.jpg","/praying.jpg","/church.jpg"],
"Sermons":["/sermon-baptism.jpg","/sermon-choir.jpg","/sermon-congregation.jpg","/sermon-pastor.jpg","/sermon-pathfinders.jpg","/sermon-study.jpg","/sermon-worship.jpg","/sermon-youth.jpg"],
"Visit":["/church.jpg","/praying.jpg"],
"Prayer":["/praying.jpg"],
"Giving":["/hero.jpg"],
"Header Footer Bot":["/logo.png","/onevoice27-logo.png"]};

export default function AllBlocks(){
 const [cfg,setCfg]=useState<any>({});const [q,setQ]=useState("");
 useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setCfg(j.content?.find((x:any)=>x.key==="settings")?.value||{})).catch(()=>{})},[]);
 const save=async(type:string)=>{await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(type==="draft"?{type:"draft-content",key:"settings",value:cfg}:{type:"publish-content",key:"settings"})});};
 const setT=(orig:string,v:string)=>setCfg((p:any)=>({...p,textOverrides:{...(p.textOverrides||{}),[orig]:v}}));
 const setI=(orig:string,v:string)=>setCfg((p:any)=>({...p,imageOverrides:{...(p.imageOverrides||{}),[orig]:v}}));
 const upload=(orig:string,f:any)=>{if(!f)return;const r=new FileReader();r.onload=()=>setI(orig,String(r.result));r.readAsDataURL(f);};
 const match=(t:string)=>t.toLowerCase().includes(q.toLowerCase());
 return <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
  <p className="font-bold text-slate-600">Every statement and picture block on all pages, prefilled with what website shows now. Change it, Save Draft, Publish Live.</p>
  <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search blocks..." className="mt-4 w-full rounded-xl border border-amber-200 px-4 py-3 font-bold"/>
  {Object.keys(G).map(page=><div key={page} className="mt-8">
   <h3 className="text-2xl font-black text-[#0a1f44]">{page}</h3>
   <div className="mt-3 grid gap-3 md:grid-cols-2">{G[page].filter(match).map((t:string)=>
    <label key={t} className="block rounded-2xl bg-white p-3"><span className="text-xs font-black tracking-wide text-slate-500">SHOWING NOW: {t}</span>
     <input value={cfg.textOverrides?.[t]??t} onChange={e=>setT(t,e.target.value)} className="mt-1 w-full rounded-lg border border-amber-200 bg-white px-3 py-2 font-bold"/></label>)}</div>
   <h4 className="mt-5 text-lg font-black text-[#0a1f44]">Pictures on {page} (same place as its words above)</h4>
   <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{(PAGE_IMGS[page]||[]).filter(match).map((src:string)=>
    <div key={page+src} className="rounded-2xl border-2 border-amber-200 bg-white p-3">
     <p className="text-xs font-black tracking-wide text-slate-500">{page.toUpperCase()} PICTURE: {src}</p>
     <img src={cfg.imageOverrides?.[src]||src} alt="" className="mt-2 h-36 w-full rounded-xl object-cover"/>
     <label className="mt-2 block text-xs font-black text-[#0a1f44]">Image path / link<input value={cfg.imageOverrides?.[src]&&!String(cfg.imageOverrides[src]).startsWith("data:")?cfg.imageOverrides[src]:src} onChange={e=>setI(src,e.target.value)} className="mt-1 w-full rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm font-bold"/></label>
     <label className="mt-2 block text-xs font-black text-[#0a1f44]">Upload replacement picture<input type="file" accept="image/*" onChange={e=>upload(src,e.target.files?.[0])} className="mt-1 w-full text-sm font-bold"/></label></div>)}</div>
   <p className="mt-2 text-xs font-bold text-slate-500">Note: a picture reused on another page changes everywhere it appears.</p></div>)}
  <div className="sticky bottom-4 mt-8 flex gap-2 rounded-full bg-white/90 p-2 shadow-2xl backdrop-blur">
   <button onClick={()=>save("draft")} className="rounded-full bg-slate-800 px-6 py-3 font-black text-white">Save Draft</button>
   <button onClick={()=>save("publish")} className="rounded-full bg-[#b8912f] px-6 py-3 font-black text-white">Publish Live</button></div>
 </div>;
}

