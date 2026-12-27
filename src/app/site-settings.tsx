"use client";
import {useEffect,useState} from "react";
export function useSettings(){const [s,setS]=useState<any>({});
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setS(j.content?.find((x:any)=>x.key==="settings")?.value||{})).catch(()=>{})},[]);return s}
const cleanColor=(v:any,d:string)=>{const h=String(v||"");const m=h.match(/^#([0-9a-f]{6})$/i);if(!m)return d;const n=parseInt(m[1],16),r=n>>16&255,g=n>>8&255,b=n&255;return(g>r+25&&g>b+25)?d:h};
const cleanName=(v:any)=>{const t=String(v||"").replace(/\?entity-.*?\?canonical_name=.*?\?/g,"Seventh-day Adventist Church").replace(/[?]/g,"").trim();return t||"Seventh-day Adventist Church"};
export function HeaderBrand(){const s=useSettings();return <a href="/" className="flex items-center gap-3.5">
<span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full bg-white shadow-[0_6px_20px_rgba(0,0,0,.4)] ring-2 ring-[#d8b45a]"><img src={s.logo||"/logo.webp"} alt="Church logo" className="h-full w-full scale-[1.6] object-cover object-[50%_16%]"/></span>
<span className="leading-none"><b style={{color:"#ffffff"}} className="serif block text-[27px] font-semibold tracking-[.03em]">Bluff Hill</b>
<span className="my-1.5 block h-px w-full bg-gradient-to-r from-[#d8b45a] via-[#e3c37a]/70 to-transparent"/>
<small style={{color:"#e3c37a"}} className="block text-[9.5px] font-black uppercase tracking-[.24em]">Seventh-day Adventist Church</small></span></a>}
export function FooterInfo(){const s=useSettings();return <>
<div><div className="flex items-center gap-3"><img src={s.logo||"/logo.webp"} alt="" style={{width:Number(s.logoSize||56),height:Number(s.logoSize||56)}} className="object-contain"/>
<b className="text-xl text-white">{cleanName(s.churchName)}</b></div>
<p className="mt-4 leading-relaxed">{s.footerText||"A global church, a local family, sharing the everlasting gospel."}</p></div>
<div><b className="text-white">Worship Service Times</b><p className="mt-3 whitespace-pre-line leading-loose">{s.serviceTimes||"Sabbath School: 9:00 AM\nDivine Worship: 11:00 AM\nPrayer Meeting: Wed 6:00 PM"}</p></div>
<div><b className="text-white">Our Address</b><p className="mt-3 whitespace-pre-line leading-loose">{[s.address||"25 Northolt Road, Bluff Hill, Harare",s.phone,s.email||"bluffhillsda@example.com"].filter(Boolean).join("\n")}</p>
{s.whatsapp&&<a target="_blank" href={"https://wa.me/"+String(s.whatsapp).replace(/\D/g,"")} className="mt-4 inline-block rounded-full bg-[#d8b45a] px-6 py-3 font-black text-[#0b2e1f]">WhatsApp Church</a>}</div></>}

export function FooterWrap({children}:any){const s=useSettings();return <footer style={{background:cleanColor(s.darkColor,"#123D2A")}} className="text-emerald-50">{children}</footer>}

export function DesignVars(){const s=useSettings();useEffect(()=>{const r=document.documentElement.style;
r.setProperty("--primary",cleanColor(s.primaryColor,"#d8b45a"));r.setProperty("--dark",cleanColor(s.darkColor,"#123D2A"));
r.setProperty("--accent",cleanColor(s.accentColor,"#d8b45a"));r.setProperty("--light",cleanColor(s.lightColor,"#123D2A"));
r.setProperty("--heading-font",s.headingFont||"Georgia");r.setProperty("--body-font",s.bodyFont||"Arial");
r.setProperty("--btn-radius",(s.buttonRadius||999)+"px");r.setProperty("--card-radius",(s.cardRadius||24)+"px");r.setProperty("--image-radius",(s.imageRadius||28)+"px");r.setProperty("--input-radius",(s.inputRadius||12)+"px");r.setProperty("--shadow",(s.shadowStrength||14)+"px")},[s]);return null}

export function FooterLinks(){const s=useSettings();const links=s.footerLinks?String(s.footerLinks).split("\n").map((l:string)=>l.split("|").map(x=>x.trim())).filter((l:any)=>l[0]&&l[1]):[["Home","/"],["About Us","/churches"],["Plan Your Visit","/visit"],["Giving","/giving"],["Our Beliefs","/beliefs"],["Ministries","/departments"]];
return <div><b className="text-white">{s.quickLinksTitle||"Quick Links"}</b>{links.map((l:any)=><a key={l[0]+l[1]} href={l[1]} className="mt-3 block hover:text-white">{l[0]}</a>)}</div>}
export function FooterSlogan(){const s=useSettings();return <div><p className="serif text-3xl italic leading-snug text-white">{s.footerSlogan||"Reaching People. Changing Lives."}</p></div>}
export function Copyright(){const s=useSettings();return <span>{s.copyrightText||"2026 Seventh-day Adventist Church. All Rights Reserved."}</span>}

