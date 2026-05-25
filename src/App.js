import React from "react";
import "./style.css";

export default function App() {
  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
    </div>
  );
}
import { useState } from "react";
const coins = "◎";
const SOCIALS = [
  { id: "tg", label: "Telegram", emoji: "✈️", color: "#229ED9", url: "https://t.me/+AekqYVUHMxkyZTVi" },
  { id: "ig", label: "Instagram", emoji: "📸", color: "#E1306C", url: "https://www.instagram.com/nevidomyi_official" },
  { id: "fb", label: "Facebook", emoji: "👥", color: "#1877F2", url: "https://www.facebook.com/share/1B5er76ZwS/?mibextid=wwXIfr" },
  { id: "tt", label: "TikTok", emoji: "🎵", color: "#fff", url: "https://www.tiktok.com/@nevidomyi_official" },
  { id: "yt", label: "YouTube", emoji: "▶️", color: "#FF0000", url: "https://www.youtube.com/@nevidomyi_official" },
];
const newsData = [
  { id: 1, category: "ПОЛІТИКА", categoryColor: "#FF2D2D", time: "2 хв тому", title: "Рада ЄС затвердила 19-й пакет санкцій проти РФ", subtitle: "Додано 47 фізосіб і 18 організацій", reward: 150, breaking: true, read: false },
  { id: 2, category: "ФРОНТ", categoryColor: "#FF6B35", time: "1 год тому", title: "Знищено російський С-400 на Запорізькому напрямку", subtitle: "Атака дронами вночі, підтверджено відео", reward: 30, breaking: false, read: false },
  { id: 3, category: "СПОРТ", categoryColor: "#c9a800", time: "3 год тому", title: "Усик підтвердив бій-реванш із Ф'юрі у грудні", subtitle: "Офіційна заява від промоутерської команди", reward: 30, breaking: false, read: false },
  { id: 4, category: "ТЕХНО", categoryColor: "#4ECDC4", time: "4 год тому", title: "Apple показала перші AR-окуляри Vision Pro 2", subtitle: "Легші, дешевші, з покращеним екраном", reward: 30, breaking: false, read: false },
  { id: 5, category: "ЕКОНОМІКА", categoryColor: "#7ed957", time: "5 год тому", title: "НБУ підвищив прогноз ВВП до 3.8% на 2025 рік", subtitle: "Кращі показники завдяки відновленню експорту", reward: 30, breaking: false, read: false },
];
const donationsData = [
  { id: 1, tag: "ТЕРМІНОВО", title: "DJI Mavic 3T — тепловізор для нічної розвідки", unit: "«ОКО» · ЗСУ 47 ОМБР", collected: 287400, goal: 420000, donors: 1247, daysLeft: 3 },
  { id: 2, tag: "АКТИВНИЙ", title: "Тактична аптечка × 50", unit: "«АПТЕЧКА ДНЯ»", collected: 89200, goal: 125000, donors: 634, daysLeft: 7 },
  { id: 3, tag: "АКТИВНИЙ", title: "FPV-дрони × 20", unit: "«ЖАЛО»", collected: 142800, goal: 320000, donors: 891, daysLeft: 12 },
];
const tasksData = [
  { id: 1, icon: "👁", label: "Прочитати 5 новин", reward: 45, progress: 3, total: 5, done: false },
  { id: 2, icon: "❤️", label: "10 реакцій", reward: 75, progress: 10, total: 10, done: true },
  { id: 3, icon: "🔗", label: "Поділитись новиною", reward: 60, progress: 0, total: 1, done: false },
  { id: 4, icon: "🎯", label: "Відповісти на квіз", reward: 100, progress: 0, total: 1, done: false },
];
function LogoSVG({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg" cx="30%" cy="80%" r="80%">
          <stop offset="0%" stopColor="#8b0000"/>
          <stop offset="60%" stopColor="#1a1a1a"/>
          <stop offset="100%" stopColor="#0a0a0a"/>
        </radialGradient>
      </defs>
      <rect width="100" height="100" rx="20" fill="url(#bg)"/>
      <path d="M18 22 L18 78 L36 78 L36 56 L64 56 L64 78 L82 78 L82 22 L64 22 L64 44 L36 44 L36 22 Z" fill="white"/>
    </svg>
  );
}
export default function App() {
  const [activeTab, setActiveTab] = useState("news");
  const [balance, setBalance] = useState(48720);
  const [news, setNews] = useState(newsData);
  const [openNews, setOpenNews] = useState(null);
  const [streak] = useState(12);
  const [toast, setToast] = useState(null);
  const [showSocials, setShowSocials] = useState(false);
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2200); };
  const handleReadNews = (item) => {
    if (!item.read) {
      setNews(prev => prev.map(n => n.id === item.id ? { ...n, read: true } : n));
      setBalance(b => b + item.reward);
      showToast("+" + item.reward + " " + coins + " зараховано!");
    }
    setOpenNews(item);
  };
  const tabs = [
    { id: "news", icon: "📰", label: "Стрічка" },
    { id: "tasks", icon: "🎯", label: "Завдання" },
    { id: "prizes", icon: "🎁", label: "Призи" },
    { id: "help", icon: "❤️", label: "Допомога" },
  ];
  const RED = "#CC0000"; const RED2 = "#FF2D2D"; const DARK = "#0e0e0e"; const CARD = "#181818";
  const s = {
    root: { minHeight:"100vh", background:"#050505", display:"flex", alignItems:"center", justifyContent:"center", padding:"20px 0", fontFamily:"Georgia,serif" },
    phone: { width:375, height:780, background:DARK, borderRadius:40, overflow:"hidden", display:"flex", flexDirection:"column", position:"relative", boxShadow:"0 40px 80px rgba(0,0,0,0.9),0 0 0 1px rgba(255,255,255,0.06),0 0 60px rgba(180,0,0,0.15)" },
    header: { background:"linear-gradient(180deg,#1a0505 0%,"+DARK+" 100%)", padding:"14px 18px 12px", display:"flex", alignItems:"center", justifyContent:"space-between", borderBottom:"1px solid rgba(200,0,0,0.2)", flexShrink:0, cursor:"pointer" },
    headerLeft: { display:"flex", alignItems:"center", gap:10 },
    appName: { color:"#fff", fontSize:16, fontWeight:900, letterSpacing:1.5 },
    appSub: { color:"#555", fontSize:10, fontFamily:"sans-serif" },
    balanceChip: { background:"rgba(200,0,0,0.12)", border:"1px solid rgba(200,0,0,0.35)", borderRadius:20, padding:"6px 14px", display:"flex", alignItems:"center", gap:6 },
    coinIcon: { fontSize:13, color:RED2 },
    balanceNum: { color:RED2, fontSize:15, fontWeight:800 },
    content: { flex:1, overflow:"hidden", position:"relative" },
    scrollArea: { height:"100%", overflowY:"auto", padding:"16px 16px 8px", scrollbarWidth:"none" },
    overlay: { position:"absolute", inset:0, background:"rgba(0,0,0,0.78)", display:"flex", alignItems:"flex-end", zIndex:200, backdropFilter:"blur(4px)" },
    modal: { background:"#161616", borderRadius:"24px 24px 0 0", padding:"24px 20px 24px", width:"100%", border:"1px solid rgba(200,0,0,0.2)", borderBottom:"none" },
    modalHeader: { textAlign:"center", marginBottom:20 },
    modalTitle: { color:"#fff", fontSize:20, fontWeight:900, letterSpacing:2, marginTop:10 },
    modalSub: { color:"#555", fontSize:12, fontFamily:"sans-serif", marginTop:4 },
    socialsList: { display:"flex", flexDirection:"column", gap:8, marginBottom:16 },
    socialRow: { display:"flex", alignItems:"center", gap:14, background:"#1f1f1f", borderRadius:14, padding:"12px 16px", textDecoration:"none", border:"1px solid rgba(255,255,255,0.05)" },
    socialLabel: { color:"#fff", fontSize:15, fontWeight:700, flex:1, fontFamily:"sans-serif" },
    socialArrow: { color:"#444", fontSize:16 },
    closeBtn: { width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:"12px 0", color:"#888", fontSize:14, cursor:"pointer", fontFamily:"sans-serif" },
    bottomNav: { display:"flex", background:"#111", borderTop:"1px solid rgba(200,0,0,0.15)", flexShrink:0 },
    tabBtn: { flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"10px 0", background:"none", border:"none", cursor:"pointer", gap:2 },
    tabBtnActive: { background:"rgba(200,0,0,0.08)" },
    tabIcon: { fontSize:20 },
    tabLabel: { fontSize:10, color:"#555", fontFamily:"sans-serif" },
    tabLabelActive: { color:RED2 },
    toast: { position:"absolute", bottom:80, left:"50%", transform:"translateX(-50%)", background:RED, color:"#fff", padding:"10px 20px", borderRadius:20, fontSize:13, fontWeight:700, whiteSpace:"nowrap", fontFamily:"sans-serif", zIndex:100, boxShadow:"0 4px 20px rgba(200,0,0,0.5)" },
    pageTitle: { color:"#fff", fontSize:26, fontWeight:900, marginBottom:4 },
    sectionTitle: { color:"#fff", fontSize:14, fontWeight:800, marginBottom:10 },
  };
  return (
    <div style={s.root}>
      <div style={s.phone}>
        <div style={s.header} onClick={() => setShowSocials(true)}>
          <div style={s.headerLeft}>
            <div style={{ borderRadius:14, overflow:"hidden", flexShrink:0 }}><LogoSVG size={40}/></div>
            <div>
              <div style={s.appName}>НЕВІДОМИЙ</div>
              <div style={s.appSub}>487k читачів · натисни для посилань</div>
            </div>
          </div>
          <div style={s.balanceChip}>
            <span style={s.coinIcon}>{coins}</span>
            <span style={s.balanceNum}>{balance.toLocaleString("uk-UA")}</span>
          </div>
        </div>
        <div style={s.content}>
          {activeTab === "news" && <NewsTab news={news} onRead={handleReadNews} openNews={openNews} setOpenNews={setOpenNews} s={s} RED2={RED2} CARD={CARD} />}
          {activeTab === "tasks" && <TasksTab streak={streak} balance={balance} setBalance={setBalance} showToast={showToast} s={s} RED={RED} RED2={RED2} CARD={CARD} />}
          {activeTab === "prizes" && <PrizesTab balance={balance} setBalance={setBalance} showToast={showToast} s={s} RED={RED} RED2={RED2} CARD={CARD} />}
          {activeTab === "help" && <HelpTab balance={balance} setBalance={setBalance} showToast={showToast} s={s} RED={RED} RED2={RED2} CARD={CARD} />}
        </div>
        {toast && <div style={s.toast}>{toast}</div>}
        {showSocials && (
          <div style={s.overlay} onClick={() => setShowSocials(false)}>
            <div style={s.modal} onClick={e => e.stopPropagation()}>
              <div style={s.modalHeader}>
                <LogoSVG size={56}/>
                <div style={s.modalTitle}>НЕВІДОМИЙ</div>
                <div style={s.modalSub}>Ми скрізь — обирай зручний канал</div>
              </div>
              <div style={s.socialsList}>
                {SOCIALS.map(sc => (
                  <a key={sc.id} href={sc.url} target="_blank" rel="noreferrer" style={s.socialRow}>
                    <div style={{ width:38, height:38, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", background:sc.color+"22", border:"1px solid "+sc.color+"44" }}>
                      <span style={{ fontSize:18 }}>{sc.emoji}</span>
                    </div>
                    <span style={s.socialLabel}>{sc.label}</span>
                    <span style={s.socialArrow}>→</span>
                  </a>
                ))}
              </div>
              <button style={s.closeBtn} onClick={() => setShowSocials(false)}>Закрити</button>
            </div>
          </div>
        )}
        <div style={s.bottomNav}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id); setOpenNews(null); }} style={{ ...s.tabBtn, ...(activeTab===tab.id ? s.tabBtnActive : {}) }}>
              <span style={s.tabIcon}>{tab.icon}</span>
              <span style={{ ...s.tabLabel, ...(activeTab===tab.id ? s.tabLabelActive : {}) }}>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function NewsTab({ news, onRead, openNews, setOpenNews, s, RED2, CARD }) {
  if (openNews) return (
    <div style={{ padding:20, height:"100%", overflowY:"auto" }}>
      <button onClick={() => setOpenNews(null)} style={{ background:"none", border:"none", color:RED2, fontSize:15, cursor:"pointer", padding:"0 0 16px", fontFamily:"sans-serif" }}>← Назад</button>
      <div style={{ color:openNews.categoryColor, fontSize:13, fontWeight:700, marginBottom:8 }}>{openNews.category}</div>
      <div style={{ color:"#fff", fontSize:22, fontWeight:900, marginBottom:8, lineHeight:1.3 }}>{openNews.title}</div>
      <div style={{ color:"#666", fontSize:12, marginBottom:20, fontFamily:"sans-serif" }}>{openNews.time}</div>
      <div style={{ color:"#ccc", fontSize:15, lineHeight:1.7, fontFamily:"sans-serif" }}>{openNews.subtitle}. Детальніше про цю подію читайте у нашому каналі НЕВІДОМИЙ. Ми публікуємо лише перевірену інформацію з офіційних джерел та власної мережі кореспондентів по всій країні.</div>
      {openNews.read && <div style={{ marginTop:20, background:"rgba(78,205,196,0.08)", border:"1px solid rgba(78,205,196,0.25)", color:"#4ECDC4", padding:"10px 14px", borderRadius:12, fontSize:13, fontFamily:"sans-serif" }}>✓ Прочитано · +{openNews.reward} ◎ зараховано</div>}
    </div>
  );
  const breaking = news.filter(n => n.breaking);
  const regular = news.filter(n => !n.breaking);
  return (
    <div style={s.scrollArea}>
      {breaking.map(item => (
        <div key={item.id} onClick={() => onRead(item)} style={{ background:"linear-gradient(135deg,#1f0505,"+CARD+")", border:"1px solid rgba(255,45,45,0.35)", borderRadius:16, padding:16, marginBottom:12, cursor:"pointer" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <span style={{ color:RED2, fontSize:11, fontWeight:800, fontFamily:"sans-serif" }}>● BREAKING</span>
            <span style={{ color:"#666", fontSize:11, flex:1, fontFamily:"sans-serif" }}>{item.time}</span>
            <span style={{ background:"rgba(200,0,0,0.15)", color:RED2, padding:"3px 8px", borderRadius:10, fontSize:12, fontWeight:700, fontFamily:"sans-serif" }}>+{item.reward} ◎</span>
          </div>
          <div style={{ color:"#fff", fontSize:18, fontWeight:800, marginBottom:6, lineHeight:1.3 }}>{item.title}</div>
          <div style={{ color:"#999", fontSize:13, fontFamily:"sans-serif" }}>{item.subtitle}</div>
          {item.read && <div style={{ color:"#4ECDC4", fontSize:11, marginTop:8, fontFamily:"sans-serif" }}>✓ Прочитано</div>}
        </div>
      ))}
      <div style={{ background:CARD, borderRadius:14, padding:14, marginBottom:12, border:"1px solid rgba(255,255,255,0.04)" }}>
        <div style={s.sectionTitle}>🔥 ТОП ЗАРАЗ</div>
        {["Санкції ЄС проти РФ — повний розбір","Знищено російський С-400","НБУ підвищив прогноз ВВП"].map((t,i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
            <span style={{ color:RED2, fontSize:16, fontWeight:900, minWidth:28 }}>#{i+1}</span>
            <span style={{ color:"#ccc", fontSize:13, fontFamily:"sans-serif" }}>{t}</span>
          </div>
        ))}
      </div>
      {regular.map(item => (
        <div key={item.id} onClick={() => onRead(item)} style={{ background:CARD, borderRadius:14, padding:14, marginBottom:10, display:"flex", alignItems:"flex-start", gap:12, cursor:"pointer", border:"1px solid rgba(255,255,255,0.04)", opacity: item.read ? 0.5 : 1 }}>
          <div style={{ width:4, minHeight:50, borderRadius:4, flexShrink:0, marginTop:2, background:item.categoryColor }}/>
          <div style={{ flex:1 }}>
            <div style={{ color:item.categoryColor, fontSize:11, fontWeight:700, marginBottom:4 }}>{item.category} · {item.time}</div>
            <div style={{ color:"#fff", fontSize:15, fontWeight:700, marginBottom:4, lineHeight:1.3 }}>{item.title}</div>
            <div style={{ color:"#888", fontSize:12, fontFamily:"sans-serif" }}>{item.subtitle}</div>
          </div>
          <div style={{ color:RED2, fontSize:12, fontWeight:800, textAlign:"right", flexShrink:0, fontFamily:"sans-serif" }}>+{item.reward}<br/>◎</div>
        </div>
      ))}
    </div>
  );
}

function TasksTab({ streak, balance, setBalance, showToast, s, RED, RED2, CARD }) {
  const [tasks, setTasks] = useState(tasksData);
  const earned = tasks.filter(t=>t.done).reduce((a,t)=>a+t.reward,0);
  const possible = tasks.reduce((a,t)=>a+t.reward,0);
  const claim = (id) => {
    const task = tasks.find(t=>t.id===id);
    if (!task||task.done||task.progress<task.total) return;
    setTasks(prev=>prev.map(t=>t.id===id?{...t,done:true}:t));
    setBalance(b=>b+task.reward);
    showToast("+"+task.reward+" ◎ отримано!");
  };
  return (
    <div style={s.scrollArea}>
      <div style={s.pageTitle}>Завдання</div>
      <div style={{ background:CARD, borderRadius:16, padding:16, marginBottom:12, display:"flex", alignItems:"center", justifyContent:"space-between", border:"1px solid rgba(255,255,255,0.04)" }}>
        <div>
          <div style={{ color:RED2, fontSize:24, fontWeight:900 }}>+{earned} ◎</div>
          <div style={{ color:"#666", fontSize:12, fontFamily:"sans-serif" }}>з можливих +{possible}</div>
        </div>
        <div style={{ textAlign:"center" }}>
          <div style={{ fontSize:22 }}>🔥</div>
          <div style={{ color:"#FF6B35", fontSize:18, fontWeight:900 }}>{streak} днів</div>
          <div style={{ color:"#666", fontSize:11, fontFamily:"sans-serif" }}>серія</div>
        </div>
      </div>
      <div style={{ display:"flex", gap:5, marginBottom:16, justifyContent:"center" }}>
        {["Пн","Вт","Ср","Чт","Пт","Сб","Нд"].map((d,i) => (
          <div key={d} style={{ width:38, height:44, borderRadius:10, background: i<6?"rgba(200,0,0,0.12)":"#1e1e1e", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", color: i<6?RED2:"#444", fontSize:13, gap:2 }}>
            {i<6?"✓":"·"}<div style={{ fontSize:9, fontFamily:"sans-serif" }}>{d}</div>
          </div>
        ))}
      </div>
      <div style={s.sectionTitle}>Щоденні</div>
      {tasks.map(task => (
        <div key={task.id} style={{ background:CARD, borderRadius:14, padding:"12px 14px", marginBottom:8, display:"flex", alignItems:"center", gap:12, border:"1px solid rgba(255,255,255,0.04)", opacity:task.done?0.45:1 }}>
          <div style={{ fontSize:22, flexShrink:0 }}>{task.icon}</div>
          <div style={{ flex:1 }}>
            <div style={{ color:"#fff", fontSize:14, fontWeight:600, marginBottom:6, fontFamily:"sans-serif" }}>{task.label}</div>
            {task.progress < task.total && (
              <div style={{ height:4, background:"#2a2a2a", borderRadius:4, marginBottom:4, overflow:"hidden" }}>
                <div style={{ height:"100%", background:RED, borderRadius:4, width:((task.progress/task.total)*100)+"%" }}/>
              </div>
            )}
            <div style={{ color:"#666", fontSize:11, fontFamily:"sans-serif" }}>{task.progress}/{task.total}</div>
          </div>
          <button onClick={() => claim(task.id)} style={{ background: task.done?"rgba(78,205,196,0.08)": task.progress>=task.total?RED:"rgba(200,0,0,0.1)", color: task.done?"#4ECDC4":task.progress>=task.total?"#fff":RED2, border: task.done?"1px solid rgba(78,205,196,0.2)":task.progress>=task.total?"none":"1px solid rgba(200,0,0,0.2)", borderRadius:10, padding:"6px 10px", fontSize:13, fontWeight:800, cursor:"pointer", flexShrink:0, fontFamily:"sans-serif" }}>
            {task.done?"✓":"+"+task.reward+" ◎"}
          </button>
        </div>
      ))}
    </div>
  );
}

function PrizesTab({ balance, setBalance, showToast, s, RED, RED2, CARD }) {
  const prizes = [
    { id:1, emoji:"🚗", name:"Tesla Model Y", tag:"ГРАН-ПРІ", cost:900, days:28, tickets:7, total:142803 },
    { id:2, emoji:"💻", name:"MacBook Air", tag:"ТОП", cost:500, days:14, tickets:2, total:8420 },
    { id:3, emoji:"🎧", name:"AirPods Pro", tag:"", cost:200, days:7, tickets:5, total:3210 },
  ];
  const buy = (prize) => {
    if (balance<prize.cost){showToast("Недостатньо монет");return;}
    setBalance(b=>b-prize.cost);
    showToast("Квиток на "+prize.name+" придбано!");
  };
  return (
    <div style={s.scrollArea}>
      <div style={s.pageTitle}>Призи</div>
      <div style={{ color:"#666", fontSize:13, marginBottom:16, fontFamily:"sans-serif" }}>Купи квиток за ◎ — виграй справжнє</div>
      {prizes.map(prize => (
        <div key={prize.id} style={{ background:CARD, borderRadius:16, padding:16, marginBottom:12, border:"1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
            {prize.tag && <span style={{ background:"rgba(200,0,0,0.12)", color:RED2, padding:"3px 10px", borderRadius:10, fontSize:11, fontWeight:800, fontFamily:"sans-serif" }}>{prize.tag}</span>}
            <span style={{ color:"#666", fontSize:12, fontFamily:"sans-serif", marginLeft:"auto" }}>{prize.days} днів</span>
          </div>
          <div style={{ fontSize:34, marginBottom:6 }}>{prize.emoji}</div>
          <div style={{ color:"#fff", fontSize:20, fontWeight:900, marginBottom:10 }}>{prize.name}</div>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12, fontFamily:"sans-serif", color:"#aaa", fontSize:13 }}>
            <span>Твої квитки: <b>{prize.tickets}</b></span>
            <span>Шанс: <b style={{ color:RED2 }}>{((prize.tickets/prize.total)*100).toFixed(4)}%</b></span>
          </div>
          <button onClick={() => buy(prize)} style={{ width:"100%", background:"linear-gradient(90deg,"+RED+","+RED2+")", border:"none", borderRadius:12, padding:"12px 0", color:"#fff", fontSize:14, fontWeight:800, cursor:"pointer", fontFamily:"sans-serif" }}>
            🎫 Купити квиток · {prize.cost} ◎
          </button>
        </div>
      ))}
    </div>
  );
}

function HelpTab({ balance, setBalance, showToast, s, RED, RED2, CARD }) {
  const [amount, setAmount] = useState(500);
  const [selected, setSelected] = useState(0);
  const donate = () => {
    const need = amount*100;
    if (balance<need){showToast("Недостатньо монет");return;}
    setBalance(b=>b-need);
    showToast(amount+" ₴ задоновано! Дякуємо!");
  };
  return (
    <div style={s.scrollArea}>
      <div style={s.pageTitle}>Допомога</div>
      <div style={{ color:"#666", fontSize:13, marginBottom:16, fontFamily:"sans-serif" }}>100 ◎ = 1 ₴ на збір</div>
      <div style={{ background:"linear-gradient(135deg,"+RED+" 0%,#7a0000 100%)", borderRadius:16, padding:16, marginBottom:16 }}>
        <div style={{ color:"rgba(255,255,255,0.5)", fontSize:11, fontWeight:800, marginBottom:10, fontFamily:"sans-serif" }}>СПІЛЬНО ЗАКУПИЛИ</div>
        <div style={{ display:"flex", gap:16, marginBottom:8, color:"#fff", fontFamily:"sans-serif" }}>
          <div style={{ display:"flex", flexDirection:"column", gap:2 }}><b style={{ fontSize:22 }}>47</b><span style={{ fontSize:11 }}>FPV-дронів</span></div>
          <div style={{ display:"flex", flexDirection:"column", gap:2 }}><b style={{ fontSize:22 }}>312</b><span style={{ fontSize:11 }}>аптечок ІФАК</span></div>
          <div style={{ display:"flex", flexDirection:"column", gap:2 }}><b style={{ fontSize:22 }}>23</b><span style={{ fontSize:11 }}>тепловізори</span></div>
        </div>
        <div style={{ color:"rgba(255,255,255,0.45)", fontSize:11, fontFamily:"sans-serif" }}>1 247 564 ₴ · 14 218 донорів · з 8 жовтня</div>
      </div>
      {donationsData.map((d,i) => {
        const pct = Math.round((d.collected/d.goal)*100);
        return (
          <div key={d.id} onClick={() => setSelected(i)} style={{ background: selected===i?"#1a0e0e":CARD, borderRadius:14, padding:14, marginBottom:10, border: selected===i?"2px solid rgba(200,0,0,0.4)":"2px solid transparent", cursor:"pointer" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              {d.tag==="ТЕРМІНОВО" && <span style={{ color:"#FF6B35", fontSize:11, fontWeight:800, fontFamily:"sans-serif" }}>🔥 ТЕРМІНОВО</span>}
              <span style={{ color:"#666", fontSize:11, fontFamily:"sans-serif", marginLeft:"auto" }}>{d.daysLeft} дні</span>
            </div>
            <div style={{ color:"#666", fontSize:11, marginBottom:4, fontFamily:"sans-serif" }}>{d.unit}</div>
            <div style={{ color:"#fff", fontSize:14, fontWeight:700, marginBottom:10, lineHeight:1.3 }}>{d.title}</div>
            <div style={{ height:6, background:"#2a2a2a", borderRadius:4, marginBottom:6, overflow:"hidden" }}>
              <div style={{ height:"100%", background:"linear-gradient(90deg,"+RED+","+RED2+")", borderRadius:4, width:pct+"%" }}/>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"#666", fontFamily:"sans-serif" }}>
              <span>{d.collected.toLocaleString("uk-UA")} / {d.goal.toLocaleString("uk-UA")} ₴</span>
              <span style={{ color:RED2, fontWeight:700 }}>{pct}%</span>
            </div>
          </div>
        );
      })}
      <div style={{ background:CARD, borderRadius:16, padding:16, marginTop:4, border:"1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ color:"#fff", fontSize:14, fontWeight:700, marginBottom:10, fontFamily:"sans-serif" }}>Сума внеску (₴)</div>
        <div style={{ display:"flex", gap:8, marginBottom:10 }}>
          {[100,500,1000,5000].map(a => (
            <button key={a} onClick={() => setAmount(a)} style={{ flex:1, padding:"10px 0", background: amount===a?"rgba(200,0,0,0.12)":"#222", border: amount===a?"1px solid #CC0000":"1px solid #2a2a2a", borderRadius:10, color: amount===a?RED2:"#aaa", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"sans-serif" }}>{a} ₴</button>
          ))}
        </div>
        <div style={{ color:"#666", fontSize:12, marginBottom:12, textAlign:"center", fontFamily:"sans-serif" }}>Потрібно: {(amount*100).toLocaleString("uk-UA")} ◎</div>
        <button onClick={donate} style={{ width:"100%", background:"linear-gradient(90deg,#8b0000,"+RED2+")", border:"none", borderRadius:12, padding:"14px 0", color:"#fff", fontSize:15, fontWeight:800, cursor:"pointer", fontFamily:"sans-serif" }}>❤️ Долучитись · {amount} ₴</button>
      </div>
    </div>
  );
}
