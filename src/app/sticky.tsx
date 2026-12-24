"use client";
import {useSettings} from "./site-settings";
export default function Sticky(){const s=useSettings();
const wa=s.whatsapp?"https://wa.me/"+String(s.whatsapp).replace(/\D/g,""):"/contact";
return <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-4 overflow-hidden rounded-full bg-[#4a1020] text-center text-sm font-black text-white shadow-2xl lg:hidden">
<a className="py-3.5" href="/visit">Visit</a><a className="py-3.5" href="/resources">Sermons</a>
<a className="py-3.5" href="/prayer">Prayer</a><a className="bg-[#a4133c] py-3.5 text-[#2a0812]" target={s.whatsapp?"_blank":undefined} href={wa}>WhatsApp</a></nav>}
