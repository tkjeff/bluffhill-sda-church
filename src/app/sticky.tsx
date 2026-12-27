"use client";
import {useSettings} from "./site-settings";
export default function Sticky(){const s=useSettings();
const wa=s.whatsapp?"https://wa.me/"+String(s.whatsapp).replace(/\D/g,""):"/contact";
return <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-4 overflow-hidden rounded-full bg-[#123D2A] text-center text-sm font-black text-white shadow-2xl lg:hidden">
<a className="py-3.5" href="/visit">{s.sticky1||"Visit"}</a><a className="py-3.5" href="/resources">{s.sticky2||"Sermons"}</a>
<a className="py-3.5" href="/prayer">{s.sticky3||"Prayer"}</a><a className="bg-[#d8b45a] py-3.5 text-[#123D2A]" target={s.whatsapp?"_blank":undefined} href={wa}>{s.sticky4||"WhatsApp"}</a></nav>}
