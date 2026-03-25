import { useState } from "react";

// ─── DEMO DATA ────────────────────────────────────────────────────────────────
const STUDENTS = [
  { id:"HIS2024001", pass:"parent123", name:"Aryan Sharma",    class:"X-A",     roll:"01", dob:"15 March 2009",  father:"Mr. Rajesh Sharma",  mother:"Mrs. Priya Sharma",   phone:"9876543210", attendance:92, fees:"Paid",    feeAmt:45000, perf:[{s:"Mathematics",m:95},{s:"Science",m:88},{s:"English",m:91},{s:"Social Sc.",m:85},{s:"Hindi",m:78}] },
  { id:"HIS2024002", pass:"parent456", name:"Priya Verma",     class:"X-A",     roll:"02", dob:"22 July 2009",   father:"Mr. Amit Verma",     mother:"Mrs. Sunita Verma",   phone:"9876543211", attendance:96, fees:"Paid",    feeAmt:45000, perf:[{s:"Mathematics",m:98},{s:"Science",m:95},{s:"English",m:96},{s:"Social Sc.",m:90},{s:"Hindi",m:88}] },
  { id:"HIS2024003", pass:"parent789", name:"Rohan Gupta",     class:"IX-B",    roll:"15", dob:"10 January 2010", father:"Mr. Suresh Gupta",   mother:"Mrs. Kavita Gupta",   phone:"9876543212", attendance:78, fees:"Pending", feeAmt:45000, perf:[{s:"Mathematics",m:72},{s:"Science",m:68},{s:"English",m:75},{s:"Social Sc.",m:70},{s:"Hindi",m:65}] },
  { id:"HIS2024004", pass:"parent000", name:"Sneha Patel",     class:"XI-Sci",  roll:"05", dob:"5 November 2008", father:"Mr. Vijay Patel",    mother:"Mrs. Meena Patel",    phone:"9876543213", attendance:89, fees:"Paid",    feeAmt:52000, perf:[{s:"Physics",m:88},{s:"Chemistry",m:92},{s:"Mathematics",m:90},{s:"English",m:85},{s:"Comp. Sc.",m:95}] },
];

const FACULTY = [
  { name:"Dr. Anita Rao",    dept:"Mathematics",   exp:"15 yrs", qual:"Ph.D – IIT Delhi",    init:"AR", subs:["Math XI–XII","Statistics"] },
  { name:"Mr. Suresh Kumar", dept:"Physics",        exp:"12 yrs", qual:"M.Sc Physics",        init:"SK", subs:["Physics","Lab Work"] },
  { name:"Mrs. Pooja Singh", dept:"English",        exp:"10 yrs", qual:"M.A. English",        init:"PS", subs:["English","Literature"] },
  { name:"Dr. Ramesh Gupta", dept:"Chemistry",      exp:"18 yrs", qual:"Ph.D Chemistry",      init:"RG", subs:["Chemistry","Bio-Chem"] },
  { name:"Ms. Neha Sharma",  dept:"Commerce",       exp:"8 yrs",  qual:"MBA Finance",         init:"NS", subs:["Accounts","Business"] },
  { name:"Mr. Vikram Jain",  dept:"Computer Sc.",   exp:"11 yrs", qual:"MCA",                 init:"VJ", subs:["CS","Python","AI"] },
  { name:"Mrs. Kavita Patel",dept:"Hindi",          exp:"14 yrs", qual:"M.A. Hindi",          init:"KP", subs:["Hindi","Sanskrit"] },
  { name:"Mr. Ajay Mishra",  dept:"Social Science", exp:"9 yrs",  qual:"M.A. History",        init:"AM", subs:["History","Geography"] },
];

const BOARD = [
  { name:"Dr. Rajiv Sharma",   role:"Chairman",           init:"RS", phone:"+91 98000 11111", exp:"30+ yrs in Education" },
  { name:"Mrs. Sunita Agarwal",role:"Vice Chairman",      init:"SA", phone:"+91 98000 22222", exp:"25+ yrs" },
  { name:"Mr. Deepak Verma",   role:"Secretary",          init:"DV", phone:"+91 98000 33333", exp:"20+ yrs" },
  { name:"Dr. Priya Mehta",    role:"Treasurer",          init:"PM", phone:"+91 98000 44444", exp:"18+ yrs" },
  { name:"Mr. Anil Kapoor",    role:"Director – Academics",init:"AK",phone:"+91 98000 55555", exp:"22+ yrs" },
  { name:"Mrs. Rekha Joshi",   role:"Director – Admin",   init:"RJ", phone:"+91 98000 66666", exp:"15+ yrs" },
];

const COMPLAINTS = [
  { id:"C001", from:"Parent – Sharma", type:"Infrastructure", msg:"Classroom AC not working in X-A", date:"15 Nov 2024", status:"Resolved" },
  { id:"C002", from:"Parent – Verma",  type:"Transport",      msg:"Bus Route 12 consistently late",  date:"18 Nov 2024", status:"In Progress" },
  { id:"C003", from:"Parent – Gupta",  type:"Academic",       msg:"Need more parent-teacher meetings",date:"20 Nov 2024", status:"Pending" },
];

const TEACHER_STUDENTS = [
  { id:"HIS2024001", name:"Aryan Sharma", attendance:92, lastTest:89, hw:"Submitted", perf:"Good" },
  { id:"HIS2024002", name:"Priya Verma",  attendance:96, lastTest:97, hw:"Submitted", perf:"Excellent" },
  { id:"HIS2024005", name:"Amit Singh",   attendance:74, lastTest:62, hw:"Pending",   perf:"Needs Improvement" },
  { id:"HIS2024006", name:"Riya Joshi",   attendance:88, lastTest:79, hw:"Submitted", perf:"Good" },
  { id:"HIS2024007", name:"Karan Mehta",  attendance:82, lastTest:73, hw:"Submitted", perf:"Average" },
];

// ─── REAL UNSPLASH IMAGES ─────────────────────────────────────────────────────
const IMGS = {
  hero:       "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80",
  about1:     "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
  about2:     "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
  principal:  "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&q=80",
  director:   "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  infra1:     "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
  infra2:     "https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&q=80",
  infra3:     "https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80",
  infra4:     "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
  infra5:     "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
  infra6:     "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
  infra7:     "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=600&q=80",
  infra8:     "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80",
  g1:         "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
  g2:         "https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&q=80",
  g3:         "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
  g4:         "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
  g5:         "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&q=80",
  g6:         "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
  g7:         "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
  g8:         "https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80",
  sports:     "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80",
  science:    "https://images.unsplash.com/photo-1532094349884-543559b8d9f4?w=600&q=80",
  cultural:   "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&q=80",
  debate:     "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80",
  eco:        "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&q=80",
  music:      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80",
  campus:     "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
};

// ─── SMALL HELPERS ────────────────────────────────────────────────────────────
function Av({ init, size="md", gold=false }) {
  const sz = {sm:"w-8 h-8 text-xs", md:"w-12 h-12 text-base", lg:"w-16 h-16 text-xl", xl:"w-20 h-20 text-2xl"}[size];
  return <div className={`${sz} rounded-full flex items-center justify-center font-bold flex-shrink-0 border-2 border-amber-400 ${gold?"bg-amber-400 text-slate-900":"bg-slate-800 text-amber-400"}`}>{init}</div>;
}
function Bdg({ text, color="gold" }) {
  const c = {gold:"bg-amber-100 text-amber-800 border border-amber-300", green:"bg-emerald-100 text-emerald-800 border border-emerald-300", red:"bg-red-100 text-red-800 border border-red-300", blue:"bg-blue-100 text-blue-800 border border-blue-300", gray:"bg-gray-100 text-gray-700 border border-gray-300"}[color];
  return <span className={`text-xs font-semibold px-3 py-1 rounded-full ${c}`}>{text}</span>;
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ active, setActive, setPortal }) {
  const [open, setOpen] = useState(false);
  const items = ["Home","About","Faculty","Infrastructure","Activities","Gallery","Admissions","Contact"];
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="bg-slate-900 text-white text-xs px-6 py-2 flex justify-between items-center flex-wrap gap-2">
        <span className="flex gap-4 opacity-80 flex-wrap">
          <span>📞 +91 98765 43210</span>
          <span>✉️ info@horizonschool.edu.in</span>
        </span>
        <span className="text-amber-400 hidden sm:block">CBSE Affiliated | School No. 2430156</span>
      </div>
      <div className="px-4 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={()=>setActive("Home")}>
          <div className="w-12 h-12 rounded-full bg-slate-900 border-2 border-amber-500 flex items-center justify-center">
            <span className="font-serif text-amber-400 font-bold text-xl">H</span>
          </div>
          <div>
            <h1 className="font-serif font-bold text-slate-900 text-lg leading-tight">Horizon International School</h1>
            <p className="text-xs text-amber-600 tracking-widest uppercase">Est. 1998 · Excellence in Education</p>
          </div>
        </div>
        <nav className="hidden lg:flex items-center gap-1">
          {items.map(i=>(
            <button key={i} onClick={()=>setActive(i)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all ${active===i?"bg-slate-900 text-amber-400":"text-slate-700 hover:bg-slate-100"}`}>{i}</button>
          ))}
        </nav>
        <div className="hidden lg:flex gap-2">
          <button onClick={()=>setPortal("admin")}   className="px-4 py-2 bg-slate-900 text-amber-400 text-xs font-bold rounded-lg hover:bg-slate-800">🛡️ Admin</button>
          <button onClick={()=>setPortal("parent")}  className="px-4 py-2 bg-amber-500 text-slate-900 text-xs font-bold rounded-lg hover:bg-amber-400">👨‍👩‍👧 Parent</button>
          <button onClick={()=>setPortal("teacher")} className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-500">👩‍🏫 Teacher</button>
        </div>
        <button className="lg:hidden p-2 text-xl" onClick={()=>setOpen(!open)}>☰</button>
      </div>
      {open && (
        <div className="lg:hidden bg-white border-t px-4 pb-4">
          {items.map(i=>(
            <button key={i} onClick={()=>{setActive(i);setOpen(false);}} className="block w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">{i}</button>
          ))}
          <div className="flex flex-col gap-2 mt-3">
            <button onClick={()=>{setPortal("admin");setOpen(false);}}   className="py-2 bg-slate-900 text-amber-400 font-bold text-sm rounded-lg">Admin Portal</button>
            <button onClick={()=>{setPortal("parent");setOpen(false);}}  className="py-2 bg-amber-500 text-slate-900 font-bold text-sm rounded-lg">Parent Login</button>
            <button onClick={()=>{setPortal("teacher");setOpen(false);}} className="py-2 bg-emerald-600 text-white font-bold text-sm rounded-lg">Teacher Login</button>
          </div>
        </div>
      )}
    </header>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function Home({ setActive }) {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <img src={IMGS.hero} alt="campus" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/40" />
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:"radial-gradient(circle at 2px 2px,rgba(201,168,76,.5) 1px,transparent 0)",backgroundSize:"40px 40px"}} />
        <div className="relative z-10 px-8 md:px-20 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs tracking-widest uppercase px-4 py-2 rounded-full mb-6">
            🏆 Ranked #1 International School in NCR Region
          </div>
          <h2 className="font-serif text-5xl md:text-7xl text-white font-light leading-tight mb-5">
            Shaping<br /><span className="text-amber-400 font-bold italic">Tomorrow's</span><br />Leaders Today
          </h2>
          <p className="text-lg text-slate-300 max-w-lg leading-relaxed mb-8">
            A world-class CBSE institution where academic excellence meets holistic development. Nurturing brilliant minds since 1998 across 14 acres of state-of-the-art campus.
          </p>
          <div className="flex flex-wrap gap-12 mb-10">
            {[["3200+","Students"],["180+","Expert Faculty"],["26","Years of Excellence"],["98%","Board Results"]].map(([n,l])=>(
              <div key={l}>
                <div className="font-serif text-4xl font-bold text-amber-400">{n}</div>
                <div className="text-xs uppercase tracking-widest text-slate-400 mt-1">{l}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 flex-wrap">
            <button onClick={()=>setActive("Admissions")} className="px-8 py-4 bg-amber-500 text-slate-900 font-bold rounded-xl hover:bg-amber-400 transition-all text-sm">Apply for Admission →</button>
            <button onClick={()=>setActive("About")}      className="px-8 py-4 border-2 border-white/30 text-white rounded-xl hover:border-amber-400 hover:text-amber-400 transition-all text-sm">Explore School</button>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="bg-amber-500 py-3 overflow-hidden">
        <div className="flex gap-12 text-slate-900 text-sm font-semibold px-6 flex-wrap justify-center">
          {["📅 Session 2025-26 Admissions Open","🏆 Class X Board Result: 100% Pass","📋 Annual Sports Day – 28 Jan 2025","🎭 Cultural Fest – Feb 15 2025","📞 Emergency: +91 98765 00000"].map(t=><span key={t}>{t}</span>)}
        </div>
      </div>

      {/* ABOUT PREVIEW */}
      <section className="py-20 px-8 md:px-16">
        <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <div className="relative">
            <img src={IMGS.about1} alt="students" className="w-3/4 rounded-2xl shadow-2xl border-4 border-white" />
            <img src={IMGS.about2} alt="classroom" className="w-1/2 rounded-xl shadow-xl border-4 border-white absolute bottom-0 right-0" />
            <div className="absolute -bottom-4 left-4 bg-slate-900 text-white px-6 py-4 rounded-2xl border-l-4 border-amber-500 shadow-xl">
              <div className="font-serif text-3xl text-amber-400 font-bold">26+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Years of Excellence</div>
            </div>
          </div>
          <div>
            <p className="text-amber-600 text-xs tracking-widest uppercase font-bold mb-3">About Our School</p>
            <h3 className="font-serif text-4xl text-slate-900 font-bold mb-5 leading-tight">A Legacy of Excellence Since 1998</h3>
            <p className="text-slate-600 leading-relaxed mb-4 text-sm">Horizon International School has been at the forefront of quality education for over 26 years. Our institution combines the best of traditional Indian values with modern global pedagogy to create well-rounded individuals ready for international challenges.</p>
            <p className="text-slate-600 leading-relaxed mb-6 text-sm">We offer classes from Nursery to Class XII with specializations in Science, Commerce, and Humanities streams, and a 100% digital smart classroom experience.</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {["CBSE Affiliated","ISO 9001 Certified","Digital Smart Classes","International Exchange Program","24/7 CCTV Security","Parent Mobile App"].map(f=>(
                <div key={f} className="flex items-center gap-2 text-sm text-slate-700"><span className="text-amber-500 font-bold">✦</span>{f}</div>
              ))}
            </div>
            <button onClick={()=>setActive("About")} className="px-6 py-3 bg-slate-900 text-amber-400 font-bold text-sm rounded-xl hover:bg-slate-800">Learn More About Us →</button>
          </div>
        </div>
      </section>

      {/* VISION MISSION VALUES */}
      <section className="py-20 px-8 md:px-16 bg-slate-50">
        <div className="text-center mb-12">
          <p className="text-amber-600 text-xs tracking-widest uppercase font-bold mb-3">Our Foundation</p>
          <h3 className="font-serif text-4xl text-slate-900 font-bold">Vision · Mission · Values</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-slate-900 rounded-3xl p-10">
            <div className="text-5xl mb-5">🔭</div>
            <h4 className="font-serif text-2xl text-white font-bold mb-4">Vision</h4>
            <p className="text-slate-300 leading-relaxed text-sm">To be a globally recognized institution that empowers every student to become a confident, compassionate, and creative leader who contributes positively to society and the world.</p>
          </div>
          <div className="bg-amber-500 rounded-3xl p-10">
            <div className="text-5xl mb-5">🎯</div>
            <h4 className="font-serif text-2xl text-slate-900 font-bold mb-4">Mission</h4>
            <p className="text-slate-900/80 leading-relaxed text-sm">To provide a nurturing, inclusive, and stimulating learning environment that fosters intellectual curiosity, moral integrity, physical wellness, and deep social responsibility in every learner.</p>
          </div>
          <div className="bg-white border-2 border-slate-900 rounded-3xl p-10">
            <div className="text-5xl mb-5">💎</div>
            <h4 className="font-serif text-2xl text-slate-900 font-bold mb-4">Values</h4>
            <ul className="space-y-2">
              {["Excellence in all endeavors","Integrity and honesty","Respect for diversity","Compassion and empathy","Innovation and creativity","Global citizenship"].map(v=>(
                <li key={v} className="flex items-center gap-2 text-sm text-slate-700"><span className="text-amber-500 text-xs">◆</span>{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PRINCIPAL & DIRECTOR */}
      <section className="py-20 px-8 md:px-16 bg-white">
        <div className="text-center mb-12">
          <p className="text-amber-600 text-xs tracking-widest uppercase font-bold mb-3">Leadership</p>
          <h3 className="font-serif text-4xl text-slate-900 font-bold">Messages from Our Leaders</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[{role:"Principal",name:"Dr. Meera Tiwari",img:IMGS.principal,qual:"Ph.D Education | 25 yrs Experience",msg:"At Horizon International School, we believe education is not merely about acquiring knowledge, but about developing character, critical thinking, and compassion. Our dedicated team ensures each child discovers their unique strengths and passions — preparing students not just for examinations, but for life itself."},
            {role:"Director & Founder",name:"Mr. Sanjay Mehrotra",img:IMGS.director,qual:"MBA | Visionary Founder",msg:"When I founded Horizon in 1998, my dream was to create an institution where every child could thrive. Today, with over 3200 students and 180 faculty members, I am proud that our school stands as a beacon of quality education. We continue investing in technology, infrastructure, and teacher training for the best possible future for our students."}
          ].map(l=>(
            <div key={l.role} className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
              <div className="flex items-start gap-4 mb-5">
                <img src={l.img} alt={l.name} className="w-20 h-20 rounded-full object-cover border-4 border-amber-400 flex-shrink-0" />
                <div>
                  <div className="text-amber-600 text-xs font-bold uppercase tracking-widest mb-1">{l.role}'s Message</div>
                  <h4 className="font-serif text-xl font-bold text-slate-900">{l.name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{l.qual}</p>
                </div>
              </div>
              <blockquote className="text-slate-600 leading-relaxed italic text-sm border-l-4 border-amber-500 pl-4">"{l.msg}"</blockquote>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 px-8 text-center overflow-hidden">
        <img src={IMGS.campus} alt="campus" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-slate-950/80" />
        <div className="relative z-10">
          <h3 className="font-serif text-4xl text-white font-bold mb-4">Begin Your Child's Journey to Excellence</h3>
          <p className="text-slate-300 mb-8 text-lg">Admissions open for Session 2025-26. Limited seats available.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={()=>setActive("Admissions")} className="px-8 py-4 bg-amber-500 text-slate-900 font-bold rounded-xl hover:bg-amber-400">Apply Now</button>
            <button onClick={()=>setActive("Contact")}    className="px-8 py-4 border-2 border-white/40 text-white rounded-xl hover:border-amber-400 hover:text-amber-400">Schedule a Visit</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <div className="py-16 px-8 md:px-16">
      <div className="text-center mb-12">
        <p className="text-amber-600 text-xs tracking-widest uppercase font-bold mb-3">Who We Are</p>
        <h2 className="font-serif text-5xl text-slate-900 font-bold mb-4">About Horizon International School</h2>
      </div>

      {/* Board */}
      <h3 className="font-serif text-3xl font-bold text-slate-900 border-b-4 border-amber-500 pb-2 inline-block mb-8">Board of School</h3>
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {BOARD.map(b=>(
          <div key={b.name} className="bg-white border-2 border-slate-200 rounded-2xl p-6 hover:border-amber-400 hover:shadow-lg transition-all">
            <div className="flex items-center gap-4 mb-4">
              <Av init={b.init} size="lg" gold={b.role.includes("Chairman")} />
              <div>
                <h4 className="font-bold text-slate-900">{b.name}</h4>
                <Bdg text={b.role} color={b.role.includes("Chairman")?"gold":"blue"} />
              </div>
            </div>
            <div className="text-sm text-slate-500 space-y-1">
              <div>📞 {b.phone}</div>
              <div>🎓 {b.exp}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Numbers */}
      <div className="bg-slate-900 rounded-3xl p-12 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[["3200+","Students","👨‍🎓"],["180+","Teachers","👩‍🏫"],["26 Yrs","Excellence","🏫"],["8","Science Labs","🔬"],["3","Computer Labs","💻"],["98%","Board Results","📊"],["50K+","Library Books","📚"],["40+","Bus Routes","🚌"]].map(([n,l,i])=>(
            <div key={l}>
              <div className="text-3xl mb-2">{i}</div>
              <div className="font-serif text-3xl text-amber-400 font-bold">{n}</div>
              <div className="text-slate-400 text-xs uppercase tracking-wider mt-1">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Staff */}
      <h3 className="font-serif text-3xl font-bold text-slate-900 border-b-4 border-amber-500 pb-2 inline-block mb-8">Staff Members</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {[{name:"Mr. Harish Rawat",role:"Head Administrator",dept:"Administration",init:"HR"},
          {name:"Mrs. Geeta Sharma",role:"Chief Librarian",dept:"Library",init:"GS"},
          {name:"Mr. Sunil Tiwari",role:"Lab Technician",dept:"Science Lab",init:"ST"},
          {name:"Mrs. Jyoti Yadav",role:"Student Counselor",dept:"Student Welfare",init:"JY"},
          {name:"Mr. Ravi Kumar",role:"Sports Coach",dept:"Physical Education",init:"RK"},
          {name:"Mrs. Anita Das",role:"Art & Craft Teacher",dept:"Arts",init:"AD"}
        ].map(s=>(
          <div key={s.name} className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5 border border-slate-200 hover:border-amber-300 transition-all">
            <Av init={s.init} size="lg" />
            <div>
              <h4 className="font-bold text-slate-900">{s.name}</h4>
              <p className="text-amber-600 text-sm font-semibold">{s.role}</p>
              <Bdg text={s.dept} color="gray" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── FACULTY ──────────────────────────────────────────────────────────────────
function Faculty() {
  const [filter, setFilter] = useState("All");
  const depts = ["All","Mathematics","Physics","English","Chemistry","Commerce","Computer Sc.","Hindi","Social Science"];
  const list = filter==="All" ? FACULTY : FACULTY.filter(f=>f.dept===filter);
  return (
    <div className="py-16 px-8 md:px-16">
      <div className="text-center mb-10">
        <p className="text-amber-600 text-xs tracking-widest uppercase font-bold mb-3">Our Educators</p>
        <h2 className="font-serif text-5xl text-slate-900 font-bold mb-4">Expert Faculty</h2>
        <p className="text-slate-500">180+ dedicated educators committed to student excellence</p>
      </div>
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {depts.map(d=>(
          <button key={d} onClick={()=>setFilter(d)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${filter===d?"bg-slate-900 text-amber-400":"bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>{d}</button>
        ))}
      </div>
      <div className="grid md:grid-cols-4 gap-6">
        {list.map(f=>(
          <div key={f.name} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 p-8 text-center">
              <Av init={f.init} size="lg" gold />
              <h4 className="text-white font-bold mt-3 text-sm">{f.name}</h4>
              <p className="text-amber-400 text-xs uppercase tracking-wider mt-1">{f.dept}</p>
            </div>
            <div className="p-5">
              <div className="text-xs text-slate-500 mb-1">🎓 {f.qual}</div>
              <div className="text-xs text-slate-500 mb-3">⏱️ Experience: {f.exp}</div>
              <div className="flex flex-wrap gap-1">
                {f.subs.map(s=><span key={s} className="bg-amber-50 text-amber-800 border border-amber-200 text-xs px-2 py-0.5 rounded-full">{s}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── INFRASTRUCTURE ───────────────────────────────────────────────────────────
const INFRA_DATA = [
  {name:"Smart Classrooms",  count:"120 Rooms", desc:"Fully digitized smart classrooms with interactive boards, projectors & high-speed internet.", img:IMGS.infra1},
  {name:"Science Labs",      count:"8 Labs",    desc:"Physics, Chemistry, Biology & Robotics labs with latest equipment and safety standards.",    img:IMGS.infra2},
  {name:"Computer Labs",     count:"3 Labs",    desc:"240 systems with fiber-optic internet, latest software & dedicated coding infrastructure.",  img:IMGS.infra3},
  {name:"Library",           count:"50K+ Books",desc:"50,000+ books, digital library, reading lounge, research section & e-journal access.",       img:IMGS.infra4},
  {name:"Sports Complex",    count:"5 Grounds", desc:"Olympic pool, basketball, cricket, football ground & indoor badminton courts.",               img:IMGS.sports},
  {name:"Auditorium",        count:"1200 Seats",desc:"Air-conditioned auditorium with professional sound & lighting for events & performances.",    img:IMGS.infra5},
  {name:"Medical Center",    count:"24/7",      desc:"Full-time doctor, nurse, first aid & emergency response team always on campus.",              img:IMGS.infra7},
  {name:"Transport Fleet",   count:"40 Routes", desc:"GPS-enabled AC bus fleet covering 40+ routes across the entire NCR region.",                 img:IMGS.infra8},
];

function Infrastructure() {
  return (
    <div className="py-16 px-8 md:px-16">
      <div className="text-center mb-12">
        <p className="text-amber-600 text-xs tracking-widest uppercase font-bold mb-3">World-Class Facilities</p>
        <h2 className="font-serif text-5xl text-slate-900 font-bold mb-4">Infrastructure</h2>
      </div>
      <div className="grid md:grid-cols-4 gap-6 mb-16">
        {INFRA_DATA.map(i=>(
          <div key={i.name} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 group">
            <div className="relative h-44 overflow-hidden">
              <img src={i.img} alt={i.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-4">
                <span className="text-white font-bold text-sm">{i.name}</span>
              </div>
              <div className="absolute top-3 right-3 bg-amber-500 text-slate-900 text-xs font-bold px-2 py-1 rounded-full">{i.count}</div>
            </div>
            <div className="p-4">
              <p className="text-slate-500 text-xs leading-relaxed">{i.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-slate-900 rounded-3xl p-10 text-center">
        <h3 className="font-serif text-3xl text-white font-bold mb-8">Safety & Security</h3>
        <div className="grid md:grid-cols-4 gap-6">
          {[["📹","400+ CCTV Cameras","24/7 monitoring"],["🔒","Smart Entry System","Biometric access"],["🚒","Fire Safety","Sprinklers & alarms"],["🚑","Medical Team","Doctor on campus"]].map(([ic,t,s])=>(
            <div key={t} className="text-center"><div className="text-4xl mb-3">{ic}</div><div className="text-white font-semibold text-sm">{t}</div><div className="text-slate-400 text-xs mt-1">{s}</div></div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ACTIVITIES ───────────────────────────────────────────────────────────────
const ACT_DATA = [
  {name:"Annual Sports Day",   cat:"Sports",   img:IMGS.sports,  desc:"Inter-house championships, athletics, team sports, swimming, martial arts & fitness events."},
  {name:"Science Olympiad",    cat:"Academic", img:IMGS.science, desc:"National level science competitions, robotics challenges, innovation fests & coding hackathons."},
  {name:"Cultural Festival",   cat:"Cultural", img:IMGS.cultural,desc:"Music, dance, drama, art exhibitions & inter-school cultural competitions spanning 3 days."},
  {name:"Debate & MUN",        cat:"Academic", img:IMGS.debate,  desc:"Model United Nations, public speaking, debate championships & parliamentary discussion groups."},
  {name:"Eco & Nature Club",   cat:"Social",   img:IMGS.eco,     desc:"Environment awareness drives, plantation activities, sustainability projects & nature treks."},
  {name:"Music & Dance",       cat:"Arts",     img:IMGS.music,   desc:"Classical & western music, Bharatnatyam, Hip-hop, Fusion dance & annual stage performances."},
];

function Activities() {
  return (
    <div className="py-16 px-8 md:px-16">
      <div className="text-center mb-12">
        <p className="text-amber-600 text-xs tracking-widest uppercase font-bold mb-3">Beyond Academics</p>
        <h2 className="font-serif text-5xl text-slate-900 font-bold mb-4">Co-Curricular Activities</h2>
        <p className="text-slate-500">Holistic development through 50+ clubs, sports & cultural programs</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {ACT_DATA.map(a=>(
          <div key={a.name} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="relative h-48 overflow-hidden">
              <img src={a.img} alt={a.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3"><Bdg text={a.cat} color="gold" /></div>
            </div>
            <div className="p-6">
              <h4 className="font-serif text-xl font-bold text-slate-900 mb-2">{a.name}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-amber-500 rounded-3xl p-10">
        <h3 className="font-serif text-3xl text-slate-900 font-bold mb-6 text-center">🏆 Sports Achievements 2024</h3>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          {[["12","National Medals"],["28","State Trophies"],["45+","District Wins"],["3","International Honors"]].map(([n,l])=>(
            <div key={l} className="bg-slate-900/20 rounded-2xl p-6">
              <div className="font-serif text-4xl font-bold text-slate-900">{n}</div>
              <div className="text-slate-900/70 text-xs uppercase tracking-wider mt-1">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────
const GALLERY_PHOTOS = [
  {url:IMGS.g1,cap:"Annual Sports Day 2024"},
  {url:IMGS.g2,cap:"Science Exhibition"},
  {url:IMGS.g3,cap:"Graduation Ceremony"},
  {url:IMGS.g4,cap:"Cultural Night"},
  {url:IMGS.g5,cap:"Art Exhibition"},
  {url:IMGS.g6,cap:"Annual Function"},
  {url:IMGS.g7,cap:"Library Session"},
  {url:IMGS.g8,cap:"Campus Grounds"},
  {url:IMGS.sports,cap:"Sports Complex"},
  {url:IMGS.science,cap:"Science Lab"},
  {url:IMGS.music,cap:"Music Program"},
  {url:IMGS.eco,cap:"Eco Club Drive"},
];

function Gallery() {
  const [tab, setTab] = useState("Photos");
  return (
    <div className="py-16 px-8 md:px-16">
      <div className="text-center mb-10">
        <p className="text-amber-600 text-xs tracking-widest uppercase font-bold mb-3">Our Memories</p>
        <h2 className="font-serif text-5xl text-slate-900 font-bold mb-4">Gallery</h2>
      </div>
      <div className="flex gap-3 justify-center mb-8">
        {["Photos","Videos"].map(t=>(
          <button key={t} onClick={()=>setTab(t)}
            className={`px-8 py-3 rounded-full font-bold text-sm transition-all ${tab===t?"bg-slate-900 text-amber-400":"border-2 border-slate-900 text-slate-900 hover:bg-slate-100"}`}>{t}</button>
        ))}
      </div>
      {tab==="Photos" && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_PHOTOS.map((p,i)=>(
            <div key={i} className={`relative overflow-hidden rounded-2xl group cursor-pointer ${i===0?"md:col-span-2 md:row-span-2":""}`}>
              <img src={p.url} alt={p.cap} className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${i===0?"h-80":"h-40"}`} />
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center flex-col gap-2">
                <span className="text-white text-2xl">🔍</span>
                <span className="text-white text-xs font-semibold">{p.cap}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab==="Videos" && (
        <div className="grid md:grid-cols-3 gap-6">
          {[{t:"Annual Day 2024 Highlights",dur:"12:34",views:"4.2K",img:IMGS.g1},
            {t:"Sports Day Championship",dur:"8:20",views:"3.1K",img:IMGS.sports},
            {t:"Science Exhibition Tour",dur:"15:45",views:"2.8K",img:IMGS.science},
            {t:"Principal's Welcome Address",dur:"5:12",views:"5.6K",img:IMGS.about1},
            {t:"Campus Virtual Tour",dur:"20:00",views:"9.3K",img:IMGS.campus},
            {t:"Student Achievements 2024",dur:"10:15",views:"3.9K",img:IMGS.cultural}
          ].map(v=>(
            <div key={v.t} className="bg-slate-900 rounded-2xl overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1 cursor-pointer">
              <div className="relative h-44">
                <img src={v.img} alt={v.t} className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-amber-500 rounded-full flex items-center justify-center shadow-xl">
                    <span className="text-slate-900 text-xl ml-1">▶</span>
                  </div>
                </div>
              </div>
              <div className="p-5"><h4 className="text-white font-semibold text-sm mb-2">{v.t}</h4><div className="flex gap-3 text-slate-400 text-xs"><span>⏱️ {v.dur}</span><span>👁️ {v.views} views</span></div></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── ADMISSIONS ───────────────────────────────────────────────────────────────
function Admissions() {
  const [done, setDone] = useState(false);
  const [f, setF] = useState({name:"",dob:"",cls:"",cat:"General",dad:"",mom:"",ph:"",em:"",prev:"",addr:""});
  const appId = `HIS2025-${Math.floor(1000+Math.random()*9000)}`;
  if (done) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-8">
      <div className="bg-white rounded-3xl p-16 text-center shadow-xl max-w-md">
        <div className="text-7xl mb-4">🎉</div>
        <h3 className="font-serif text-3xl font-bold text-slate-900 mb-3">Application Submitted!</h3>
        <p className="text-slate-500 mb-2">Application ID: <strong className="text-amber-600">{appId}</strong></p>
        <p className="text-slate-500 text-sm mb-2">Our admissions team will contact you within 2 working days on your registered phone number.</p>
        <p className="text-xs text-slate-400 mb-8">Please keep your Application ID for future reference.</p>
        <button onClick={()=>setDone(false)} className="px-6 py-3 bg-slate-900 text-amber-400 rounded-xl font-bold text-sm">Submit Another Application</button>
      </div>
    </div>
  );
  return (
    <div className="py-16 px-8 md:px-16">
      <div className="text-center mb-10">
        <p className="text-amber-600 text-xs tracking-widest uppercase font-bold mb-3">Join Us</p>
        <h2 className="font-serif text-5xl text-slate-900 font-bold mb-4">Admission Form 2025-26</h2>
        <p className="text-slate-500">Fill details below to apply. Seats are limited — apply early.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
        {[["1","Fill Form","Complete the online application"],["2","Document Upload","Submit required documents"],["3","Entrance Test","Appear for admission test"]].map(([s,t,d])=>(
          <div key={s} className="text-center bg-slate-50 rounded-2xl p-6 border border-slate-200">
            <div className="w-10 h-10 bg-amber-500 text-slate-900 font-bold rounded-full flex items-center justify-center mx-auto mb-3 text-lg">{s}</div>
            <h4 className="font-bold text-slate-900">{t}</h4>
            <p className="text-slate-500 text-sm mt-1">{d}</p>
          </div>
        ))}
      </div>
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-10 border border-slate-100">
        <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-200">Student Information</h3>
        <div className="grid md:grid-cols-2 gap-5 mb-6">
          {[["Student Full Name *","text","Enter full name","name"],["Date of Birth *","date","","dob"]].map(([l,t,p,k])=>(
            <div key={k}><label className="block text-xs font-bold text-slate-600 mb-2 uppercase tracking-wide">{l}</label>
              <input type={t} placeholder={p} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none transition-all" /></div>
          ))}
          <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Applying for Class *</label>
            <select value={f.cls} onChange={e=>setF({...f,cls:e.target.value})} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none">
              <option value="">Select Class</option>
              {["Nursery","LKG","UKG",...Array.from({length:12},(_,i)=>`Class ${i+1}`)].map(c=><option key={c}>{c}</option>)}
            </select></div>
          <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Category</label>
            <select value={f.cat} onChange={e=>setF({...f,cat:e.target.value})} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none">
              {["General","OBC","SC","ST","EWS"].map(c=><option key={c}>{c}</option>)}
            </select></div>
        </div>
        <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-200">Parent / Guardian Details</h3>
        <div className="grid md:grid-cols-2 gap-5 mb-6">
          {[["Father's Full Name *","dad","Father's name"],["Mother's Full Name *","mom","Mother's name"],["Contact Number *","ph","+91 XXXXX XXXXX"],["Email Address","em","parent@email.com"]].map(([l,k,p])=>(
            <div key={k}><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">{l}</label>
              <input placeholder={p} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none" /></div>
          ))}
        </div>
        <div className="mb-5"><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Previous School Name</label>
          <input placeholder="Previous school (if any)" value={f.prev} onChange={e=>setF({...f,prev:e.target.value})}
            className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none" /></div>
        <div className="mb-8"><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Residential Address</label>
          <textarea rows={3} placeholder="Full address with pin code" value={f.addr} onChange={e=>setF({...f,addr:e.target.value})}
            className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none resize-none" /></div>
        <button onClick={()=>setDone(true)} className="w-full py-4 bg-slate-900 text-amber-400 font-bold text-base rounded-xl hover:bg-slate-800 transition-all">Submit Application →</button>
      </div>
    </div>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="py-16 px-8 md:px-16">
      <div className="text-center mb-12">
        <p className="text-amber-600 text-xs tracking-widest uppercase font-bold mb-3">Get In Touch</p>
        <h2 className="font-serif text-5xl text-slate-900 font-bold mb-4">Contact Us</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mb-12">
        <div>
          <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6">We'd Love to Hear From You</h3>
          <div className="space-y-5">
            {[["📍","Address","14, Knowledge Park, Sector 62, Noida, UP – 201301"],["📞","Phone","+91 98765 43210"],["✉️","Email","info@horizonschool.edu.in"],["🕐","Office Hours","Mon–Sat: 8:00 AM – 4:00 PM"],["🌐","Website","www.horizonschool.edu.in"]].map(([ic,l,v])=>(
              <div key={l} className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center flex-shrink-0 text-xl">{ic}</div>
                <div><div className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-1">{l}</div><div className="text-slate-700 text-sm">{v}</div></div>
              </div>
            ))}
          </div>
        </div>
        {sent ? (
          <div className="bg-emerald-50 rounded-3xl p-12 text-center border-2 border-emerald-200 flex flex-col items-center justify-center">
            <div className="text-6xl mb-4">✅</div>
            <h4 className="font-serif text-2xl font-bold text-slate-900 mb-2">Message Sent!</h4>
            <p className="text-slate-500 text-sm mb-6">We'll respond within 24 hours.</p>
            <button onClick={()=>setSent(false)} className="px-6 py-3 bg-slate-900 text-amber-400 rounded-xl font-bold text-sm">Send Another</button>
          </div>
        ) : (
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
            <h4 className="font-serif text-xl font-bold text-slate-900 mb-6">Send a Message</h4>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Your Name</label><input className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm bg-white focus:border-amber-400 focus:outline-none" placeholder="Full Name" /></div>
              <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Phone</label><input className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm bg-white focus:border-amber-400 focus:outline-none" placeholder="+91 XXXXX" /></div>
            </div>
            <div className="mb-4"><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Email</label><input className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm bg-white focus:border-amber-400 focus:outline-none" placeholder="email@example.com" /></div>
            <div className="mb-4"><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Subject</label>
              <select className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm bg-white focus:border-amber-400 focus:outline-none">
                <option>Admission Inquiry</option><option>Fee Query</option><option>Transport</option><option>Complaint</option><option>General</option>
              </select></div>
            <div className="mb-6"><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Message</label><textarea rows={4} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm bg-white focus:border-amber-400 focus:outline-none resize-none" placeholder="Your message..." /></div>
            <button onClick={()=>setSent(true)} className="w-full py-4 bg-slate-900 text-amber-400 font-bold rounded-xl hover:bg-slate-800">Send Message →</button>
          </div>
        )}
      </div>
      {/* Map placeholder with image */}
      <div className="max-w-6xl mx-auto relative rounded-3xl overflow-hidden h-72">
        <img src={IMGS.campus} alt="campus location" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-slate-900/70 flex items-center justify-center flex-col gap-3">
          <div className="text-5xl">📍</div>
          <h4 className="text-xl font-bold text-white">Horizon International School</h4>
          <p className="text-slate-300 text-sm">14, Knowledge Park, Sector 62, Noida, UP – 201301</p>
          <button className="mt-2 px-6 py-2 bg-amber-500 text-slate-900 font-bold text-sm rounded-xl hover:bg-amber-400">Open in Google Maps</button>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN PORTAL ─────────────────────────────────────────────────────────────
function AdminPortal({ onBack }) {
  const [in_, setIn] = useState(false);
  const [tab, setTab] = useState("Dashboard");
  const [u, setU] = useState(""); const [p, setP] = useState("");
  const tabs = ["Dashboard","Students","Faculty","Fees","Complaints","Notices","Reports"];

  if (!in_) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-blue-950 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-10 w-full max-w-sm shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4"><span className="text-amber-400 text-2xl font-serif font-bold">H</span></div>
          <h2 className="font-serif text-2xl font-bold text-slate-900">Admin Portal</h2>
          <p className="text-slate-500 text-sm mt-1">Horizon International School</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-5 text-xs text-blue-800">💡 Any username & password works for demo</div>
        <div className="space-y-4">
          <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Username</label><input className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none" placeholder="admin" value={u} onChange={e=>setU(e.target.value)} /></div>
          <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Password</label><input type="password" className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none" placeholder="••••••••" value={p} onChange={e=>setP(e.target.value)} /></div>
          <button onClick={()=>setIn(true)} className="w-full py-3 bg-slate-900 text-amber-400 font-bold rounded-xl hover:bg-slate-800">Login as Admin</button>
          <button onClick={onBack} className="w-full py-3 border-2 border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 text-sm">← Back to Website</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <div className="w-60 bg-slate-900 flex-shrink-0 flex flex-col">
        <div className="p-5 border-b border-slate-700">
          <div className="flex items-center gap-3"><div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center"><span className="text-slate-900 font-bold text-sm">H</span></div><div><div className="text-white font-bold text-sm">Admin Panel</div><div className="text-slate-400 text-xs">Horizon School</div></div></div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {tabs.map(t=>(
            <button key={t} onClick={()=>setTab(t)} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${tab===t?"bg-amber-500 text-slate-900":"text-slate-300 hover:bg-slate-800"}`}>
              {{"Dashboard":"📊","Students":"👨‍🎓","Faculty":"👩‍🏫","Fees":"💰","Complaints":"📋","Notices":"📢","Reports":"📈"}[t]} {t}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-700"><button onClick={onBack} className="w-full py-2 text-xs text-slate-400 hover:text-white">← Back to Website</button></div>
      </div>
      <div className="flex-1 p-8 overflow-y-auto">
        {tab==="Dashboard" && (
          <div>
            <h2 className="font-serif text-3xl font-bold text-slate-900 mb-8">Dashboard Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
              {[["Total Students","3,247","👨‍🎓","bg-blue-500"],["Total Faculty","182","👩‍🏫","bg-emerald-500"],["Fee Collected","₹1.2 Cr","💰","bg-amber-500"],["Fee Pending","₹18 Lakh","⚠️","bg-red-500"]].map(([l,v,ic,c])=>(
                <div key={l} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                  <div className={`w-12 h-12 ${c} rounded-xl flex items-center justify-center text-xl mb-4`}>{ic}</div>
                  <div className="text-2xl font-bold text-slate-900">{v}</div>
                  <div className="text-slate-500 text-sm mt-1">{l}</div>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Recent Students</h3>
                {STUDENTS.map(s=>(
                  <div key={s.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                    <div className="flex items-center gap-3"><Av init={s.name.split(" ").map(n=>n[0]).join("")} size="sm" /><div><div className="font-semibold text-sm">{s.name}</div><div className="text-xs text-slate-500">{s.class}</div></div></div>
                    <Bdg text={s.fees} color={s.fees==="Paid"?"green":"red"} />
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Recent Complaints</h3>
                {COMPLAINTS.map(c=>(
                  <div key={c.id} className="py-3 border-b border-slate-100 last:border-0">
                    <div className="flex justify-between mb-1"><span className="font-semibold text-sm">{c.from}</span><Bdg text={c.status} color={c.status==="Resolved"?"green":c.status==="Pending"?"red":"blue"} /></div>
                    <p className="text-xs text-slate-500">{c.msg}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab==="Students" && (
          <div>
            <div className="flex justify-between items-center mb-6"><h2 className="font-serif text-3xl font-bold text-slate-900">Student Records</h2><button className="px-5 py-2 bg-slate-900 text-amber-400 font-bold text-sm rounded-xl">+ Add Student</button></div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b"><tr>{["ID","Name","Class","Father","Phone","Attendance","Fees"].map(h=><th key={h} className="px-5 py-4 text-left text-xs font-bold text-slate-600 uppercase whitespace-nowrap">{h}</th>)}</tr></thead>
                <tbody>
                  {STUDENTS.map(s=>(
                    <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-5 py-4 text-amber-600 font-mono text-xs font-semibold">{s.id}</td>
                      <td className="px-5 py-4 font-semibold">{s.name}</td>
                      <td className="px-5 py-4 text-slate-600">{s.class}</td>
                      <td className="px-5 py-4 text-slate-600 text-xs">{s.father}</td>
                      <td className="px-5 py-4 text-slate-600">{s.phone}</td>
                      <td className="px-5 py-4"><span className={`font-bold ${s.attendance>=90?"text-emerald-600":s.attendance>=75?"text-amber-600":"text-red-600"}`}>{s.attendance}%</span></td>
                      <td className="px-5 py-4"><Bdg text={s.fees} color={s.fees==="Paid"?"green":"red"} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {tab==="Faculty" && (
          <div>
            <div className="flex justify-between items-center mb-6"><h2 className="font-serif text-3xl font-bold text-slate-900">Faculty Management</h2><button className="px-5 py-2 bg-slate-900 text-amber-400 font-bold text-sm rounded-xl">+ Add Faculty</button></div>
            <div className="grid md:grid-cols-2 gap-4">
              {FACULTY.map(f=>(
                <div key={f.name} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex items-center gap-4">
                  <Av init={f.init} size="md" gold />
                  <div className="flex-1"><div className="font-bold text-slate-900">{f.name}</div><div className="text-amber-600 text-xs font-semibold">{f.dept}</div><div className="text-slate-500 text-xs">{f.qual} · {f.exp}</div></div>
                  <div className="flex gap-1"><button className="p-2 hover:bg-slate-100 rounded-lg text-sm">✏️</button><button className="p-2 hover:bg-red-50 rounded-lg text-sm">🗑️</button></div>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab==="Fees" && (
          <div>
            <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">Fee Management</h2>
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[["Total Due","₹1.38 Cr","bg-slate-900 text-amber-400"],["Collected","₹1.2 Cr","bg-emerald-600 text-white"],["Pending","₹18 Lakh","bg-red-600 text-white"]].map(([l,v,c])=>(
                <div key={l} className={`${c} rounded-2xl p-8 text-center`}><div className="text-3xl font-bold font-serif mb-2">{v}</div><div className="text-sm opacity-80">{l}</div></div>
              ))}
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b"><tr>{["Student","Class","Amount","Status","Action"].map(h=><th key={h} className="px-5 py-4 text-left text-xs font-bold text-slate-600 uppercase">{h}</th>)}</tr></thead>
                <tbody>{STUDENTS.map(s=>(
                  <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold">{s.name}</td>
                    <td className="px-5 py-4 text-slate-600">{s.class}</td>
                    <td className="px-5 py-4 font-semibold">₹{s.feeAmt.toLocaleString()}</td>
                    <td className="px-5 py-4"><Bdg text={s.fees} color={s.fees==="Paid"?"green":"red"} /></td>
                    <td className="px-5 py-4"><button className="text-xs font-bold text-amber-600 hover:underline">View Receipt</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}
        {tab==="Complaints" && (
          <div>
            <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">Complaints & Feedback</h2>
            <div className="space-y-4">
              {COMPLAINTS.map(c=>(
                <div key={c.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                  <div className="flex justify-between items-start mb-3"><div><span className="text-amber-600 font-mono text-xs font-bold">{c.id}</span><h4 className="font-bold text-slate-900 mt-1">{c.from} — {c.type}</h4></div><Bdg text={c.status} color={c.status==="Resolved"?"green":c.status==="Pending"?"red":"blue"} /></div>
                  <p className="text-slate-600 text-sm mb-3">{c.msg}</p>
                  <div className="flex justify-between items-center"><span className="text-xs text-slate-400">{c.date}</span><div className="flex gap-2"><button className="px-3 py-1 text-xs font-bold bg-emerald-100 text-emerald-700 rounded-lg">Mark Resolved</button><button className="px-3 py-1 text-xs font-bold bg-blue-100 text-blue-700 rounded-lg">Reply</button></div></div>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab==="Notices" && (
          <div>
            <div className="flex justify-between items-center mb-6"><h2 className="font-serif text-3xl font-bold text-slate-900">Notice Board</h2><button className="px-5 py-2 bg-slate-900 text-amber-400 font-bold text-sm rounded-xl">+ Post Notice</button></div>
            <div className="space-y-4">
              {[["School Closed – Republic Day 26 Jan","Holiday","All","2025-01-20"],["Annual Sports Day – Registration Open","Event","Students","2025-01-18"],["Parent-Teacher Meeting – 5th Feb","PTM","Parents","2025-01-15"],["Half Yearly Exam Schedule Released","Exam","All","2025-01-12"]].map(([t,tp,au,d])=>(
                <div key={t} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex justify-between items-center flex-wrap gap-4">
                  <div><div className="flex gap-2 mb-2"><Bdg text={tp} color="gold" /><Bdg text={au} color="blue" /></div><h4 className="font-bold text-slate-900">{t}</h4><p className="text-xs text-slate-400 mt-1">Posted: {d}</p></div>
                  <div className="flex gap-2"><button className="px-3 py-1 text-xs font-bold border border-slate-200 rounded-lg hover:bg-slate-50">Edit</button><button className="px-3 py-1 text-xs font-bold bg-red-100 text-red-600 rounded-lg">Delete</button></div>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab==="Reports" && (
          <div>
            <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">Reports & Analytics</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[{title:"Class-wise Attendance",rows:[["IX-A",92],["IX-B",85],["X-A",94],["X-B",88],["XI-Sci",90]]},{title:"Subject Performance",rows:[["Mathematics",78],["Science",82],["English",86],["Social Sc.",74],["Hindi",80]]}].map(r=>(
                <div key={r.title} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-5">{r.title}</h3>
                  <div className="space-y-4">
                    {r.rows.map(([l,v])=>(
                      <div key={l}><div className="flex justify-between text-sm mb-1"><span className="font-medium text-slate-700">{l}</span><span className="font-bold">{v}%</span></div><div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-amber-500 rounded-full" style={{width:`${v}%`}} /></div></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PARENT PORTAL ────────────────────────────────────────────────────────────
function ParentPortal({ onBack }) {
  const [student, setStudent] = useState(null);
  const [err, setErr] = useState("");
  const [tab, setTab] = useState("Overview");
  const [sid, setSid] = useState("");
  const [pwd, setPwd] = useState("");
  const [fbSent, setFbSent] = useState(false);

  const doLogin = () => {
    const found = STUDENTS.find(s => s.id.trim() === sid.trim() && s.pass === pwd.trim());
    if (found) { setStudent(found); setErr(""); }
    else setErr("❌ Invalid Student ID or Password. Try: HIS2024001 / parent123");
  };

  if (!student) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-blue-950 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-10 w-full max-w-sm shadow-2xl">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">👨‍👩‍👧</div>
          <h2 className="font-serif text-2xl font-bold text-slate-900">Parent Login</h2>
          <p className="text-slate-500 text-sm mt-1">Enter Student ID & Password</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-5">
          <p className="text-xs text-amber-800 font-semibold mb-1">Demo Accounts:</p>
          <p className="text-xs text-amber-700">ID: <strong>HIS2024001</strong> · Pass: <strong>parent123</strong></p>
          <p className="text-xs text-amber-700">ID: <strong>HIS2024002</strong> · Pass: <strong>parent456</strong></p>
          <p className="text-xs text-amber-700">ID: <strong>HIS2024003</strong> · Pass: <strong>parent789</strong></p>
        </div>
        {err && <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl px-4 py-3 mb-4">{err}</div>}
        <div className="space-y-4">
          <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Student ID</label>
            <input className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none" placeholder="e.g. HIS2024001" value={sid} onChange={e=>setSid(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLogin()} /></div>
          <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Password</label>
            <input type="password" className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none" placeholder="••••••••" value={pwd} onChange={e=>setPwd(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLogin()} /></div>
          <button onClick={doLogin} className="w-full py-3 bg-amber-500 text-slate-900 font-bold rounded-xl hover:bg-amber-400 transition-all">Login to Parent Portal</button>
          <button onClick={onBack} className="w-full py-3 border-2 border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 text-sm">← Back to Website</button>
        </div>
      </div>
    </div>
  );

  const tabs = ["Overview","Attendance","Performance","Fees","Homework","Feedback"];
  const avgMarks = Math.round(student.perf.reduce((a,b)=>a+b.m,0)/student.perf.length);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="bg-amber-500 px-8 py-4 flex justify-between items-center flex-wrap gap-3">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center"><span className="text-amber-400 font-bold text-sm">H</span></div>
          <div><div className="font-bold text-slate-900">Parent Portal</div><div className="text-slate-900/70 text-xs">{student.name} · {student.class} · {student.id}</div></div>
        </div>
        <button onClick={()=>{ setStudent(null); setSid(""); setPwd(""); }} className="text-slate-900/70 text-sm font-semibold hover:text-slate-900">Logout →</button>
      </div>
      <div className="flex gap-2 px-8 py-3 bg-white border-b border-slate-200 overflow-x-auto">
        {tabs.map(t=><button key={t} onClick={()=>setTab(t)} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${tab===t?"bg-slate-900 text-amber-400":"text-slate-600 hover:bg-slate-100"}`}>{t}</button>)}
      </div>
      <div className="p-8">
        {tab==="Overview" && (
          <div>
            <div className="grid md:grid-cols-4 gap-5 mb-8">
              {[[`${student.attendance}%`,"Attendance",student.attendance>=90?"text-emerald-600":"text-amber-600","📅"],[`${avgMarks}%`,"Avg Marks","text-blue-600","📊"],[student.fees,"Fee Status",student.fees==="Paid"?"text-emerald-600":"text-red-600","💰"],["#2","Class Rank","text-amber-600","🏆"]].map(([v,l,c,ic])=>(
                <div key={l} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center"><div className="text-3xl mb-2">{ic}</div><div className={`text-2xl font-bold ${c}`}>{v}</div><div className="text-slate-500 text-xs mt-1">{l}</div></div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-5 text-lg">Student Profile</h3>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                {[["Student ID",student.id],["Class & Section",student.class],["Roll Number",student.roll],["Date of Birth",student.dob],["Father's Name",student.father],["Mother's Name",student.mother],["Contact Number",student.phone]].map(([k,v])=>(
                  <div key={k} className="flex gap-3 py-2 border-b border-slate-100"><span className="font-semibold text-slate-600 w-36 flex-shrink-0">{k}:</span><span className="text-slate-800">{v}</span></div>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab==="Attendance" && (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-6 text-lg">Monthly Attendance Record</h3>
            <div className="flex gap-8 mb-8">
              <div className="text-center"><div className={`text-5xl font-bold ${student.attendance>=90?"text-emerald-600":"text-amber-600"}`}>{student.attendance}%</div><div className="text-slate-500 text-sm mt-1">Overall</div></div>
              <div className="text-center"><div className="text-5xl font-bold text-slate-900">184</div><div className="text-slate-500 text-sm mt-1">Days Present</div></div>
              <div className="text-center"><div className="text-5xl font-bold text-red-600">16</div><div className="text-slate-500 text-sm mt-1">Days Absent</div></div>
            </div>
            <h4 className="font-semibold text-slate-700 mb-3 text-sm">November 2024</h4>
            <div className="grid grid-cols-7 gap-2 mb-2">
              {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=><div key={d} className="text-center text-xs text-slate-400 font-semibold py-1">{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({length:30},(_,i)=>{
                const day = i+1;
                const isSun = (i+4)%7===6;
                const isAbs = [5,12,19].includes(day);
                return <div key={i} className={`h-9 rounded-lg flex items-center justify-center text-xs font-bold ${isSun?"bg-slate-100 text-slate-300":isAbs?"bg-red-100 text-red-600":"bg-emerald-100 text-emerald-700"}`}>{day}</div>;
              })}
            </div>
            <div className="flex gap-5 mt-4 text-xs"><span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-200 rounded inline-block"/>Present</span><span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-200 rounded inline-block"/>Absent</span><span className="flex items-center gap-1"><span className="w-3 h-3 bg-slate-200 rounded inline-block"/>Sunday</span></div>
          </div>
        )}
        {tab==="Performance" && (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-6 text-lg">Academic Performance — Half Yearly 2024</h3>
            <div className="space-y-6">
              {student.perf.map(p=>(
                <div key={p.s}>
                  <div className="flex justify-between mb-2"><span className="font-semibold text-slate-800">{p.s}</span><span className={`font-bold text-lg ${p.m>=90?"text-emerald-600":p.m>=75?"text-blue-600":p.m>=60?"text-amber-600":"text-red-600"}`}>{p.m}/100</span></div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden"><div className={`h-full rounded-full transition-all ${p.m>=90?"bg-emerald-500":p.m>=75?"bg-blue-500":p.m>=60?"bg-amber-500":"bg-red-500"}`} style={{width:`${p.m}%`}}/></div>
                  <div className="text-xs text-slate-400 mt-1">{p.m>=90?"Outstanding 🌟":p.m>=75?"Good 👍":p.m>=60?"Average 📈":"Needs Improvement ⚠️"}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-slate-50 rounded-2xl p-5 flex items-center justify-between">
              <div><div className="text-slate-500 text-sm">Overall Percentage</div><div className="font-serif text-4xl font-bold text-slate-900 mt-1">{avgMarks}%</div></div>
              <div className="text-right"><div className="text-slate-500 text-sm">Grade</div><div className={`font-serif text-4xl font-bold mt-1 ${avgMarks>=90?"text-emerald-600":avgMarks>=75?"text-blue-600":avgMarks>=60?"text-amber-600":"text-red-600"}`}>{avgMarks>=90?"A+":avgMarks>=75?"A":avgMarks>=60?"B":"C"}</div></div>
            </div>
          </div>
        )}
        {tab==="Fees" && (
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 mb-6">
              <h3 className="font-bold text-slate-900 mb-5 text-lg">Fee Summary — 2024-25</h3>
              <div className={`p-5 rounded-xl mb-5 ${student.fees==="Paid"?"bg-emerald-50 border border-emerald-200":"bg-red-50 border border-red-200"}`}>
                <div className="flex justify-between items-center flex-wrap gap-3">
                  <div><div className="font-bold text-slate-900 text-lg">Annual Fee 2024-25</div><div className="text-slate-500 text-sm">Session: April 2024 – March 2025</div></div>
                  <div className="text-right"><div className="text-3xl font-bold text-slate-900">₹{student.feeAmt.toLocaleString()}</div><div className="mt-1"><Bdg text={student.fees} color={student.fees==="Paid"?"green":"red"} /></div></div>
                </div>
              </div>
              {student.fees==="Pending" ? <button className="w-full py-4 bg-amber-500 text-slate-900 font-bold rounded-xl hover:bg-amber-400">💳 Pay Now — ₹{student.feeAmt.toLocaleString()}</button>
                : <button className="w-full py-3 border-2 border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50">📥 Download Receipt</button>}
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-4">Fee Breakup</h3>
              {[["Tuition Fee",28000],["Development Fee",8000],["Sports Fee",3000],["Library Fee",2000],["Lab & Technology Fee",4000]].map(([k,v])=>(
                <div key={k} className="flex justify-between py-3 border-b border-slate-100 text-sm last:border-0"><span className="text-slate-600">{k}</span><span className="font-semibold">₹{v.toLocaleString()}</span></div>
              ))}
              <div className="flex justify-between py-3 font-bold text-slate-900"><span>Total</span><span>₹{student.feeAmt.toLocaleString()}</span></div>
            </div>
          </div>
        )}
        {tab==="Homework" && (
          <div className="space-y-4">
            {[{sub:"Mathematics",hw:"Complete Exercise 5.3 — Q1 to Q10",due:"Tomorrow",status:"Pending"},{sub:"Science",hw:"Draw labeled diagram of the digestive system",due:"3 days",status:"Submitted"},{sub:"English",hw:"Write an essay on Climate Change (500 words)",due:"5 days",status:"Pending"},{sub:"Hindi",hw:"पाठ 7 के प्रश्न-उत्तर लिखें",due:"2 days",status:"Submitted"}].map(h=>(
              <div key={h.sub} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex justify-between items-start flex-wrap gap-3">
                <div><Bdg text={h.sub} color="blue" /><h4 className="font-semibold text-slate-900 mt-2">{h.hw}</h4><p className="text-xs text-slate-400 mt-1">⏱️ Due in: {h.due}</p></div>
                <Bdg text={h.status} color={h.status==="Submitted"?"green":"red"} />
              </div>
            ))}
          </div>
        )}
        {tab==="Feedback" && (
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-6">
              <h3 className="font-bold text-slate-900 mb-5 text-lg">Teacher's Feedback</h3>
              {[{t:"Dr. Anita Rao",s:"Mathematics",fb:`${student.name} is performing well in Mathematics. Problem-solving approach is commendable. Should work more on speed.`,r:5},{t:"Mr. Suresh Kumar",s:"Science/Physics",fb:`Good understanding of concepts. Lab work is satisfactory. Needs to improve written expression in answers.`,r:4}].map(f=>(
                <div key={f.s} className="border-b border-slate-100 pb-5 mb-5 last:border-0 last:mb-0">
                  <div className="flex justify-between mb-2 flex-wrap gap-2"><div className="flex items-center gap-2"><span className="font-semibold text-slate-900 text-sm">{f.t}</span><Bdg text={f.s} color="gold" /></div><div className="flex gap-0.5">{Array.from({length:5},(_,i)=><span key={i} className={i<f.r?"text-amber-400":"text-slate-200"}>★</span>)}</div></div>
                  <p className="text-slate-600 text-sm italic">"{f.fb}"</p>
                </div>
              ))}
            </div>
            {!fbSent ? (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Submit Feedback / Complaint</h3>
                <div className="space-y-4">
                  <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Type</label>
                    <select className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none bg-white"><option>Feedback</option><option>Complaint</option><option>Suggestion</option></select></div>
                  <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Message</label><textarea rows={4} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-amber-400 focus:outline-none resize-none" placeholder="Write your message..."/></div>
                  <button onClick={()=>setFbSent(true)} className="w-full py-3 bg-amber-500 text-slate-900 font-bold rounded-xl hover:bg-amber-400">Submit</button>
                </div>
              </div>
            ) : (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                <div className="text-4xl mb-3">✅</div>
                <h4 className="font-bold text-slate-900">Feedback Submitted Successfully!</h4>
                <p className="text-slate-500 text-sm mt-1 mb-4">School admin will respond within 48 hours.</p>
                <button onClick={()=>setFbSent(false)} className="px-5 py-2 bg-slate-900 text-amber-400 font-bold text-sm rounded-xl">Submit Another</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── TEACHER PORTAL ───────────────────────────────────────────────────────────
function TeacherPortal({ onBack }) {
  const [in_, setIn] = useState(false);
  const [tab, setTab] = useState("My Students");
  const teacher = {name:"Dr. Anita Rao",dept:"Mathematics",classes:["X-A","X-B","IX-A"],init:"AR"};
  const tabs = ["My Students","Homework","Test Results","Feedback","Complaints"];

  if (!in_) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-blue-950 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-10 w-full max-w-sm shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">👩‍🏫</div>
          <h2 className="font-serif text-2xl font-bold text-slate-900">Teacher Portal</h2>
          <p className="text-slate-500 text-sm mt-1">Access your classroom dashboard</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-5 text-xs text-blue-800">💡 Any ID & password works for demo</div>
        <div className="space-y-4">
          <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Teacher ID</label><input className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none" placeholder="e.g. TCH001" /></div>
          <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Password</label><input type="password" className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none" placeholder="••••••••" /></div>
          <button onClick={()=>setIn(true)} className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-500">Login</button>
          <button onClick={onBack} className="w-full py-3 border-2 border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 text-sm">← Back to Website</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="bg-emerald-600 px-8 py-4 flex justify-between items-center flex-wrap gap-3">
        <div className="flex items-center gap-4"><Av init={teacher.init} size="md" /><div><div className="font-bold text-white">{teacher.name}</div><div className="text-emerald-100 text-xs">{teacher.dept} · {teacher.classes.join(", ")}</div></div></div>
        <button onClick={()=>setIn(false)} className="text-emerald-100 text-sm font-semibold hover:text-white">Logout →</button>
      </div>
      <div className="flex gap-2 px-8 py-3 bg-white border-b border-slate-200 overflow-x-auto">
        {tabs.map(t=><button key={t} onClick={()=>setTab(t)} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${tab===t?"bg-emerald-600 text-white":"text-slate-600 hover:bg-slate-100"}`}>{t}</button>)}
      </div>
      <div className="p-8">
        {tab==="My Students" && (
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-6">My Students — Class X-A</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b"><tr>{["Student","ID","Attendance","Last Test","Homework","Performance","Action"].map(h=><th key={h} className="px-5 py-4 text-left text-xs font-bold text-slate-600 uppercase whitespace-nowrap">{h}</th>)}</tr></thead>
                <tbody>{TEACHER_STUDENTS.map(s=>(
                  <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold">{s.name}</td>
                    <td className="px-5 py-4 text-amber-600 font-mono text-xs">{s.id}</td>
                    <td className="px-5 py-4"><span className={`font-bold ${s.attendance>=90?"text-emerald-600":s.attendance>=75?"text-amber-600":"text-red-600"}`}>{s.attendance}%</span></td>
                    <td className="px-5 py-4 font-bold">{s.lastTest}/100</td>
                    <td className="px-5 py-4"><Bdg text={s.hw} color={s.hw==="Submitted"?"green":"red"} /></td>
                    <td className="px-5 py-4"><Bdg text={s.perf} color={s.perf==="Excellent"?"green":s.perf==="Good"?"blue":s.perf==="Average"?"gold":"red"} /></td>
                    <td className="px-5 py-4"><button className="text-xs text-emerald-600 font-bold hover:underline">Add Remarks</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}
        {tab==="Homework" && (
          <div>
            <div className="flex justify-between items-center mb-6"><h2 className="font-serif text-2xl font-bold text-slate-900">Assign Homework</h2></div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-4">Add New Assignment</h4>
                <div className="space-y-4">
                  <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Class</label>
                    <select className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white">{teacher.classes.map(c=><option key={c}>{c}</option>)}</select></div>
                  <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Title</label><input className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none" placeholder="e.g. Exercise 5.3 Q1-10"/></div>
                  <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Due Date</label><input type="date" className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none"/></div>
                  <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Description</label><textarea rows={3} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none resize-none" placeholder="Describe the assignment..."/></div>
                  <button className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-500">Assign Homework</button>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-4">Recent Assignments</h4>
                {[["Chapter 5 – AP","X-A","22 Nov","22/25"],["Quadratic Equations Set","X-A","20 Nov","25/25"],["Polynomials Worksheet","IX-A","18 Nov","28/30"]].map(([t,c,d,sub])=>(
                  <div key={t} className="border-b border-slate-100 pb-3 mb-3 last:border-0"><div className="font-semibold text-sm">{t}</div><div className="flex gap-3 text-xs text-slate-500 mt-1"><span>{c}</span><span>Due: {d}</span><span className="text-emerald-600 font-semibold">✓ {sub} submitted</span></div></div>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab==="Test Results" && (
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-6">Test Results — Unit Test 3</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5 text-sm text-amber-800 font-semibold">Mathematics — Class X-A — Max Marks: 25</div>
              <table className="w-full text-sm">
                <thead className="border-b border-slate-200"><tr>{["Student","Marks (out of 25)","Grade","Remarks"].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">{h}</th>)}</tr></thead>
                <tbody>{TEACHER_STUDENTS.map(s=>{
                  const m = Math.round(s.lastTest/4);
                  const g = m>=23?"A+":m>=20?"A":m>=17?"B":m>=14?"C":"D";
                  return <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold">{s.name}</td>
                    <td className="px-4 py-3"><input defaultValue={m} className="w-16 border border-slate-200 rounded-lg px-2 py-1 text-center text-sm"/></td>
                    <td className="px-4 py-3"><Bdg text={g} color={g.startsWith("A")?"green":g==="B"?"blue":g==="C"?"gold":"red"} /></td>
                    <td className="px-4 py-3"><input placeholder="Add remark..." className="border border-slate-200 rounded-lg px-3 py-1 text-xs w-48"/></td>
                  </tr>;
                })}</tbody>
              </table>
              <button className="mt-4 px-6 py-2 bg-emerald-600 text-white font-bold text-sm rounded-xl">Save Results</button>
            </div>
          </div>
        )}
        {tab==="Feedback" && (
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-6">Student Feedback</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {TEACHER_STUDENTS.map(s=>(
                <div key={s.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-center gap-3 mb-4"><Av init={s.name.split(" ").map(n=>n[0]).join("")} size="md" /><div className="flex-1"><div className="font-bold text-slate-900">{s.name}</div><div className="text-slate-500 text-xs">{s.id}</div></div><Bdg text={s.perf} color={s.perf==="Excellent"?"green":s.perf==="Good"?"blue":"gold"} /></div>
                  <textarea rows={3} defaultValue={`${s.name} ${s.perf==="Excellent"?"is performing exceptionally well. Excellent concepts & speed. Keep it up!":s.perf==="Good"?"shows good understanding. Can do better with regular practice.":"needs to put in more effort. Regular revision is strongly recommended."}`} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none resize-none"/>
                  <button className="mt-3 px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-lg hover:bg-emerald-500">Send to Parent</button>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab==="Complaints" && (
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-6">Complaints Received</h2>
            <div className="space-y-4 mb-8">
              {[{from:"Parent – Sharma (Aryan)",msg:"Requesting more practice worksheets before board exams",date:"18 Nov",status:"New"},{from:"Parent – Mehta (Karan)",msg:"Child struggling with Chapter 6 Triangles. Needs extra guidance.",date:"15 Nov",status:"Replied"}].map(c=>(
                <div key={c.from} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                  <div className="flex justify-between items-start mb-3 flex-wrap gap-2"><div><h4 className="font-bold text-slate-900">{c.from}</h4><p className="text-xs text-slate-400">{c.date}</p></div><Bdg text={c.status} color={c.status==="New"?"red":"green"} /></div>
                  <p className="text-slate-600 text-sm mb-4">{c.msg}</p>
                  <textarea rows={2} placeholder="Reply to this complaint..." className="w-full border-2 border-slate-200 rounded-xl px-4 py-2 text-sm focus:border-emerald-400 focus:outline-none resize-none mb-2"/>
                  <button className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-lg">Send Reply</button>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-4">File Complaint to Admin</h3>
              <div className="space-y-4">
                <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Type</label>
                  <select className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"><option>Infrastructure</option><option>Facilities</option><option>Student Behavior</option><option>Administrative</option></select></div>
                <div><label className="block text-xs font-bold text-slate-600 mb-2 uppercase">Description</label><textarea rows={3} className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none resize-none" placeholder="Describe your complaint..."/></div>
                <button className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-500">Submit to Admin</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ setActive }) {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="px-8 md:px-16 py-14 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center"><span className="text-slate-900 font-serif font-bold text-lg">H</span></div><div><div className="font-serif font-bold text-lg">Horizon International</div><div className="text-amber-400 text-xs">School · Est. 1998</div></div></div>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">CBSE Affiliated | School No. 2430156 | ISO 9001 Certified</p>
          <div className="flex gap-2">{["F","T","I","Y"].map(s=><button key={s} className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 text-amber-400 text-xs font-bold transition-all">{s}</button>)}</div>
        </div>
        <div>
          <h4 className="font-bold text-amber-400 mb-4 uppercase text-xs tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">{["Home","About","Faculty","Infrastructure","Activities","Gallery","Admissions","Contact"].map(l=><li key={l}><button onClick={()=>setActive(l)} className="text-slate-400 hover:text-amber-400 transition-colors">{l}</button></li>)}</ul>
        </div>
        <div>
          <h4 className="font-bold text-amber-400 mb-4 uppercase text-xs tracking-wider">Academics</h4>
          <ul className="space-y-2 text-sm text-slate-400">{["Nursery to Class V","Middle School VI–VIII","Secondary IX–X","Senior Secondary XI–XII","Science Stream","Commerce Stream","Humanities Stream"].map(i=><li key={i}>{i}</li>)}</ul>
        </div>
        <div>
          <h4 className="font-bold text-amber-400 mb-4 uppercase text-xs tracking-wider">Contact</h4>
          <div className="space-y-3 text-sm text-slate-400">
            <div className="flex gap-2 items-start"><span className="text-amber-500 mt-0.5">📍</span>14, Knowledge Park, Sector 62, Noida, UP – 201301</div>
            <div className="flex gap-2"><span className="text-amber-500">📞</span>+91 98765 43210</div>
            <div className="flex gap-2"><span className="text-amber-500">✉️</span>info@horizonschool.edu.in</div>
            <div className="flex gap-2"><span className="text-amber-500">🕐</span>Mon–Sat: 8:00 AM – 4:00 PM</div>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 px-8 md:px-16 py-4 flex justify-between items-center text-xs text-slate-500 flex-wrap gap-2">
        <span>© 2025 Horizon International School. All rights reserved.</span>
        <span>Demo Website — For Presentation Purposes</span>
      </div>
    </footer>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("Home");
  const [portal, setPortal] = useState(null);

  if (portal==="admin")   return <AdminPortal   onBack={()=>setPortal(null)} />;
  if (portal==="parent")  return <ParentPortal  onBack={()=>setPortal(null)} />;
  if (portal==="teacher") return <TeacherPortal onBack={()=>setPortal(null)} />;

  const PAGE = {Home:<Home setActive={setActive}/>,About:<About/>,Faculty:<Faculty/>,Infrastructure:<Infrastructure/>,Activities:<Activities/>,Gallery:<Gallery/>,Admissions:<Admissions/>,Contact:<Contact/>};

  return (
    <div className="min-h-screen">
      <Navbar active={active} setActive={setActive} setPortal={setPortal} />
      <main>{PAGE[active]}</main>
      {active!=="Home" && (
        <div className="bg-amber-500 text-slate-900 text-center py-3 text-sm font-semibold">
          📢 Admissions Open for 2025-26 Session · Limited Seats Available ·{" "}
          <button onClick={()=>setActive("Admissions")} className="underline font-bold">Apply Now →</button>
        </div>
      )}
      <Footer setActive={setActive} />
    </div>
  );
}