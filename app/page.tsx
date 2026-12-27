"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, CalendarDays,
  Check, ChevronDown, CircleHelp, Clapperboard, Clock3, Command, Compass,
  CreditCard, Flame, FolderHeart, Heart, LayoutDashboard, Lightbulb,
  MessageCircle, MoreHorizontal, Plus, Search, Settings, Sparkles, Target,
  TrendingUp, Users, Video, WandSparkles, X
} from "lucide-react";

type Tab = "Overview" | "Content planner" | "Brand deals" | "Analytics";
const nav: { label: Tab; icon: typeof LayoutDashboard }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Content planner", icon: CalendarDays },
  { label: "Brand deals", icon: FolderHeart },
  { label: "Analytics", icon: TrendingUp },
];

const posts = [
  { day: "MON", date: "28", type: "Reel", title: "A slow morning in Manila ☀️", time: "10:30 AM", status: "Published", color: "peach" },
  { day: "TUE", date: "29", type: "Carousel", title: "5 little things I’m loving", time: "6:00 PM", status: "Ready", color: "lavender" },
  { day: "WED", date: "30", type: "Story", title: "Get ready with me", time: "12:00 PM", status: "Draft", color: "mint" },
];

const deals = [
  { brand: "Glow Recipe", campaign: "Dewy Days — Summer launch", fee: "₱35,000", due: "Jan 08, 2027", state: "In progress", initials: "GR", tone: "rose" },
  { brand: "Luxe Organix", campaign: "Everyday glow essentials", fee: "₱22,500", due: "Jan 14, 2027", state: "Awaiting approval", initials: "LO", tone: "sand" },
  { brand: "The Coffee Bean", campaign: "Little rituals campaign", fee: "₱18,000", due: "Jan 20, 2027", state: "Negotiating", initials: "CB", tone: "brown" },
];

export default function Home() {
  const [active, setActive] = useState<Tab>("Overview");
  const [query, setQuery] = useState("");
  const [showComposer, setShowComposer] = useState(false);
  const [idea, setIdea] = useState("");
  const [generated, setGenerated] = useState(false);
  const [done, setDone] = useState<string[]>(["Brief approved"]);
  const filteredDeals = useMemo(() => deals.filter(d => (d.brand + d.campaign).toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark"><Sparkles size={18}/></span><span>muse<span className="brand-dot">.</span></span></a>
        <div className="workspace"><div className="avatar avatar-main">M</div><div><strong>Monique’s studio</strong><small>Creator workspace</small></div><ChevronDown size={15}/></div>
        <div className="nav-label">WORKSPACE</div>
        <nav>{nav.map(({label, icon: Icon}) => <button key={label} onClick={() => setActive(label)} className={active === label ? "nav-item active" : "nav-item"}><Icon size={17}/><span>{label}</span>{label === "Brand deals" && <i className="nav-count">3</i>}</button>)}</nav>
        <div className="nav-label tools-label">YOUR TOOLS</div>
        <button className="nav-item" onClick={() => setShowComposer(true)}><WandSparkles size={17}/><span>AI creative studio</span><span className="new-pill">NEW</span></button>
        <button className="nav-item" onClick={() => setActive("Analytics")}><Users size={17}/><span>My audience</span></button>
        <button className="nav-item" onClick={() => setActive("Brand deals")}><CreditCard size={17}/><span>Income tracker</span></button>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={16}/></div><strong>Your next big idea<br/>starts here.</strong><p>Make room for more of what you love creating.</p><button onClick={() => setShowComposer(true)}>Explore AI studio <ArrowRight size={14}/></button></div>
          <button className="nav-item"><Settings size={17}/><span>Settings</span></button>
          <div className="profile"><div className="avatar profile-avatar">M</div><div><strong>Monique Sta. Ana</strong><small>@heyitsmonique</small></div><MoreHorizontal size={18}/></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="crumb">Workspace <span>/</span> <strong>{active}</strong></div>
          <div className="top-actions"><div className="search-box"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search anything..."/><kbd>⌘ K</kbd></div><button className="icon-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">M</div></div>
        </header>

        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> MONDAY, DECEMBER 28, 2026</div><h1>{active === "Overview" ? "Your creative space." : active === "Content planner" ? "Make something magic." : active === "Brand deals" ? "Good things are growing." : "The numbers, beautifully."}</h1><p className="subtitle">{active === "Overview" ? "A little overview of everything you’re building. Keep going, it’s looking good." : "A calm place to plan, create, and grow your creator business."}</p></div><button className="primary-button" onClick={() => setShowComposer(true)}><Plus size={17}/> Create something</button></div>

          {active === "Overview" && <>
            <div className="stats-grid">
              <Stat icon={<Users size={17}/>} label="Total followers" value="128.4K" change="+12.8%" note="vs. last month" positive/>
              <Stat icon={<Heart size={17}/>} label="Engagement rate" value="6.82%" change="+0.6%" note="vs. last month" positive/>
              <Stat icon={<Activity size={17}/>} label="Total reach" value="842.6K" change="+18.2%" note="vs. last month" positive/>
              <Stat icon={<CreditCard size={17}/>} label="Monthly earnings" value="₱75.5K" change="+8.4%" note="vs. last month" positive/>
            </div>
            <div className="dashboard-grid">
              <section className="panel performance-panel"><div className="panel-heading"><div><span className="section-kicker">YOUR GROWTH</span><h2>Looking good lately.</h2></div><button className="select-button">Last 30 days <ChevronDown size={14}/></button></div><div className="chart-legend"><span><i className="legend-dot purple"/> Reach</span><span><i className="legend-dot peach-dot"/> Engagement</span></div><div className="chart"><div className="chart-y"><span>100k</span><span>75k</span><span>50k</span><span>25k</span><span>0</span></div><div className="chart-plot"><div className="gridline g1"/><div className="gridline g2"/><div className="gridline g3"/><div className="gridline g4"/><svg viewBox="0 0 650 190" preserveAspectRatio="none" role="img" aria-label="Reach and engagement trend chart"><defs><linearGradient id="fillPurple" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9a7bd4" stopOpacity=".24"/><stop offset="100%" stopColor="#9a7bd4" stopOpacity="0"/></linearGradient></defs><path d="M0 145 C35 130 45 140 78 118 S125 130 155 96 S205 112 235 83 S285 100 315 70 S365 95 395 58 S445 70 475 44 S530 61 560 25 S620 42 650 10 L650 190 L0 190Z" fill="url(#fillPurple)"/><path d="M0 145 C35 130 45 140 78 118 S125 130 155 96 S205 112 235 83 S285 100 315 70 S365 95 395 58 S445 70 475 44 S530 61 560 25 S620 42 650 10" fill="none" stroke="#9272ca" strokeWidth="3" strokeLinecap="round"/><path d="M0 166 C45 160 55 152 90 158 S145 142 180 150 S230 137 270 145 S315 123 360 133 S405 112 450 120 S500 100 545 110 S605 92 650 96" fill="none" stroke="#e7a18b" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 5"/></svg><div className="chart-x"><span>Dec 01</span><span>Dec 06</span><span>Dec 12</span><span>Dec 18</span><span>Dec 24</span><span>Dec 28</span></div></div></div><div className="chart-foot"><span><TrendingUp size={14}/> Your reach is up <strong>18.2%</strong> this month</span><button onClick={() => setActive("Analytics")}>Full report <ArrowRight size={14}/></button></div></section>

              <section className="panel audience-panel"><div className="panel-heading"><div><span className="section-kicker">THE COMMUNITY</span><h2>Your people.</h2></div><button className="more-button"><MoreHorizontal size={19}/></button></div><div className="audience-total"><strong>128,420</strong><span><ArrowUpRight size={14}/> 12.8%</span></div><p className="muted small">Total audience across platforms</p><div className="platform-list"><Platform icon="◎" name="Instagram" followers="86.2K" percent="67%" width="67" tone="ig"/><Platform icon="♪" name="TikTok" followers="32.8K" percent="25%" width="25" tone="tt"/><Platform icon="▶" name="YouTube" followers="9.4K" percent="8%" width="8" tone="yt"/></div><div className="audience-note"><span><Lightbulb size={15}/></span><p><strong>Little insight</strong><br/>Your Instagram community grew fastest this week. Keep that momentum!</p></div></section>
            </div>
            <div className="lower-grid">
              <section className="panel planner-panel"><div className="panel-heading"><div><span className="section-kicker">UP NEXT</span><h2>Content on your calendar.</h2></div><button className="text-button" onClick={() => setActive("Content planner")}>View calendar <ArrowRight size={14}/></button></div><div className="post-list">{posts.map(post => <div className="post-row" key={post.date}><div className="date-tile"><small>{post.day}</small><strong>{post.date}</strong></div><div className={"post-thumb "+post.color}>{post.type === "Reel" ? <Video size={18}/> : post.type === "Carousel" ? <Clapperboard size={18}/> : <MessageCircle size={18}/>}</div><div className="post-info"><strong>{post.title}</strong><small>{post.type} · {post.time}</small></div><span className={"status status-"+post.status.toLowerCase().replace(" ","-")}>{post.status}</span></div>)}</div></section>
              <section className="panel deals-panel"><div className="panel-heading"><div><span className="section-kicker">MAKING MOVES</span><h2>Brand love.</h2></div><button className="text-button" onClick={() => setActive("Brand deals")}>All deals <ArrowRight size={14}/></button></div><div className="deal-highlight"><div className="deal-spark"><Sparkles size={17}/></div><div><small>ACTIVE PARTNERSHIPS</small><strong>₱75,500</strong><span>Potential campaign income</span></div><span className="deal-up"><ArrowUpRight size={17}/></span></div><div className="mini-deals">{deals.slice(0,2).map(d => <div className="mini-deal" key={d.brand}><div className={"brand-avatar "+d.tone}>{d.initials}</div><div><strong>{d.brand}</strong><small>{d.state}</small></div><b>{d.fee}</b></div>)}</div></section>
            </div>
          </>}

          {active === "Content planner" && <section className="panel full-panel"><div className="panel-heading"><div><span className="section-kicker">DECEMBER 2026</span><h2>Your upcoming content.</h2></div><button className="primary-button small-primary" onClick={() => setShowComposer(true)}><Plus size={15}/> Add a post</button></div><div className="planner-cards">{posts.map(p => <article className="planner-card" key={p.date}><div className={"planner-art "+p.color}>{p.type === "Reel" ? <Video/> : p.type === "Carousel" ? <Clapperboard/> : <MessageCircle/>}</div><div className="planner-card-body"><span className="section-kicker">{p.day}, DEC {p.date} · {p.time}</span><h3>{p.title}</h3><p>{p.type} content · Instagram</p><span className={"status status-"+p.status.toLowerCase().replace(" ","-")}>{p.status}</span></div></article>)}</div></section>}

          {active === "Brand deals" && <section className="panel full-panel"><div className="panel-heading"><div><span className="section-kicker">YOUR PARTNERSHIPS</span><h2>Good people, good work.</h2></div><button className="primary-button small-primary" onClick={() => setShowComposer(true)}><Plus size={15}/> Add partnership</button></div><div className="deal-table">{filteredDeals.map(d => <div className="deal-table-row" key={d.brand}><div className={"brand-avatar "+d.tone}>{d.initials}</div><div className="deal-brand"><strong>{d.brand}</strong><small>{d.campaign}</small></div><div className="deal-due"><small>DELIVERABLE DUE</small><strong>{d.due}</strong></div><strong className="deal-fee">{d.fee}</strong><span className="status status-ready">{d.state}</span></div>)}{filteredDeals.length === 0 && <p className="empty-state">No partnerships match your search.</p>}</div></section>}

          {active === "Analytics" && <div className="analytics-grid"><section className="panel full-panel"><span className="section-kicker">AUDIENCE SNAPSHOT</span><h2>Your influence, in numbers.</h2><div className="stats-grid inner-stats"><Stat label="Average likes" value="8,240" change="+9.2%" positive/><Stat label="Average comments" value="342" change="+4.1%" positive/><Stat label="Story views" value="21.8K" change="+14.7%" positive/><Stat label="Profile visits" value="46.2K" change="+11.3%" positive/></div><div className="insight-box"><Lightbulb size={18}/><div><strong>Your audience loves lifestyle content.</strong><p>Recent lifestyle reels are outperforming your average reach. Try sharing more behind-the-scenes moments this week.</p></div></div></section></div>}
        </div>
        <footer className="footer"><span>Made with a little <Heart size={12} fill="currentColor"/> and a lot of creativity.</span><span><CircleHelp size={13}/> Need a hand?</span></footer>
      </section>

      {showComposer && <div className="modal-backdrop" onClick={() => setShowComposer(false)}><section className="composer-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setShowComposer(false)}><X size={18}/></button><div className="modal-icon"><WandSparkles size={21}/></div><span className="section-kicker">MUSE CREATIVE STUDIO</span><h2>Let’s make something lovely.</h2><p>Tell your creative assistant what you’re dreaming up. We’ll shape it into a starting point.</p><label htmlFor="idea">What are we creating today?</label><textarea id="idea" value={idea} onChange={e => {setIdea(e.target.value);setGenerated(false)}} placeholder="e.g. A fun Instagram Reel about my Sunday reset routine..."/><button className="primary-button modal-submit" disabled={!idea.trim()} onClick={() => setGenerated(true)}><Sparkles size={16}/> Create my concept</button>{generated && <div className="generated-note"><Check size={16}/><span>Your idea is saved as a concept: <strong>{idea}</strong><br/><small>This starter workspace uses local demo interactions. Connect an AI provider to generate finished captions and scripts.</small></span></div>}</section></div>}
    </main>
  );
}

function Stat({icon, label, value, change, note, positive}: {icon?: React.ReactNode; label:string; value:string; change:string; note?:string; positive?:boolean}) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><i>{icon ?? <Target size={16}/>}</i></div><div className="stat-value">{value}</div><div className="stat-change"><span className={positive ? "positive" : ""}><ArrowUpRight size={13}/>{change}</span><small>{note ?? "vs. last month"}</small></div></div>;
}
function Platform({icon,name,followers,percent,width,tone}:{icon:string;name:string;followers:string;percent:string;width:string;tone:string}) {
  return <div className="platform-row"><div className={"platform-icon "+tone}>{icon}</div><div className="platform-main"><div><strong>{name}</strong><span>{followers}</span></div><div className="progress-track"><i style={{width:width+"%"}}/></div></div><small>{percent}</small></div>;
}