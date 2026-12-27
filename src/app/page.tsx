import Hero from "./hero";import Countdown from "./countdown";import HomeExtra from "./home-extra";
const index=[["01","Youth Ministries","Young people trained for mission and service.","/hero4.jpg"],["02","Pathfinders","Character, skills and faith for the next generation.","/bible-study.jpg"],["03","Women Ministries","Nurture, empower and reach out.","/praying.jpg"],["04","Camp Meeting","Revival, fellowship and renewal.","/preaching.jpg"]];
export default function Home(){return <main className="bg-white text-[#26332B]" style={{display:"contents"}}>
<Hero/><Countdown/>
<section data-loc="welcome" className="mx-auto max-w-[1300px] px-6 py-24 lg:py-36"><p className="text-xs font-black tracking-[.4em] text-[#087443]">WELCOME HOME</p>
<h2 className="serif mt-6 max-w-4xl text-5xl leading-[1.05] text-[#123D2A] lg:text-7xl">A Church Family <em className="text-[#087443]">for Everyone</em></h2>
<div className="mt-16 grid gap-12 lg:grid-cols-12"><img src="/event-youth.jpg" alt="Church family praying" className="h-[540px] w-full object-cover lg:col-span-7"/>
<div className="lg:col-span-5 lg:pt-24"><p className="text-xl leading-loose text-[#26332B]/70">We are a community of believers committed to following Jesus, studying the Bible, and serving our community. Whether you are exploring faith or looking for a church home, there is a place for you here.</p>
<a href="/churches" className="mt-8 inline-block border-b-2 border-[#087443] pb-2 font-black text-[#087443]">Learn More About Us ?</a>
<div className="mt-12 border-t border-[#123D2A]/15">{[["Sabbath School","Saturdays | 9:00 AM"],["Divine Worship","Saturdays | 11:00 AM"],["Prayer Meeting","Wednesdays | 6:00 PM"]].map(x=><div key={x[0]} className="flex justify-between border-b border-[#123D2A]/15 py-5"><b className="text-[#123D2A]">{x[0]}</b><span>{x[1]}</span></div>)}</div>
<a href="/visit" className="mt-8 inline-block bg-[#087443] px-8 py-4 font-black text-white hover:bg-[#123D2A]">Plan Your Visit</a></div></div></section>

<section data-loc="ministries" className="border-y border-[#123D2A]/10 bg-[#F3F8F4]"><div className="mx-auto max-w-[1300px] px-6 py-24">
<div className="flex items-end justify-between"><div><p className="text-xs font-black tracking-[.4em] text-[#087443]">GET CONNECTED</p><h2 className="serif mt-4 text-5xl text-[#123D2A] lg:text-6xl">Our Ministries</h2></div><a href="/departments" className="font-black text-[#087443]">All Ministries ?</a></div>
<div className="mt-14">{index.map(m=><a key={m[0]} href="/departments" className="group grid items-center gap-6 border-t border-[#123D2A]/15 py-7 md:grid-cols-[70px_1fr_1fr_190px]">
<span className="font-black text-[#087443]">{m[0]}</span><h3 className="serif text-3xl text-[#123D2A] group-hover:text-[#087443] lg:text-4xl">{m[1]}</h3><p className="text-lg text-[#26332B]/70">{m[2]}</p>
<img src={m[3]} alt={m[1]} className="hidden h-24 w-full object-cover md:block"/></a>)}</div></div></section>

<section data-loc="sermonsEvents" className="mx-auto grid max-w-[1300px] gap-14 px-6 py-24 lg:grid-cols-12 lg:py-36">
<div className="lg:col-span-5"><p className="text-xs font-black tracking-[.4em] text-[#087443]">LATEST SERMONS</p>
<h2 className="serif mt-6 text-5xl leading-tight text-[#123D2A] lg:text-6xl">Be Inspired by <em className="text-[#087443]">Gods Word</em></h2>
<p className="mt-7 text-xl leading-loose text-[#26332B]/70"><b>The Power of Prayer</b><br/>Pastor | Sabbath Sermon</p>
<a href="/resources" className="mt-9 inline-block bg-[#087443] px-9 py-4 font-black text-white hover:bg-[#123D2A]">View All Sermons</a></div>
<a href="/resources" className="group relative lg:col-span-7"><img src="/event-pathfinder.jpg" alt="Pastor preaching" className="h-[540px] w-full object-cover"/>
<span className="absolute bottom-6 left-6 grid h-20 w-20 place-items-center rounded-full bg-white text-2xl text-[#087443] shadow-2xl">?</span></a></section>

<section data-loc="impact" className="bg-[#123D2A] text-white"><div className="mx-auto grid max-w-[1500px] lg:grid-cols-2">
<img src="/event-women.jpg" alt="OneVoice27 Mission for All" className="h-full min-h-[500px] w-full object-cover"/>
<div className="px-6 py-24 lg:px-16"><p className="text-xs font-black tracking-[.4em] text-emerald-200">FEATURED MISSION</p>
<h2 className="serif mt-6 text-5xl leading-tight text-white lg:text-6xl">All Things New: <em>Hope Starts Here</em></h2>
<p className="mt-7 text-xl leading-loose text-emerald-50/90">In September 2027, 2,000 years after Jesus baptism, Adventists in every nation will proclaim Christ together with one voice. Bluff Hill joins Impact Zimbabwe 2027 with Bluff Hill preaching sites planned in our territory.</p>
<a href="/events" className="mt-9 inline-block border-b-2 border-white pb-2 font-black">Join the Mission ?</a></div></div></section>
<HomeExtra/>
<section data-loc="faith" className="mx-auto max-w-4xl px-6 py-28 text-center"><p className="text-xs font-black tracking-[.4em] text-[#087443]">FAITH IN ACTION</p>
<h2 className="serif mt-6 text-5xl text-[#123D2A] lg:text-6xl">Serving God. Serving People.</h2>
<p className="serif mt-10 text-3xl italic leading-snug text-[#26332B]/80">?For where two or three gather in my name, there am I with them.?</p>
<p className="mt-6 text-xs font-black tracking-[.4em] text-[#087443]">MATTHEW 18:20</p></section>
</main>}
