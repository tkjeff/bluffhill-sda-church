"use client";
import {useState} from "react";
export default function ContactForm({newsletter=false}:any){
const [f,setF]=useState<any>({});const [m,setM]=useState("");
async function send(e:any){e.preventDefault();const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:newsletter?"newsletter":"contact",...f})});
setM(r.ok?(newsletter?"Subscribed. Welcome to church updates.":"Message sent. Church office will respond."):"Failed, please WhatsApp church.");if(r.ok)setF({})}
const input=(k:string,p:string,type="text")=><input type={type} required={k==="name"||k==="email"} placeholder={p} value={f[k]||""} onChange={e=>setF({...f,[k]:e.target.value})} className="w-full rounded-xl border border-emerald-100 bg-white p-3.5 text-slate-800"/>;
return <form onSubmit={send} className="mx-auto my-14 grid max-w-3xl gap-4 rounded-3xl bg-[#F3F8F4] p-7 shadow-sm">
<h2 className="text-3xl font-black text-[#123D2A]">{newsletter?"Church Announcements":"Send Us a Message"}</h2>
<p className="text-[#26332B]/70">{newsletter?"Get Sabbath, events and mission updates.":"Bible study, visit, prayer, membership or general enquiry."}</p>
{input("name","Full name")}{input("email","Email address","email")}
{!newsletter&&<>{input("phone","Phone / WhatsApp")}{input("subject","Subject")}
<textarea required placeholder="Your message" rows={5} value={f.message||""} onChange={e=>setF({...f,message:e.target.value})} className="w-full rounded-xl border border-emerald-100 bg-white p-3.5 text-slate-800"/></>}
<button className="rounded-full bg-[#087443] px-8 py-4 font-black text-white">{newsletter?"Subscribe":"Send Message"}</button>
{m&&<p className="rounded-xl bg-emerald-50 p-4 font-bold text-[#123D2A]">{m}</p>}</form>}
