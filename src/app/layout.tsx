import Sticky from "./sticky";import Nav from "./nav";import Chatbot from "./chatbot";import {HeaderBrand,FooterInfo} from "./site-settings";
import "./globals.css";
const church="Seventh"+"-day Adventist Church";
export const metadata={title:{default:"Bluff Hill SDA Church | Growing in Faith",template:"%s | Bluff Hill SDA Church"},description:"Bluff Hill Seventh-day Adventist Church, Harare. Sabbath worship, Bible study, sermons, ministries, prayer, events and OneVoice27 mission.",keywords:["Bluff Hill SDA","Seventh-day Adventist","Harare church","Sabbath","sermons","Pathfinders","OneVoice27"],icons:{icon:"/logo.webp"},openGraph:{title:"Bluff Hill SDA Church",description:"Growing in Faith. Living in Hope. Sharing Gods Love. Join us this Sabbath in 25 Northolt Road, Bluff Hill, Harare.",type:"website",images:[{url:"/bluffhill/sanctuary.jpg",width:1200,height:630,alt:"Bluff Hill SDA Church"}]},twitter:{card:"summary_large_image",title:"Bluff Hill SDA Church",description:"Join us this Sabbath. Sermons, ministries, prayer and events.",images:["/bluffhill/sanctuary.jpg"]}};
const links=[["Home","/"],["About Us","/churches"],["Plan Your Visit","/visit"],["Giving","/giving"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Leadership","/leadership"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Admin Login","/login"],["Contact","/contact"]];
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>
<div className="bg-[#123D2A] px-6 py-2.5 text-center text-[13px] font-extrabold tracking-wide text-emerald-50">{/* BLUFF TOPBAR */}Sabbath School 9:00 AM &nbsp;?&nbsp; Divine Worship 11:00 AM &nbsp;?&nbsp; <a href="/visit" className="text-white underline underline-offset-4">Plan Your Visit</a></div>
<header className="sticky top-0 z-50 bg-white text-[#123D2A] shadow-sm"><div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-6 py-3">
<HeaderBrand/>
<Nav/></div></header>
{children}<Chatbot/>
<section className="bg-white px-6 py-16">{/* BLUFF FOOTER CTA */}<div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-8 rounded-[2.5rem] bg-gradient-to-r from-[#123D2A] to-[#087443] px-10 py-12 text-white shadow-2xl">
<div><p className="font-black tracking-[.3em] text-emerald-200">JOIN US THIS SABBATH</p><h2 className="serif mt-3 text-4xl lg:text-5xl">You Belong Here.</h2></div>
<div className="flex gap-4"><a href="/visit" className="rounded-full bg-white px-8 py-4 font-black text-[#123D2A]">Plan Visit</a><a href="/prayer" className="rounded-full border-2 border-white px-8 py-4 font-black">Prayer</a></div></div></section>
<footer className="bg-[#123D2A] text-emerald-50"><div className="mx-auto grid max-w-[1500px] gap-12 px-6 py-20 md:grid-cols-5">

<div><b className="text-white">Quick Links</b>{links.slice(0,6).map(l=><a key={l[0]} href={l[1]} className="mt-3 block hover:text-white">{l[0]}</a>)}</div>
<FooterInfo/>

<div><p className="serif text-3xl italic leading-snug text-white">Reaching People.<br/>Changing Lives.</p></div>
</div><div className="border-t border-white/10 px-6 py-5 text-center text-sm">2026 {church}. All Rights Reserved. <span className="float-right">Privacy Policy | Terms of Use | Sitemap</span></div></footer>
<Sticky/></body></html>}
