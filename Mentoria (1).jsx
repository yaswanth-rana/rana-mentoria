import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, LayoutDashboard, Bot, Briefcase, Users, FileText,
  BookOpen, Wrench, Search, Send, ChevronDown, Plus, Star,
  Clock, TrendingUp, Zap, Brain, FileQuestion, PenTool,
  BarChart2, Award, MessageSquare, Filter, Download, Upload,
  CheckCircle, Circle, Flame, Target, Globe, Code, Palette,
  Database, Server, Layers, ArrowRight, Play, X, Menu,
  Sparkles, GraduationCap, BookMarked, FolderOpen, SlidersHorizontal
} from "lucide-react";

// ─── Google Fonts ───────────────────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: hsl(222, 47%, 11%);
      --bg-card: hsl(222, 40%, 14%);
      --bg-card2: hsl(222, 35%, 17%);
      --bg-card3: hsl(222, 30%, 20%);
      --brand: hsl(220, 90%, 56%);
      --brand-dim: hsl(220, 70%, 45%);
      --brand-glow: hsl(220, 90%, 56%);
      --text: hsl(220, 20%, 96%);
      --text-muted: hsl(220, 15%, 60%);
      --text-dim: hsl(220, 12%, 42%);
      --border: hsl(222, 30%, 22%);
      --border-bright: hsl(220, 50%, 35%);
      --success: hsl(145, 70%, 50%);
      --warning: hsl(40, 90%, 55%);
      --danger: hsl(0, 80%, 60%);
      --purple: hsl(270, 80%, 65%);
      --teal: hsl(175, 70%, 50%);
      --pink: hsl(330, 80%, 65%);
    }

    html, body, #root { height: 100%; }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Inter', sans-serif;
      font-size: 15px;
      line-height: 1.6;
      overflow-x: hidden;
    }

    h1, h2, h3, h4, h5, h6 {
      font-family: 'Space Grotesk', sans-serif;
      line-height: 1.25;
    }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border-bright); border-radius: 99px; }

    input, textarea, select {
      font-family: 'Inter', sans-serif;
      font-size: 14px;
      color: var(--text);
      background: var(--bg-card2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 14px;
      outline: none;
      transition: border-color 0.2s;
      width: 100%;
    }
    input:focus, textarea:focus, select:focus {
      border-color: var(--brand);
    }
    select option { background: hsl(222, 40%, 14%); }
  `}</style>
);

// ─── Page Transition ──────────────────────────────────────────────────────────
const pageVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2, ease: "easeIn" } }
};

const PageWrapper = ({ children }) => (
  <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" style={{ minHeight: "calc(100vh - 72px)" }}>
    {children}
  </motion.div>
);

// ─── Navbar ───────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "ai-mentor", label: "AI Mentor", icon: Bot },
  { id: "career", label: "Career Insight", icon: Briefcase },
  { id: "squads", label: "Study Squads", icon: Users },
  { id: "notes", label: "My Notes", icon: FileText },
  { id: "papers", label: "Papers Hub", icon: BookOpen },
  { id: "tools", label: "Study Tools", icon: Wrench },
];

const Navbar = ({ activePage, setActivePage }) => (
  <nav style={{
    position: "sticky", top: 0, zIndex: 1000,
    background: "rgba(14, 20, 38, 0.85)",
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid var(--border)",
    height: 64,
    display: "flex", alignItems: "center",
    padding: "0 24px",
    gap: 4,
    overflowX: "auto",
    whiteSpace: "nowrap",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 28, flexShrink: 0 }}>
      <div style={{
        width: 32, height: 32, borderRadius: 8,
        background: "linear-gradient(135deg, var(--brand), var(--purple))",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <Sparkles size={16} color="#fff" />
      </div>
      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: -0.5 }}>
        Mentoria
      </span>
    </div>

    {NAV_ITEMS.map(item => {
      const Icon = item.icon;
      const isActive = activePage === item.id;
      return (
        <button key={item.id} onClick={() => setActivePage(item.id)}
          style={{
            position: "relative", display: "flex", alignItems: "center", gap: 7,
            padding: "8px 14px", borderRadius: 8, border: "none", cursor: "pointer",
            background: isActive ? "rgba(66, 133, 244, 0.12)" : "transparent",
            color: isActive ? "var(--brand)" : "var(--text-muted)",
            fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: 13.5,
            transition: "all 0.18s ease", flexShrink: 0,
          }}
          onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = "var(--text)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}}
          onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent"; }}}
        >
          <Icon size={15} />
          {item.label}
          {isActive && (
            <motion.div layoutId="nav-underline"
              style={{
                position: "absolute", bottom: -2, left: "50%", transform: "translateX(-50%)",
                height: 2, width: "60%", borderRadius: 99,
                background: "var(--brand)",
                boxShadow: "0 0 8px var(--brand-glow)"
              }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </button>
      );
    })}
  </nav>
);

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer style={{
    borderTop: "1px solid var(--border)",
    padding: "18px 32px",
    textAlign: "center",
    color: "var(--text-dim)",
    fontSize: 12.5,
    fontFamily: "'Inter', sans-serif",
  }}>
    This is a prototype built to demonstrate the Mentoria concept.
  </footer>
);

// ─── Shared UI Components ─────────────────────────────────────────────────────
const Card = ({ children, style = {}, glow = null, onClick }) => (
  <div onClick={onClick}
    style={{
      background: "var(--bg-card)",
      border: "1px solid var(--border)",
      borderRadius: 16,
      padding: "20px 22px",
      transition: "all 0.25s ease",
      cursor: onClick ? "pointer" : "default",
      ...style,
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = glow ? glow : "var(--border-bright)";
      if (glow) e.currentTarget.style.boxShadow = `0 0 24px -6px ${glow}55`;
      e.currentTarget.style.transform = "translateY(-2px)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = "var(--border)";
      e.currentTarget.style.boxShadow = "none";
      e.currentTarget.style.transform = "translateY(0)";
    }}
  >
    {children}
  </div>
);

const Badge = ({ children, color = "var(--brand)", bg = "rgba(66,133,244,0.12)" }) => (
  <span style={{
    display: "inline-flex", alignItems: "center",
    padding: "3px 10px", borderRadius: 99,
    fontSize: 12, fontWeight: 500,
    background: bg, color,
  }}>
    {children}
  </span>
);

const ProgressBar = ({ value, color = "var(--brand)", height = 6 }) => (
  <div style={{ background: "var(--bg-card3)", borderRadius: 99, height, overflow: "hidden" }}>
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${value}%` }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ height: "100%", borderRadius: 99, background: color }}
    />
  </div>
);

const SectionTitle = ({ children, subtitle }) => (
  <div style={{ marginBottom: 24 }}>
    <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--text)", letterSpacing: -0.5 }}>{children}</h2>
    {subtitle && <p style={{ color: "var(--text-muted)", fontSize: 14, marginTop: 4 }}>{subtitle}</p>}
  </div>
);

// ─── HOME PAGE ─────────────────────────────────────────────────────────────────
const HomePage = ({ setActivePage }) => {
  const stats = [
    { value: "50K+", label: "Active Students" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "200+", label: "Study Squads" },
    { value: "10K+", label: "Study Papers" },
  ];
  const features = [
    { icon: Brain, title: "Adaptive AI Mentor", desc: "An AI that learns your unique style, pace, and preferences, personalizing every session.", color: "var(--brand)" },
    { icon: Target, title: "Career Insight Engine", desc: "Explore career paths aligned to your skills with real salary benchmarks and skill roadmaps.", color: "var(--purple)" },
    { icon: Users, title: "Study Squads", desc: "Collaborative groups where students connect, share notes, and tackle challenges together.", color: "var(--teal)" },
    { icon: BookMarked, title: "Papers Hub", desc: "Instant access to mock papers, past year exams, and curated academic resources.", color: "var(--pink)" },
    { icon: Zap, title: "AI Study Tools", desc: "Flashcards, quizzes, and summaries generated instantly from your own uploaded notes.", color: "var(--warning)" },
    { icon: FolderOpen, title: "Smart Notes Library", desc: "Organize, search, and annotate all your academic documents in one intelligent space.", color: "var(--success)" },
  ];

  return (
    <PageWrapper>
      {/* Hero */}
      <div style={{
        position: "relative", overflow: "hidden",
        background: "linear-gradient(160deg, hsl(222,47%,13%) 0%, hsl(225,60%,10%) 60%, hsl(240,50%,9%) 100%)",
        padding: "80px 32px 100px",
        textAlign: "center",
      }}>
        {/* Neural net bg placeholder */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.12,
          backgroundImage: `radial-gradient(circle at 20% 50%, hsl(220,90%,56%) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, hsl(270,80%,65%) 0%, transparent 40%),
            radial-gradient(circle at 60% 80%, hsl(175,70%,50%) 0%, transparent 40%)`,
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", inset: 0, opacity: 0.035,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <Badge color="var(--brand)" bg="rgba(66,133,244,0.15)">
            <Sparkles size={12} style={{ marginRight: 5 }} />
            AI-Powered Learning Platform
          </Badge>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 68px)", fontWeight: 800, marginTop: 20, letterSpacing: -2, lineHeight: 1.1 }}>
            Your Personal AI Mentor<br />
            <span style={{ background: "linear-gradient(90deg, var(--brand), var(--purple))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Learns Like You Do
            </span>
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 18, maxWidth: 560, margin: "20px auto 36px", lineHeight: 1.7 }}>
            Mentoria adapts to your unique learning style, pace, and goals — delivering a truly personalized academic experience powered by cutting-edge AI.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setActivePage("dashboard")}
              style={{
                padding: "13px 30px", borderRadius: 12, border: "none", cursor: "pointer",
                background: "var(--brand)", color: "#fff", fontFamily: "'Space Grotesk',sans-serif",
                fontWeight: 600, fontSize: 15, transition: "all 0.2s",
                boxShadow: "0 0 24px rgba(66,133,244,0.4)"
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <Play size={14} style={{ marginRight: 8, verticalAlign: -2 }} />
              Get Started Free
            </button>
            <button onClick={() => setActivePage("ai-mentor")}
              style={{
                padding: "13px 30px", borderRadius: 12, cursor: "pointer",
                background: "rgba(255,255,255,0.05)", color: "var(--text)",
                border: "1px solid var(--border-bright)", fontFamily: "'Space Grotesk',sans-serif",
                fontWeight: 600, fontSize: 15, transition: "all 0.2s"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.09)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
            >
              Try AI Mentor
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
          style={{ display: "flex", justifyContent: "center", gap: 48, marginTop: 64, flexWrap: "wrap" }}
        >
          {stats.map(s => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 30, fontWeight: 800, fontFamily: "'Space Grotesk',sans-serif", color: "var(--text)" }}>{s.value}</div>
              <div style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Features */}
      <div style={{ padding: "64px 32px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>Everything You Need to Excel</h2>
          <p style={{ color: "var(--text-muted)", marginTop: 10, fontSize: 15 }}>A complete academic ecosystem built for the modern student</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Card glow={f.color} style={{ height: "100%" }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, marginBottom: 16,
                    background: `${f.color}18`, display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    <Icon size={20} color={f.color} />
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.65 }}>{f.desc}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: "32px 32px 80px", textAlign: "center" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(66,133,244,0.12), rgba(147,51,234,0.1))",
          border: "1px solid rgba(66,133,244,0.25)", borderRadius: 24,
          padding: "56px 32px", maxWidth: 700, margin: "0 auto"
        }}>
          <GraduationCap size={40} color="var(--brand)" style={{ marginBottom: 16 }} />
          <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 12 }}>
            Start Your Learning Journey Today
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: 28 }}>
            Join 50,000+ students already using Mentoria to ace their academics.
          </p>
          <button onClick={() => setActivePage("dashboard")}
            style={{
              padding: "14px 36px", borderRadius: 12, border: "none", cursor: "pointer",
              background: "var(--brand)", color: "#fff", fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 700, fontSize: 15, boxShadow: "0 0 28px rgba(66,133,244,0.45)",
              transition: "transform 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            Open Dashboard <ArrowRight size={15} style={{ marginLeft: 6, verticalAlign: -2 }} />
          </button>
        </div>
      </div>
    </PageWrapper>
  );
};

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
const DashboardPage = ({ setActivePage }) => {
  const stats = [
    { label: "Study Streak", value: "14 days", icon: Flame, color: "var(--warning)", bg: "rgba(251,191,36,0.1)" },
    { label: "Topics Mastered", value: "47", icon: CheckCircle, color: "var(--success)", bg: "rgba(52,211,153,0.1)" },
    { label: "AI Sessions", value: "32", icon: Bot, color: "var(--brand)", bg: "rgba(66,133,244,0.1)" },
    { label: "Rank in Squad", value: "#3", icon: Award, color: "var(--purple)", bg: "rgba(167,139,250,0.1)" },
  ];
  const recentActivity = [
    { text: "Completed Chapter 7 quiz — Organic Chemistry", time: "2h ago", icon: CheckCircle, color: "var(--success)" },
    { text: "AI Mentor session: Differential Equations", time: "5h ago", icon: Bot, color: "var(--brand)" },
    { text: "Downloaded 'JEE 2023 Paper 1'", time: "Yesterday", icon: Download, color: "var(--teal)" },
    { text: "Joined Study Squad: Physics Wizards", time: "2 days ago", icon: Users, color: "var(--purple)" },
    { text: "Uploaded Notes: Thermodynamics Chapter 3", time: "3 days ago", icon: Upload, color: "var(--warning)" },
  ];
  const tasks = [
    { title: "Revise Kinematics", subject: "Physics", due: "Today", priority: "high", done: false },
    { title: "Practice integration problems", subject: "Math", due: "Tomorrow", priority: "medium", done: false },
    { title: "Read Essay Techniques", subject: "English", due: "Thu", priority: "low", done: true },
    { title: "Mock Paper: Chemistry 2022", subject: "Chemistry", due: "Fri", priority: "high", done: false },
    { title: "Watch lecture: Organic Reactions", subject: "Chemistry", due: "Sat", priority: "medium", done: true },
  ];
  const subjects = [
    { name: "Physics", progress: 72, color: "var(--brand)" },
    { name: "Chemistry", progress: 58, color: "var(--purple)" },
    { name: "Mathematics", progress: 85, color: "var(--teal)" },
    { name: "English", progress: 61, color: "var(--pink)" },
  ];
  const priorityColor = { high: "var(--danger)", medium: "var(--warning)", low: "var(--success)" };

  return (
    <PageWrapper>
      <div style={{ padding: "32px 32px", maxWidth: 1300, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32, flexWrap: "wrap", gap: 12 }}>
          <div>
            <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 4 }}>
              <Clock size={13} style={{ marginRight: 5, verticalAlign: -1 }} />
              Monday, 2 June 2025
            </p>
            <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>
              Good morning, <span style={{ color: "var(--brand)" }}>Alex! 👋</span>
            </h1>
            <p style={{ color: "var(--text-muted)", marginTop: 4, fontSize: 14 }}>You're on a 14-day streak. Keep it going!</p>
          </div>
          <button onClick={() => setActivePage("ai-mentor")}
            style={{
              padding: "11px 22px", borderRadius: 10, border: "none", cursor: "pointer",
              background: "var(--brand)", color: "#fff", display: "flex", alignItems: "center", gap: 8,
              fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 14,
              boxShadow: "0 0 16px rgba(66,133,244,0.35)", transition: "transform 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <Bot size={15} /> Start AI Session
          </button>
        </div>

        {/* Stats Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
          {stats.map(s => {
            const Icon = s.icon;
            return (
              <Card key={s.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={22} color={s.color} />
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "'Space Grotesk',sans-serif" }}>{s.value}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 1 }}>{s.label}</div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Main Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 340px", gap: 20 }}>
          {/* Recent Activity */}
          <Card style={{ gridColumn: "1", padding: "22px 20px" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18, display: "flex", alignItems: "center", gap: 8 }}>
              <TrendingUp size={16} color="var(--brand)" /> Recent Activity
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {recentActivity.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: `${a.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                      <Icon size={14} color={a.color} />
                    </div>
                    <div>
                      <p style={{ fontSize: 13.5, color: "var(--text)", lineHeight: 1.4 }}>{a.text}</p>
                      <p style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 2 }}>{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Subject Progress */}
          <Card style={{ gridColumn: "2" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18, display: "flex", alignItems: "center", gap: 8 }}>
              <BarChart2 size={16} color="var(--purple)" /> Subject Progress
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {subjects.map(s => (
                <div key={s.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{s.name}</span>
                    <span style={{ fontSize: 13, color: s.color, fontWeight: 600 }}>{s.progress}%</span>
                  </div>
                  <ProgressBar value={s.progress} color={s.color} height={7} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, padding: "14px", background: "var(--bg-card2)", borderRadius: 10 }}>
              <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 6 }}>Overall Mastery</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <ProgressBar value={69} color="linear-gradient(90deg, var(--brand), var(--purple))" height={9} />
                <span style={{ marginLeft: 12, fontWeight: 700, fontSize: 14, flexShrink: 0 }}>69%</span>
              </div>
            </div>
          </Card>

          {/* Upcoming Tasks */}
          <Card style={{ gridColumn: "3" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
              <Target size={16} color="var(--teal)" /> Upcoming Tasks
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {tasks.map((t, i) => (
                <div key={i} style={{
                  display: "flex", gap: 10, alignItems: "flex-start",
                  opacity: t.done ? 0.5 : 1
                }}>
                  {t.done
                    ? <CheckCircle size={16} color="var(--success)" style={{ marginTop: 2, flexShrink: 0 }} />
                    : <Circle size={16} color="var(--text-dim)" style={{ marginTop: 2, flexShrink: 0 }} />
                  }
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13.5, fontWeight: 500, textDecoration: t.done ? "line-through" : "none", color: t.done ? "var(--text-muted)" : "var(--text)" }}>{t.title}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
                      <span style={{ fontSize: 11.5, color: "var(--text-dim)" }}>{t.subject}</span>
                      <span style={{ fontSize: 11.5, color: priorityColor[t.priority] || "var(--text-muted)" }}>
                        Due {t.due}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button style={{
              width: "100%", marginTop: 16, padding: "9px", borderRadius: 8,
              border: "1px dashed var(--border-bright)", background: "transparent", cursor: "pointer",
              color: "var(--text-muted)", fontSize: 13, fontFamily: "'Inter',sans-serif",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              transition: "all 0.18s"
            }}
              onMouseEnter={e => { e.currentTarget.style.color = "var(--brand)"; e.currentTarget.style.borderColor = "var(--brand)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "var(--border-bright)"; }}
            >
              <Plus size={13} /> Add Task
            </button>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
};

// ─── AI MENTOR PAGE ───────────────────────────────────────────────────────────
const AIMentorPage = () => {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hello Alex! I'm your personalised AI Mentor. I've been fine-tuned based on your learning style — you prefer visual explanations with step-by-step breakdowns. What would you like to explore today?" },
    { role: "user", text: "Can you explain Newton's second law of motion?" },
    { role: "ai", text: "Great question! Newton's Second Law states: **F = ma** — Force equals mass times acceleration.\n\nLet me break this down step by step for you:\n\n**Step 1 — The Concept:** When you apply a net force (F) on an object with mass (m), the object will accelerate (a) in the direction of that force.\n\n**Step 2 — The Relationship:** A larger force on the same mass = greater acceleration. The same force on a larger mass = less acceleration.\n\n**Step 3 — Real Example:** Push a shopping trolley (m = 20kg) with 40N of force → Acceleration = 40/20 = 2 m/s².\n\nWould you like me to give you a practice problem to test your understanding?" },
    { role: "user", text: "Yes, please give me a practice problem!" },
    { role: "ai", text: "Perfect! Here's your challenge:\n\n🧪 **Problem:** A car of mass 1,500 kg accelerates from rest to 30 m/s in 10 seconds. What is the net force acting on the car?\n\n*Hint: First find the acceleration using a = (v - u) / t, then use F = ma.*\n\nTake your time — when you're ready, type your answer and I'll give you detailed feedback!" },
  ]);
  const [input, setInput] = useState("");
  const [style, setStyle] = useState("Step-by-step");
  const [tuningAnswers, setTuningAnswers] = useState({ q1: null, q2: null, q3: null });
  const messagesEndRef = useRef(null);

  const tunedPercent = Object.values(tuningAnswers).filter(Boolean).length * 33;

  const tuningQuestions = [
    {
      id: "q1", question: "How do you best absorb new information?",
      options: ["Visual diagrams & charts", "Reading text carefully", "Listening & discussion", "Hands-on practice"]
    },
    {
      id: "q2", question: "Preferred session length?",
      options: ["15–20 min sprints", "30–45 min focused", "60+ min deep dives", "Flexible / no preference"]
    },
    {
      id: "q3", question: "When stuck, you prefer:",
      options: ["Hints, then solve myself", "Full worked solution", "Analogies & examples", "Break it down step-by-step"]
    },
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(m => [...m, { role: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages(m => [...m, {
        role: "ai",
        text: "Great thinking! I can see you're working through this systematically. Let me guide you through the next step based on your learning preferences. Remember: F = ma is your foundation for this entire topic. Keep going — you're doing brilliantly!"
      }]);
    }, 1200);
  };

  return (
    <PageWrapper>
      <div style={{ display: "flex", height: "calc(100vh - 64px)", overflow: "hidden" }}>
        {/* Sidebar */}
        <div style={{
          width: 310, flexShrink: 0, borderRight: "1px solid var(--border)",
          padding: "24px 20px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 20
        }}>
          {/* Critical banner */}
          <div style={{
            background: "linear-gradient(135deg, rgba(66,133,244,0.15), rgba(147,51,234,0.12))",
            border: "1px solid rgba(66,133,244,0.3)", borderRadius: 12, padding: "14px 16px"
          }}>
            <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
              <SlidersHorizontal size={15} color="var(--brand)" style={{ flexShrink: 0, marginTop: 2 }} />
              <p style={{ fontSize: 10.5, fontWeight: 700, color: "var(--brand)", letterSpacing: 0.5, textTransform: "uppercase" }}>
                How It Works
              </p>
            </div>
            <p style={{ fontSize: 12.5, color: "var(--text-muted)", lineHeight: 1.65, fontWeight: 500 }}>
              BY ANSWERING SOME QUESTIONS AND INTERACTING WITH THIS AI BOT, IT ADOPTS YOUR LEARNING PACE AND STYLE AND FINE TUNES ACCORDINGLY AND MENTORS ACCORDINGLY
            </p>
          </div>

          {/* Teaching Style */}
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, fontSize: 11 }}>
              Teaching Style
            </p>
            <select value={style} onChange={e => setStyle(e.target.value)}
              style={{ width: "100%", padding: "10px 14px", background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--text)" }}>
              <option>Step-by-step</option>
              <option>Simple</option>
              <option>Visual</option>
            </select>
          </div>

          {/* Tune Your Mentor */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, marginBottom: 6, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>
              ⚙ Tune Your Mentor
            </p>
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Personalisation</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: tunedPercent === 99 ? "var(--success)" : "var(--brand)" }}>{tunedPercent}%</span>
              </div>
              <ProgressBar value={tunedPercent} color={tunedPercent > 60 ? "var(--success)" : "var(--brand)"} height={5} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {tuningQuestions.map(tq => (
                <div key={tq.id}>
                  <p style={{ fontSize: 12.5, fontWeight: 500, marginBottom: 8, color: "var(--text)" }}>{tq.question}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    {tq.options.map(opt => (
                      <button key={opt}
                        onClick={() => setTuningAnswers(a => ({ ...a, [tq.id]: opt }))}
                        style={{
                          padding: "7px 11px", borderRadius: 8, cursor: "pointer", textAlign: "left",
                          border: `1px solid ${tuningAnswers[tq.id] === opt ? "var(--brand)" : "var(--border)"}`,
                          background: tuningAnswers[tq.id] === opt ? "rgba(66,133,244,0.12)" : "var(--bg-card2)",
                          color: tuningAnswers[tq.id] === opt ? "var(--brand)" : "var(--text-muted)",
                          fontSize: 12.5, fontFamily: "'Inter',sans-serif", transition: "all 0.15s"
                        }}
                      >
                        {tuningAnswers[tq.id] === opt && <CheckCircle size={11} style={{ marginRight: 5, verticalAlign: -1 }} />}
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Topic */}
          <div style={{ padding: "14px", background: "var(--bg-card2)", borderRadius: 10, border: "1px solid var(--border)" }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Current Topic</p>
            <p style={{ fontSize: 13.5, fontWeight: 600 }}>Newton's Laws of Motion</p>
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>Physics · Chapter 3</p>
            <ProgressBar value={65} color="var(--warning)" height={4} />
            <p style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 5 }}>65% mastered</p>
          </div>
        </div>

        {/* Chat Area */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Chat header */}
          <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, var(--brand), var(--purple))", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bot size={20} color="#fff" />
            </div>
            <div>
              <p style={{ fontWeight: 700, fontSize: 15, fontFamily: "'Space Grotesk',sans-serif" }}>Aria — Your AI Mentor</p>
              <p style={{ fontSize: 12, color: "var(--success)", display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--success)", display: "inline-block" }} />
                Active · Teaching Style: {style}
              </p>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: 18 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", gap: 10 }}>
                {m.role === "ai" && (
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, var(--brand), var(--purple))", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                    <Bot size={15} color="#fff" />
                  </div>
                )}
                <div style={{
                  maxWidth: "72%", padding: "12px 16px", borderRadius: m.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
                  background: m.role === "user" ? "var(--brand)" : "var(--bg-card2)",
                  color: "var(--text)", fontSize: 14, lineHeight: 1.7,
                  border: m.role === "ai" ? "1px solid var(--border)" : "none",
                  whiteSpace: "pre-wrap"
                }}>
                  {m.text.replace(/\*\*(.*?)\*\*/g, '$1')}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={{ padding: "16px 24px", borderTop: "1px solid var(--border)", display: "flex", gap: 12 }}>
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Ask your AI Mentor anything..."
              style={{ flex: 1, padding: "12px 16px", background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--text)", fontSize: 14 }}
            />
            <button onClick={handleSend}
              style={{
                padding: "12px 20px", borderRadius: 12, border: "none", cursor: "pointer",
                background: "var(--brand)", color: "#fff", display: "flex", alignItems: "center", gap: 7,
                fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 14,
                transition: "transform 0.15s"
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <Send size={15} /> Send
            </button>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

// ─── CAREER INSIGHT ────────────────────────────────────────────────────────────
const CareerPage = () => {
  const [activeTab, setActiveTab] = useState("explore");
  const [selected, setSelected] = useState(null);
  const [filterCat, setFilterCat] = useState("All");
  const [searchQ, setSearchQ] = useState("");

  const allCareers = [
    // ── AI-suggested (top matches) ──
    {
      title: "Computational Physicist", icon: Globe, color: "var(--brand)",
      salary: "₹7L – ₹32L", demand: "High", match: 94, category: "Science & Research",
      aiReason: "Your Physics 72% + Math 85% scores make this a top-tier fit.",
      hidden: false,
      skills: ["Numerical Methods", "Python / MATLAB", "Quantum Mechanics", "HPC Clusters", "Scientific Writing"],
      desc: "Apply physics principles through computational modelling. Work at the intersection of theory and simulation — at research labs, ISRO, IITs, or global firms.",
      perks: ["Research-driven work", "Academic travel & conferences", "Collaborative lab culture"],
      challenges: ["Long PhD requirement", "Narrow job market outside academia"],
      companies: ["ISRO", "BARC", "IISc", "TIFR", "IBM Research"],
    },
    {
      title: "Software Engineer", icon: Code, color: "var(--teal)",
      salary: "₹8L – ₹40L", demand: "Very High", match: 91, category: "Technology",
      aiReason: "Strong analytical scores align well with problem-solving in engineering.",
      hidden: false,
      skills: ["Data Structures & Algorithms", "System Design", "Python / Java / Go", "Cloud Platforms", "Git & CI/CD"],
      desc: "Build scalable software products used by millions. One of the highest-demand roles globally with massive salary growth.",
      perks: ["Remote-friendly", "High salary ceiling", "Constant learning"],
      challenges: ["Competitive hiring", "Fast-changing tech stack"],
      companies: ["Google", "Microsoft", "Flipkart", "Zepto", "Razorpay"],
    },
    {
      title: "Biomedical Engineer", icon: Zap, color: "var(--success)",
      salary: "₹5L – ₹22L", demand: "Growing", match: 88, category: "Science & Research",
      aiReason: "Chemistry + Biology interest with strong Math makes this an ideal niche.",
      hidden: false,
      skills: ["Biology & Physiology", "Signal Processing", "Medical Imaging", "CAD Design", "Regulatory Affairs"],
      desc: "Design devices and systems at the crossroads of medicine and engineering — MRI machines, prosthetics, diagnostic tools.",
      perks: ["Meaningful work with healthcare impact", "Growing field in India"],
      challenges: ["Requires specialisation", "Regulatory complexity"],
      companies: ["GE Healthcare", "Philips", "Siemens Healthineers", "Stryker India", "Manipal Hospitals"],
    },

    // ── Technology ──
    {
      title: "Data Scientist", icon: Database, color: "var(--purple)",
      salary: "₹6L – ₹28L", demand: "High", match: 78, category: "Technology",
      aiReason: "Math 85% is a strong base for statistical modelling.",
      hidden: false,
      skills: ["Python", "Machine Learning", "Statistics", "SQL", "TensorFlow"],
      desc: "Mine large datasets to extract patterns and build predictive models that drive real business decisions.",
      perks: ["High salary", "Diverse industries", "Creative problem solving"],
      challenges: ["Needs strong math + coding", "Data cleaning is unglamorous"],
      companies: ["Amazon", "Swiggy", "Ola", "PhonePe", "Meesho"],
    },
    {
      title: "Cybersecurity Analyst", icon: Server, color: "var(--danger)",
      salary: "₹6L – ₹30L", demand: "Very High", match: 69, category: "Technology",
      aiReason: null, hidden: false,
      skills: ["Ethical Hacking", "Network Security", "Python Scripting", "SIEM Tools", "Threat Intelligence"],
      desc: "Defend organisations from digital attacks. Every company, hospital, and government agency urgently needs these skills.",
      perks: ["Never boring", "Constant skill-building", "High demand globally"],
      challenges: ["Need for continuous upskilling", "On-call stress"],
      companies: ["Wipro CyberSec", "TCS", "Quick Heal", "Cert-In", "IBM Security"],
    },
    {
      title: "DevOps Engineer", icon: Layers, color: "var(--warning)",
      salary: "₹7L – ₹32L", demand: "Very High", match: 63, category: "Technology",
      aiReason: null, hidden: false,
      skills: ["Linux", "Docker & Kubernetes", "CI/CD Pipelines", "Terraform", "Monitoring (Grafana)"],
      desc: "Bridge the gap between software development and operations. Keep production systems fast, reliable, and scalable.",
      perks: ["Critical infrastructure role", "Remote-friendly", "Strong community"],
      challenges: ["On-call responsibilities", "Wide skill breadth required"],
      companies: ["Atlassian", "HashiCorp India", "Razorpay", "Freshworks", "Ola"],
    },

    // ── Hidden Gems ──
    {
      title: "Acoustical Engineer", icon: Globe, color: "var(--pink)",
      salary: "₹4L – ₹18L", demand: "Niche but Stable", match: 71, category: "Hidden Gems",
      aiReason: "Physics wave optics & mechanics translate directly here.",
      hidden: true,
      skills: ["Physics of Sound", "Signal Processing", "CAD / FEM Modelling", "MATLAB", "Architectural Acoustics"],
      desc: "Design concert halls, noise-cancelling headphones, and sonar systems. A tiny but fascinating field where physics meets real-world engineering.",
      perks: ["Unique niche with few competitors", "Work on film studios, submarines, auditoriums"],
      challenges: ["Few dedicated courses in India", "May need to study abroad"],
      companies: ["Bose", "Dolby India", "L&T Construction", "DRDO", "Acoustical Society India"],
    },
    {
      title: "Science Communicator", icon: MessageSquare, color: "var(--teal)",
      salary: "₹3L – ₹18L", demand: "Emerging", match: 62, category: "Hidden Gems",
      aiReason: null, hidden: true,
      skills: ["Writing & Storytelling", "Science Knowledge", "Video Production", "Social Media", "Public Speaking"],
      desc: "Make science accessible to the public through writing, YouTube, podcasts, or journalism. Rare but growing rapidly with online media.",
      perks: ["Creative freedom", "Build a public audience", "High personal brand value"],
      challenges: ["Inconsistent income early on", "Competitive digital space"],
      companies:["NDTV Science", "The Wire Science", "YouTube / Patreon", "CSIR", "Vigyan Prasar"],
    },
    {
      title: "Geodetic Surveyor", icon: Globe, color: "var(--success)",
      salary: "₹4L – ₹16L", demand: "Stable", match: 58, category: "Hidden Gems",
      aiReason: null, hidden: true,
      skills: ["GIS & Remote Sensing", "GPS & GNSS Systems", "Mathematics", "AutoCAD", "Field Surveying"],
      desc: "Map the earth's surface with precision for infrastructure, satellites, and disaster management. Quietly essential to every construction project.",
      perks: ["Fieldwork in diverse locations", "Government stability", "Evergreen demand"],
      challenges: ["Physically demanding", "Less glamour than tech roles"],
      companies: ["NRSC/ISRO", "Survey of India", "L&T GeoStructure", "ESRI India", "AECOM"],
    },
    {
      title: "Clinical Data Manager", icon: FileText, color: "var(--brand)",
      salary: "₹4L – ₹20L", demand: "Growing", match: 74, category: "Hidden Gems",
      aiReason: "Chemistry background is a natural bridge to pharma data work.",
      hidden: true,
      skills: ["Clinical Trial Protocols", "SAS / R for Statistics", "Medical Terminology", "Data Validation", "Regulatory Compliance"],
      desc: "Manage and validate data from pharmaceutical clinical trials. The unsung backbone of every new drug brought to market.",
      perks: ["Work in pharma without being a doctor", "Remote-friendly", "Growing biotech sector in India"],
      challenges: ["Requires pharma domain knowledge", "Detail-intensive work"],
      companies: ["Sun Pharma", "Dr Reddy's", "Cognizant Life Sciences", "IQVIA", "Parexel India"],
    },
    {
      title: "Metrologist", icon: Target, color: "var(--warning)",
      salary: "₹4L – ₹15L", demand: "Stable", match: 66, category: "Hidden Gems",
      aiReason: null, hidden: true,
      skills: ["Precision Measurement", "Statistics", "Physics", "Calibration Standards", "Quality Systems (ISO)"],
      desc: "Ensure measurement accuracy in everything from space missions to medicine. Someone has to verify that instruments tell the truth — that's you.",
      perks: ["Unique expertise, low competition", "Government + private openings"],
      challenges: ["Highly specialised", "Low public profile"],
      companies: ["NPL India", "CSIR-IMMT", "Honeywell", "National Instruments", "BEL"],
    },
    {
      title: "Computational Biologist", icon: Brain, color: "var(--purple)",
      salary: "₹6L – ₹26L", demand: "Emerging Fast", match: 80, category: "Hidden Gems",
      aiReason: "Biology interest + strong Math is the exact recipe for this field.",
      hidden: true,
      skills: ["Python / R", "Genomics & Bioinformatics", "Statistics", "Machine Learning", "Molecular Biology"],
      desc: "Use algorithms and models to understand biological systems — from cancer mutations to protein folding. Where AI meets medicine.",
      perks: ["On the frontier of science", "Remote research roles available", "Global demand"],
      challenges: ["Interdisciplinary knowledge required", "Mostly PhD-oriented"],
      companies: ["GenOmic Valley", "IISc Bioinformatics", "Strand Life Sciences", "Tata Memorial", "Illumina India"],
    },

    // ── Design & Creative ──
    {
      title: "UI/UX Designer", icon: Palette, color: "var(--pink)",
      salary: "₹4L – ₹22L", demand: "High", match: 55, category: "Design & Creative",
      aiReason: null, hidden: false,
      skills: ["Figma", "User Research", "Prototyping", "Visual Design", "Design Systems"],
      desc: "Shape how people feel when they use digital products. Combines psychology, art, and technology.",
      perks: ["Creative day-to-day", "Portfolio-driven hiring", "Freelance potential"],
      challenges: ["Subjective feedback culture", "Needs both art and empathy"],
      companies: ["Canva", "Adobe", "Razorpay", "PhonePe", "Meesho"],
    },
  ];

  const categories = ["All", "Science & Research", "Technology", "Hidden Gems", "Design & Creative"];
  const filtered = allCareers.filter(c =>
    (filterCat === "All" || c.category === filterCat) &&
    (c.title.toLowerCase().includes(searchQ.toLowerCase()) || c.category.toLowerCase().includes(searchQ.toLowerCase()))
  );
  const aiSuggested = allCareers.filter(c => c.match >= 80).sort((a, b) => b.match - a.match);
  const activeCareer = selected ? allCareers.find(c => c.title === selected) : null;

  const professionals = [
    { name: "Dr. Meera Krishnan", role: "Computational Physicist", org: "TIFR Mumbai", exp: "12 years", avatar: "MK", color: "var(--brand)", open: true, perks: "Conferences, flexible hours, international collaborations", realTalk: "The first 5 years are mostly data cleaning and debugging simulations — the glamour comes later." },
    { name: "Arjun Bose", role: "Senior DevOps Engineer", org: "Razorpay", exp: "7 years", avatar: "AB", color: "var(--teal)", open: true, perks: "ESOPs, fully remote, constant upskilling budget", realTalk: "You'll be paged at 2am when production goes down. Build resilience and good monitoring." },
    { name: "Nithya Subramaniam", role: "Clinical Data Manager", org: "IQVIA India", exp: "9 years", avatar: "NS", color: "var(--success)", open: false, perks: "Stable, pharma perks, WFH hybrid", realTalk: "Nobody tells you about this role in school. I stumbled into it from a Chemistry degree — best accident ever." },
    { name: "Rishi Malhotra", role: "Acoustical Engineer", org: "Dolby India", exp: "6 years", avatar: "RM", color: "var(--pink)", open: true, perks: "Travel, unique projects, niche prestige", realTalk: "I designed sound for a Bollywood studio last month and a submarine testing lab the month before. No two days are alike." },
    { name: "Priya Venkat", role: "Science Communicator", org: "YouTube / Freelance", exp: "4 years", avatar: "PV", color: "var(--warning)", open: true, perks: "Flexible, creative freedom, global audience", realTalk: "It took 2 years to get my first 10k subscribers. Consistency matters more than talent in this game." },
    { name: "Kabir Sinha", role: "Computational Biologist", org: "Strand Life Sciences", exp: "5 years", avatar: "KS", color: "var(--purple)", open: false, perks: "Cutting-edge research, good pay, meaningful work", realTalk: "Python + biology sounds niche but it opens doors at pharma giants, hospitals, and AI startups simultaneously." },
  ];

  const demandColor = { "Very High": "var(--success)", "High": "var(--brand)", "Growing": "var(--teal)", "Emerging": "var(--teal)", "Emerging Fast": "var(--success)", "Stable": "var(--text-muted)", "Niche but Stable": "var(--warning)" };

  return (
    <PageWrapper>
      <div style={{ padding: "32px 32px", maxWidth: 1300, margin: "0 auto" }}>

        {/* Header + Profile Strip */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, marginBottom: 4 }}>Career Insight</h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>AI-matched to your profile · Connect with real professionals · Discover hidden roles</p>
        </div>

        {/* AI Profile Analysis Card */}
        <div style={{
          background: "linear-gradient(130deg, rgba(66,133,244,0.12) 0%, rgba(147,51,234,0.09) 100%)",
          border: "1px solid rgba(66,133,244,0.28)", borderRadius: 16, padding: "20px 24px",
          marginBottom: 28, display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center"
        }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 50, height: 50, borderRadius: "50%", background: "linear-gradient(135deg, var(--brand), var(--purple))", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 20, color: "#fff" }}>A</div>
            <div>
              <p style={{ fontWeight: 700, fontSize: 15 }}>Alex Johnson</p>
              <p style={{ color: "var(--text-muted)", fontSize: 12.5 }}>Class 12 · Science Stream · JEE Aspirant</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {[["Physics", 72, "var(--brand)"], ["Math", 85, "var(--success)"], ["Chemistry", 58, "var(--warning)"]].map(([s, v, c]) => (
              <div key={s} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, padding: "8px 14px", minWidth: 100 }}>
                <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{s}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <ProgressBar value={v} color={c} height={5} />
                  <span style={{ fontSize: 13, fontWeight: 700, color: c, flexShrink: 0 }}>{v}%</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginLeft: "auto", display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ background: "rgba(66,133,244,0.12)", border: "1px solid rgba(66,133,244,0.3)", borderRadius: 10, padding: "8px 16px", textAlign: "center" }}>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>Interests (declared)</p>
              <div style={{ display: "flex", gap: 6 }}>
                {["Physics", "Tech", "Space"].map(t => <Badge key={t} color="var(--brand)" bg="rgba(66,133,244,0.15)">{t}</Badge>)}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 24, background: "var(--bg-card)", padding: 5, borderRadius: 12, border: "1px solid var(--border)", width: "fit-content" }}>
          {[["explore", "Explore Roles", Briefcase], ["connect", "Meet Professionals", Users]].map(([id, label, Icon]) => (
            <button key={id} onClick={() => setActiveTab(id)}
              style={{
                padding: "9px 20px", borderRadius: 8, border: "none", cursor: "pointer",
                background: activeTab === id ? "var(--brand)" : "transparent",
                color: activeTab === id ? "#fff" : "var(--text-muted)",
                fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 13.5,
                display: "flex", alignItems: "center", gap: 7, transition: "all 0.18s"
              }}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "explore" ? (
            <motion.div key="explore" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>

              {/* AI Top Matches */}
              <div style={{ marginBottom: 32 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, var(--brand), var(--purple))", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Sparkles size={14} color="#fff" />
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 700 }}>AI-Suggested for You</h3>
                  <Badge color="var(--brand)" bg="rgba(66,133,244,0.12)">Based on your marks & interests</Badge>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: 14 }}>
                  {aiSuggested.map(c => {
                    const CIcon = c.icon;
                    return (
                      <div key={c.title} onClick={() => setSelected(selected === c.title ? null : c.title)}
                        style={{
                          background: selected === c.title ? `${c.color}12` : "var(--bg-card)",
                          border: `1px solid ${selected === c.title ? c.color : "var(--border)"}`,
                          borderRadius: 14, padding: "16px 18px", cursor: "pointer",
                          transition: "all 0.22s ease", position: "relative"
                        }}
                        onMouseEnter={e => { if (selected !== c.title) { e.currentTarget.style.borderColor = c.color; e.currentTarget.style.transform = "translateY(-2px)"; }}}
                        onMouseLeave={e => { if (selected !== c.title) { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}}
                      >
                        {c.aiReason && (
                          <div style={{ position: "absolute", top: -1, right: 14, background: "linear-gradient(90deg, var(--brand), var(--purple))", borderRadius: "0 0 8px 8px", padding: "3px 10px", fontSize: 10.5, fontWeight: 700, color: "#fff" }}>
                            AI Pick
                          </div>
                        )}
                        <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
                          <div style={{ width: 40, height: 40, borderRadius: 10, background: `${c.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <CIcon size={19} color={c.color} />
                          </div>
                          <div>
                            <p style={{ fontWeight: 700, fontSize: 14.5 }}>{c.title}</p>
                            <Badge color={demandColor[c.demand]} bg={`${demandColor[c.demand]}15`} style={{ fontSize: 10.5, marginTop: 3 }}>{c.demand}</Badge>
                          </div>
                          <div style={{ marginLeft: "auto", textAlign: "right" }}>
                            <p style={{ fontSize: 18, fontWeight: 800, color: c.color }}>{c.match}%</p>
                            <p style={{ fontSize: 10, color: "var(--text-dim)" }}>match</p>
                          </div>
                        </div>
                        <p style={{ fontSize: 12.5, color: "var(--text-muted)", lineHeight: 1.55, marginBottom: 10 }}>{c.desc}</p>
                        {c.aiReason && (
                          <div style={{ background: "rgba(66,133,244,0.08)", borderRadius: 8, padding: "7px 10px", display: "flex", gap: 7 }}>
                            <Bot size={12} color="var(--brand)" style={{ flexShrink: 0, marginTop: 1 }} />
                            <p style={{ fontSize: 11.5, color: "var(--brand)" }}>{c.aiReason}</p>
                          </div>
                        )}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                          <p style={{ fontSize: 13, fontWeight: 700, color: c.color }}>{c.salary}</p>
                          <span style={{ fontSize: 12, color: "var(--text-dim)" }}>{c.category}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Expanded Detail Panel */}
              <AnimatePresence>
                {activeCareer && (
                  <motion.div key={activeCareer.title}
                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.35 }}
                    style={{ overflow: "hidden", marginBottom: 32 }}
                  >
                    <div style={{
                      background: `linear-gradient(135deg, ${activeCareer.color}10, var(--bg-card))`,
                      border: `1px solid ${activeCareer.color}40`, borderRadius: 16, padding: "24px"
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                        <h3 style={{ fontSize: 18, fontWeight: 800 }}>{activeCareer.title} — Deep Dive</h3>
                        <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={18} /></button>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
                        <div>
                          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Key Skills</p>
                          {activeCareer.skills.map((s, i) => (
                            <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
                              <div style={{ width: 5, height: 5, borderRadius: "50%", background: activeCareer.color }} />
                              <span style={{ fontSize: 13, flex: 1 }}>{s}</span>
                              <div style={{ width: 60 }}><ProgressBar value={90 - i * 10} color={activeCareer.color} height={4} /></div>
                            </div>
                          ))}
                        </div>
                        <div>
                          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Perks</p>
                          {activeCareer.perks.map(p => (
                            <div key={p} style={{ display: "flex", gap: 7, alignItems: "flex-start", marginBottom: 7 }}>
                              <CheckCircle size={13} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
                              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{p}</span>
                            </div>
                          ))}
                          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.5, margin: "14px 0 10px" }}>Challenges</p>
                          {activeCareer.challenges.map(ch => (
                            <div key={ch} style={{ display: "flex", gap: 7, alignItems: "flex-start", marginBottom: 7 }}>
                              <Target size={13} color="var(--warning)" style={{ flexShrink: 0, marginTop: 2 }} />
                              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{ch}</span>
                            </div>
                          ))}
                        </div>
                        <div>
                          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Top Employers</p>
                          {activeCareer.companies.map(c => (
                            <div key={c} style={{ display: "flex", alignItems: "center", gap: 9, padding: "7px 10px", background: "var(--bg-card2)", borderRadius: 8, marginBottom: 6 }}>
                              <div style={{ width: 26, height: 26, borderRadius: 6, background: `${activeCareer.color}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: activeCareer.color }}>{c[0]}</div>
                              <span style={{ fontSize: 13, fontWeight: 500 }}>{c}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* All Roles Browser */}
              <div>
                <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700, marginRight: 4 }}>All Roles</h3>
                  <div style={{ position: "relative", flex: 1, minWidth: 200, maxWidth: 320 }}>
                    <Search size={14} color="var(--text-dim)" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                    <input value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="Search roles..." style={{ paddingLeft: 34, height: 38, fontSize: 13 }} />
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {categories.map(cat => (
                      <button key={cat} onClick={() => setFilterCat(cat)}
                        style={{
                          padding: "6px 13px", borderRadius: 8, cursor: "pointer", fontSize: 12.5, fontWeight: 600,
                          border: `1px solid ${filterCat === cat ? "var(--brand)" : "var(--border)"}`,
                          background: filterCat === cat ? "rgba(66,133,244,0.14)" : "transparent",
                          color: filterCat === cat ? "var(--brand)" : "var(--text-muted)",
                          fontFamily: "'Inter',sans-serif", transition: "all 0.15s"
                        }}
                      >
                        {cat === "Hidden Gems" ? "💎 " : ""}{cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
                  {filtered.map(c => {
                    const CIcon = c.icon;
                    return (
                      <Card key={c.title} glow={c.color}
                        style={{ padding: "16px 18px", cursor: "pointer" }}
                        onClick={() => setSelected(selected === c.title ? null : c.title)}
                      >
                        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 10 }}>
                          <div style={{ width: 36, height: 36, borderRadius: 9, background: `${c.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <CIcon size={17} color={c.color} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                              <p style={{ fontWeight: 700, fontSize: 14 }}>{c.title}</p>
                              {c.hidden && <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 99, background: "rgba(251,191,36,0.15)", color: "var(--warning)", fontWeight: 700 }}>💎 Hidden</span>}
                            </div>
                            <p style={{ fontSize: 11.5, color: c.color, fontWeight: 600 }}>{c.salary}</p>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <p style={{ fontSize: 16, fontWeight: 800, color: c.match >= 80 ? "var(--success)" : c.match >= 65 ? "var(--brand)" : "var(--text-muted)" }}>{c.match}%</p>
                            <p style={{ fontSize: 10, color: "var(--text-dim)" }}>match</p>
                          </div>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <Badge color={demandColor[c.demand] || "var(--text-muted)"} bg={`${demandColor[c.demand] || "var(--text-muted)"}15`}>{c.demand}</Badge>
                          <span style={{ fontSize: 11.5, color: "var(--text-dim)" }}>{c.category}</span>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="connect" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>

              {/* Connect section intro */}
              <div style={{
                background: "linear-gradient(130deg, rgba(52,211,153,0.1), rgba(66,133,244,0.08))",
                border: "1px solid rgba(52,211,153,0.22)", borderRadius: 14,
                padding: "18px 22px", marginBottom: 28, display: "flex", gap: 16, alignItems: "flex-start"
              }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(52,211,153,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Globe size={22} color="var(--success)" />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 5 }}>Learn from People Actually Doing It</h3>
                  <p style={{ fontSize: 13.5, color: "var(--text-muted)", lineHeight: 1.65, maxWidth: 700 }}>
                    Connect with verified working professionals in your shortlisted fields. Get honest insights about real day-to-day work, salary truths, workplace perks, and what they wish they knew before choosing their path — so you can make a smarter decision.
                  </p>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: 18 }}>
                {professionals.map((p, i) => (
                  <Card key={i} glow={p.color} style={{ padding: "20px 22px" }}>
                    <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 14 }}>
                      <div style={{ width: 48, height: 48, borderRadius: "50%", background: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: "#fff", flexShrink: 0 }}>
                        {p.avatar}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                          <div>
                            <p style={{ fontWeight: 700, fontSize: 15 }}>{p.name}</p>
                            <p style={{ fontSize: 13, color: p.color, fontWeight: 600, marginTop: 1 }}>{p.role}</p>
                            <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{p.org} · {p.exp} exp</p>
                          </div>
                          <span style={{
                            fontSize: 11, padding: "4px 10px", borderRadius: 99, fontWeight: 700,
                            background: p.open ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.06)",
                            color: p.open ? "var(--success)" : "var(--text-dim)"
                          }}>
                            {p.open ? "● Open to connect" : "○ Busy"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={{ background: "var(--bg-card2)", borderRadius: 10, padding: "12px 14px", marginBottom: 12 }}>
                      <p style={{ fontSize: 11, fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>
                        💬 Real Talk
                      </p>
                      <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6, fontStyle: "italic" }}>
                        "{p.realTalk}"
                      </p>
                    </div>

                    <div style={{ marginBottom: 14 }}>
                      <p style={{ fontSize: 11, fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>
                        ✨ Perks They Love
                      </p>
                      <p style={{ fontSize: 13, color: "var(--text-muted)" }}>{p.perks}</p>
                    </div>

                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        disabled={!p.open}
                        style={{
                          flex: 1, padding: "9px", borderRadius: 9, border: "none", cursor: p.open ? "pointer" : "not-allowed",
                          background: p.open ? p.color : "var(--bg-card3)",
                          color: p.open ? "#fff" : "var(--text-dim)",
                          fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 13,
                          opacity: p.open ? 1 : 0.5, transition: "opacity 0.15s"
                        }}
                        onMouseEnter={e => { if (p.open) e.currentTarget.style.opacity = "0.85"; }}
                        onMouseLeave={e => e.currentTarget.style.opacity = p.open ? "1" : "0.5"}
                      >
                        {p.open ? "Request Chat" : "Currently Busy"}
                      </button>
                      <button style={{
                        padding: "9px 14px", borderRadius: 9, border: "1px solid var(--border)",
                        background: "transparent", cursor: "pointer", color: "var(--text-muted)",
                        fontSize: 13, fontFamily: "'Inter',sans-serif", transition: "all 0.15s"
                      }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = p.color; e.currentTarget.style.color = p.color; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-muted)"; }}
                      >
                        View Q&As
                      </button>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Stats strip */}
              <div style={{ display: "flex", gap: 16, marginTop: 28, flexWrap: "wrap" }}>
                {[["340+", "Verified Professionals"], ["28", "Industries Covered"], ["1.2K", "Student Connections Made"], ["4.8★", "Average Session Rating"]].map(([v, l]) => (
                  <div key={l} style={{ flex: 1, minWidth: 150, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "14px 18px", textAlign: "center" }}>
                    <p style={{ fontSize: 22, fontWeight: 800, color: "var(--brand)", fontFamily: "'Space Grotesk',sans-serif" }}>{v}</p>
                    <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{l}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
};

// ─── STUDY SQUADS ──────────────────────────────────────────────────────────────
const SquadsPage = () => {
  const squads = [
    { name: "Physics Wizards", members: 24, active: true, topic: "Electrostatics & Capacitors", joined: true, color: "var(--brand)", tags: ["JEE", "NEET", "Board"] },
    { name: "Math Masters", members: 31, active: true, topic: "Integration Techniques", joined: true, color: "var(--purple)", tags: ["JEE", "Advanced"] },
    { name: "Chemistry Lab 🧪", members: 18, active: false, topic: "Organic Reactions — SN1 vs SN2", joined: false, color: "var(--teal)", tags: ["NEET", "Board"] },
    { name: "English Essayists", members: 12, active: true, topic: "Persuasive Writing Techniques", joined: false, color: "var(--pink)", tags: ["Board", "IELTS"] },
    { name: "Biology Buffs", members: 22, active: false, topic: "Cell Division — Mitosis vs Meiosis", joined: false, color: "var(--success)", tags: ["NEET"] },
    { name: "Coder's Circle", members: 40, active: true, topic: "Dynamic Programming Problems", joined: false, color: "var(--warning)", tags: ["JEE", "Competitive"] },
  ];
  const members = [
    { name: "Priya Sharma", rank: "#1", streak: 28, subject: "Chemistry", color: "var(--purple)" },
    { name: "Rahul Mehta", rank: "#2", streak: 21, subject: "Physics", color: "var(--brand)" },
    { name: "Alex Johnson", rank: "#3", streak: 14, subject: "Math", color: "var(--teal)", isYou: true },
    { name: "Sneha Patel", rank: "#4", streak: 12, subject: "Biology", color: "var(--success)" },
    { name: "Arjun Nair", rank: "#5", streak: 9, subject: "Physics", color: "var(--warning)" },
  ];
  const discussions = [
    { user: "Priya S.", text: "Can someone explain the right-hand rule for magnetic fields? I keep getting confused with the direction.", time: "12m ago", replies: 4, squad: "Physics Wizards" },
    { user: "Rahul M.", text: "Just cracked a really elegant proof for the integral of sec(x). Drop a 🔥 if you want me to share!", time: "45m ago", replies: 8, squad: "Math Masters" },
    { user: "Sneha P.", text: "Here's my summary of Chapter 12 — Biomolecules. PDF uploaded to the shared drive!", time: "2h ago", replies: 11, squad: "Biology Buffs" },
  ];

  return (
    <PageWrapper>
      <div style={{ padding: "32px 32px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
          <SectionTitle subtitle="Collaborate, discuss, and grow together with your study community">
            Study Squads
          </SectionTitle>
          <button style={{ padding: "10px 20px", borderRadius: 10, border: "1px solid var(--brand)", background: "rgba(66,133,244,0.1)", color: "var(--brand)", cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 7, transition: "all 0.18s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(66,133,244,0.2)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(66,133,244,0.1)"; }}
          >
            <Plus size={14} /> Create Squad
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24 }}>
          <div>
            {/* Squad Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16, marginBottom: 28 }}>
              {squads.map(sq => (
                <Card key={sq.name} glow={sq.color}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{sq.name}</h3>
                      <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
                        <Users size={11} style={{ marginRight: 4, verticalAlign: -1 }} />
                        {sq.members} members
                      </p>
                    </div>
                    <div style={{ display: "flex", gap: 6, flexDirection: "column", alignItems: "flex-end" }}>
                      <span style={{ fontSize: 10.5, padding: "3px 8px", borderRadius: 99, background: sq.active ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.06)", color: sq.active ? "var(--success)" : "var(--text-dim)" }}>
                        {sq.active ? "● Active" : "○ Quiet"}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: "10px 12px", background: "var(--bg-card2)", borderRadius: 8, marginBottom: 12 }}>
                    <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 3 }}>Current Topic</p>
                    <p style={{ fontSize: 13, fontWeight: 500 }}>{sq.topic}</p>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                      {sq.tags.map(t => <Badge key={t} color={sq.color} bg={`${sq.color}18`} style={{ fontSize: 10 }}>{t}</Badge>)}
                    </div>
                    <button style={{
                      padding: "6px 14px", borderRadius: 7, border: sq.joined ? "1px solid var(--border)" : `1px solid ${sq.color}`,
                      background: sq.joined ? "var(--bg-card3)" : `${sq.color}20`, cursor: "pointer",
                      color: sq.joined ? "var(--text-muted)" : sq.color, fontSize: 12.5, fontWeight: 600, fontFamily: "'Space Grotesk',sans-serif"
                    }}>
                      {sq.joined ? "Joined ✓" : "Join"}
                    </button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Discussions */}
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <MessageSquare size={16} color="var(--teal)" /> Recent Discussions
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {discussions.map((d, i) => (
                  <Card key={i} style={{ padding: "16px 18px" }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <div style={{ width: 34, height: 34, borderRadius: 8, background: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, flexShrink: 0, color: "#fff" }}>
                        {d.user[0]}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 5 }}>
                          <span style={{ fontWeight: 600, fontSize: 13.5 }}>{d.user}</span>
                          <Badge color="var(--text-dim)" bg="var(--bg-card3)" style={{ fontSize: 10.5 }}>{d.squad}</Badge>
                          <span style={{ color: "var(--text-dim)", fontSize: 11.5, marginLeft: "auto" }}>{d.time}</span>
                        </div>
                        <p style={{ color: "var(--text-muted)", fontSize: 13.5, lineHeight: 1.55 }}>{d.text}</p>
                        <div style={{ marginTop: 10, display: "flex", gap: 14 }}>
                          <button style={{ background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: 12.5, display: "flex", alignItems: "center", gap: 4, fontFamily: "'Inter',sans-serif" }}>
                            <MessageSquare size={12} /> {d.replies} replies
                          </button>
                          <button style={{ background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: 12.5, fontFamily: "'Inter',sans-serif" }}>
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div>
            <Card>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 18, display: "flex", alignItems: "center", gap: 8 }}>
                <Award size={16} color="var(--warning)" /> Squad Leaderboard
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {members.map((m, i) => (
                  <div key={m.name} style={{
                    display: "flex", gap: 10, alignItems: "center", padding: "10px 12px",
                    borderRadius: 10, background: m.isYou ? "rgba(66,133,244,0.1)" : "var(--bg-card2)",
                    border: m.isYou ? "1px solid rgba(66,133,244,0.3)" : "1px solid transparent"
                  }}>
                    <span style={{ fontSize: 14, fontWeight: 800, color: i === 0 ? "#FFD700" : i === 1 ? "#C0C0C0" : "var(--text-muted)", width: 22, flexShrink: 0 }}>
                      {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : m.rank}
                    </span>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, color: "#fff", flexShrink: 0 }}>
                      {m.name[0]}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 13, fontWeight: 600 }}>{m.name}{m.isYou && <span style={{ color: "var(--brand)", fontSize: 10.5, marginLeft: 5 }}>(You)</span>}</p>
                      <p style={{ fontSize: 11, color: "var(--text-muted)" }}>{m.subject} · 🔥 {m.streak}d</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

// ─── MY NOTES ──────────────────────────────────────────────────────────────────
const NotesPage = () => {
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");
  const folders = [
    { name: "Physics Notes", files: 12, updated: "2h ago", color: "var(--brand)", size: "48 MB" },
    { name: "Chemistry Notes", files: 8, updated: "Yesterday", color: "var(--purple)", size: "32 MB" },
    { name: "Mathematics", files: 21, updated: "3 days ago", color: "var(--teal)", size: "15 MB" },
    { name: "English Essays", files: 5, updated: "1 week ago", color: "var(--pink)", size: "8 MB" },
    { name: "Reference Materials", files: 34, updated: "2 weeks ago", color: "var(--warning)", size: "120 MB" },
  ];
  const files = [
    { name: "Thermodynamics Ch3.pdf", type: "PDF", size: "4.2 MB", date: "Today", folder: "Physics Notes", starred: true },
    { name: "Integration_Techniques.pdf", type: "PDF", size: "2.8 MB", date: "Yesterday", folder: "Mathematics", starred: true },
    { name: "Organic Reactions Mind Map.png", type: "Image", size: "1.5 MB", date: "2 days ago", folder: "Chemistry Notes", starred: false },
    { name: "Newton Laws Summary.docx", type: "Doc", size: "0.8 MB", date: "3 days ago", folder: "Physics Notes", starred: false },
    { name: "JEE Mains Formula Sheet.pdf", type: "PDF", size: "3.1 MB", date: "1 week ago", folder: "Reference Materials", starred: true },
    { name: "Essay Writing Framework.docx", type: "Doc", size: "0.6 MB", date: "2 weeks ago", folder: "English Essays", starred: false },
  ];
  const typeColor = { PDF: "var(--danger)", Image: "var(--teal)", Doc: "var(--brand)" };
  const filtered = files.filter(f => f.name.toLowerCase().includes(search.toLowerCase()) || f.folder.toLowerCase().includes(search.toLowerCase()));

  return (
    <PageWrapper>
      <div style={{ padding: "32px 32px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
          <SectionTitle subtitle="All your academic documents, organised and searchable">
            My Notes & Library
          </SectionTitle>
          <button style={{ padding: "10px 20px", borderRadius: 10, border: "none", background: "var(--brand)", color: "#fff", cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 7, boxShadow: "0 0 14px rgba(66,133,244,0.3)", transition: "transform 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <Upload size={14} /> Upload Files
          </button>
        </div>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: 28 }}>
          <Search size={16} color="var(--text-dim)" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search notes, folders, or topics..."
            style={{ paddingLeft: 42, fontSize: 14, height: 44 }}
          />
        </div>

        {/* Folders */}
        {!search && (
          <div style={{ marginBottom: 32 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 14, fontSize: 11 }}>
              Folders
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
              {folders.map(f => (
                <Card key={f.name} glow={f.color} style={{ cursor: "pointer", padding: "18px" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: `${f.color}18`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                    <FolderOpen size={20} color={f.color} />
                  </div>
                  <p style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{f.name}</p>
                  <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{f.files} files · {f.size}</p>
                  <p style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 3 }}>Updated {f.updated}</p>
                </Card>
              ))}
              <button style={{ padding: "18px", borderRadius: 14, border: "1px dashed var(--border-bright)", background: "transparent", cursor: "pointer", color: "var(--text-muted)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.18s", height: "100%", minHeight: 130 }}
                onMouseEnter={e => { e.currentTarget.style.color = "var(--brand)"; e.currentTarget.style.borderColor = "var(--brand)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "var(--border-bright)"; }}
              >
                <Plus size={22} />
                <span style={{ fontSize: 13, fontWeight: 600, fontFamily: "'Space Grotesk',sans-serif" }}>New Folder</span>
              </button>
            </div>
          </div>
        )}

        {/* Files */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>
              {search ? `Search Results (${filtered.length})` : "Recent Files"}
            </h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {filtered.map((f, i) => (
              <Card key={i} style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, background: `${typeColor[f.type]}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <FileText size={18} color={typeColor[f.type]} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: 14 }}>{f.name}</p>
                  <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                    <span style={{ color: typeColor[f.type] }}>{f.type}</span> · {f.size} · {f.folder}
                  </p>
                </div>
                <span style={{ fontSize: 12, color: "var(--text-dim)", flexShrink: 0 }}>{f.date}</span>
                <Star size={15} color={f.starred ? "var(--warning)" : "var(--text-dim)"} fill={f.starred ? "var(--warning)" : "none"} style={{ cursor: "pointer", flexShrink: 0 }} />
                <button style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", color: "var(--text-dim)", transition: "color 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--brand)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--text-dim)"}
                >
                  <Download size={15} />
                </button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

// ─── PAPERS HUB ───────────────────────────────────────────────────────────────
const PapersPage = () => {
  const [tab, setTab] = useState("mock");
  const [year, setYear] = useState("2024");
  const [search, setSearch] = useState("");
  const years = ["2024", "2023", "2022", "2021", "2020", "2019", "2018"];
  const mockPapers = [
    { name: "JEE Mains Mock Paper #1", subject: "Full Syllabus", difficulty: "Hard", questions: 90, duration: "3h", downloads: 2341 },
    { name: "NEET Mock Paper — Biology Focus", subject: "Biology Heavy", difficulty: "Medium", questions: 180, duration: "3h 20m", downloads: 1892 },
    { name: "Physics Sectional Test — Mechanics", subject: "Physics", difficulty: "Hard", questions: 30, duration: "1h", downloads: 1456 },
    { name: "Chemistry — Organic Reactions Sprint", subject: "Chemistry", difficulty: "Medium", questions: 25, duration: "45m", downloads: 1234 },
    { name: "Mathematics — Calculus Marathon", subject: "Mathematics", difficulty: "Very Hard", questions: 40, duration: "2h", downloads: 987 },
    { name: "Full Length JEE Advanced Simulation", subject: "Full Syllabus", difficulty: "Very Hard", questions: 108, duration: "6h", downloads: 3102 },
  ];
  const pastPapers = {
    "2024": [
      { name: "JEE Mains January 2024 — Shift 1", subject: "Full Syllabus", questions: 90, downloads: 5621 },
      { name: "JEE Mains January 2024 — Shift 2", subject: "Full Syllabus", questions: 90, downloads: 4892 },
      { name: "NEET UG 2024", subject: "Biology + Chemistry + Physics", questions: 200, downloads: 7234 },
      { name: "JEE Advanced 2024 Paper 1", subject: "Full Syllabus", questions: 54, downloads: 6102 },
      { name: "JEE Advanced 2024 Paper 2", subject: "Full Syllabus", questions: 54, downloads: 5843 },
    ],
    "2023": [
      { name: "JEE Mains January 2023 — Shift 1", subject: "Full Syllabus", questions: 90, downloads: 8201 },
      { name: "JEE Mains April 2023 — Shift 1", subject: "Full Syllabus", questions: 90, downloads: 7432 },
      { name: "NEET UG 2023", subject: "Biology + Chemistry + Physics", questions: 200, downloads: 9812 },
      { name: "JEE Advanced 2023 Paper 1", subject: "Full Syllabus", questions: 54, downloads: 7903 },
    ],
  };
  const diffColor = { "Hard": "var(--danger)", "Very Hard": "var(--pink)", "Medium": "var(--warning)", "Easy": "var(--success)" };
  const currentPast = (pastPapers[year] || pastPapers["2023"]).filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  const filteredMock = mockPapers.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.subject.toLowerCase().includes(search.toLowerCase()));

  return (
    <PageWrapper>
      <div style={{ padding: "32px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <SectionTitle subtitle="Access mock papers, past year exams, and practice resources">
          Papers Hub
        </SectionTitle>

        {/* Search & Controls */}
        <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 240 }}>
            <Search size={15} color="var(--text-dim)" style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search papers..." style={{ paddingLeft: 38, height: 42 }} />
          </div>
          {tab === "past" && (
            <select value={year} onChange={e => setYear(e.target.value)} style={{ width: 140, height: 42 }}>
              {years.map(y => <option key={y}>{y}</option>)}
            </select>
          )}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 24, background: "var(--bg-card)", padding: 5, borderRadius: 12, border: "1px solid var(--border)", width: "fit-content" }}>
          {[["mock", "Mock Papers", FileQuestion], ["past", "Past Year Papers", BookOpen]].map(([id, label, Icon]) => (
            <button key={id} onClick={() => setTab(id)}
              style={{
                padding: "9px 20px", borderRadius: 8, border: "none", cursor: "pointer",
                background: tab === id ? "var(--brand)" : "transparent",
                color: tab === id ? "#fff" : "var(--text-muted)",
                fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 13.5,
                display: "flex", alignItems: "center", gap: 7, transition: "all 0.18s"
              }}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        {/* Papers List */}
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {tab === "mock" ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
                {filteredMock.map((p, i) => (
                  <Card key={i} style={{ padding: "18px 20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(66,133,244,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <FileQuestion size={18} color="var(--brand)" />
                      </div>
                      <Badge color={diffColor[p.difficulty] || "var(--text-muted)"} bg={`${diffColor[p.difficulty]}18`}>{p.difficulty}</Badge>
                    </div>
                    <h3 style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 6, lineHeight: 1.35 }}>{p.name}</h3>
                    <p style={{ fontSize: 12.5, color: "var(--text-muted)", marginBottom: 12 }}>{p.subject}</p>
                    <div style={{ display: "flex", gap: 14, fontSize: 12, color: "var(--text-dim)", marginBottom: 14 }}>
                      <span>📋 {p.questions} Qs</span>
                      <span>⏱ {p.duration}</span>
                      <span>⬇ {p.downloads.toLocaleString()}</span>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button style={{ flex: 1, padding: "8px", borderRadius: 8, border: "none", background: "var(--brand)", color: "#fff", cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 12.5, transition: "opacity 0.15s" }}
                        onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                      >
                        <Play size={11} style={{ marginRight: 4, verticalAlign: -1 }} /> Start Test
                      </button>
                      <button style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid var(--border)", background: "transparent", cursor: "pointer", color: "var(--text-muted)", transition: "all 0.15s" }}
                        onMouseEnter={e => { e.currentTarget.style.color = "var(--brand)"; e.currentTarget.style.borderColor = "var(--brand)"; }}
                        onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "var(--border)"; }}
                      >
                        <Download size={14} />
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                  <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Showing papers for</span>
                  <Badge color="var(--brand)" bg="rgba(66,133,244,0.12)">{year}</Badge>
                  <span style={{ fontSize: 13, color: "var(--text-muted)" }}>· {currentPast.length} papers found</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {currentPast.map((p, i) => (
                    <Card key={i} style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(167,139,250,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <BookOpen size={18} color="var(--purple)" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 700, fontSize: 14.5 }}>{p.name}</p>
                        <p style={{ fontSize: 12.5, color: "var(--text-muted)", marginTop: 3 }}>{p.subject} · {p.questions} Questions</p>
                      </div>
                      <span style={{ fontSize: 12, color: "var(--text-dim)", flexShrink: 0 }}>⬇ {p.downloads.toLocaleString()}</span>
                      <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                        <button style={{ padding: "7px 16px", borderRadius: 8, border: "none", background: "var(--brand)", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "'Space Grotesk',sans-serif" }}>View</button>
                        <button style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid var(--border)", background: "transparent", cursor: "pointer", color: "var(--text-muted)" }}>
                          <Download size={14} />
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
};

// ─── STUDY TOOLS ──────────────────────────────────────────────────────────────
const ToolsPage = () => {
  const tools = [
    {
      id: "flashcards", title: "AI Flashcards", icon: Zap, color: "var(--brand)", glow: "hsl(220,90%,56%)",
      desc: "Auto-generate smart flashcards from any topic or uploaded notes. Spaced repetition built-in for maximum retention.",
      stats: ["2,400+ cards created", "Active recall optimised", "Export to Anki"],
      badge: "Most Popular"
    },
    {
      id: "quiz", title: "Quick Quizzes", icon: Brain, color: "var(--purple)", glow: "hsl(270,80%,65%)",
      desc: "Instantly create custom quizzes on any subject. Choose difficulty, question count, and topic focus. Auto-graded with detailed feedback.",
      stats: ["Multiple choice + Short answer", "Timed mode available", "Performance analytics"],
      badge: null
    },
    {
      id: "summary", title: "Summary Generator", icon: PenTool, color: "var(--teal)", glow: "hsl(175,70%,50%)",
      desc: "Upload any PDF or paste text to get concise, well-structured summaries. Highlights key concepts, formulas, and definitions.",
      stats: ["Supports PDF & DOCX", "Bullet or paragraph format", "Highlights key terms"],
      badge: "New"
    },
    {
      id: "mindmap", title: "Mind Map Builder", icon: Layers, color: "var(--pink)", glow: "hsl(330,80%,65%)",
      desc: "Generate structured visual mind maps from any chapter or topic. Perfect for revision and understanding complex relationships.",
      stats: ["Auto-layout algorithm", "Export as PNG/PDF", "Colour-coded branches"],
      badge: null
    },
    {
      id: "timer", title: "Pomodoro Timer", icon: Clock, color: "var(--warning)", glow: "hsl(40,90%,55%)",
      desc: "Structured study sessions with the Pomodoro technique. Customisable intervals, break reminders, and session tracking.",
      stats: ["Customisable intervals", "Session log & history", "Focus mode available"],
      badge: null
    },
    {
      id: "formula", title: "Formula Finder", icon: Search, color: "var(--success)", glow: "hsl(145,70%,50%)",
      desc: "Instantly look up any formula across Physics, Chemistry, and Mathematics. Includes derivation notes and example applications.",
      stats: ["1,200+ formulas indexed", "Full derivations included", "Bookmark favourites"],
      badge: null
    },
  ];

  return (
    <PageWrapper>
      <div style={{ padding: "32px 32px", maxWidth: 1200, margin: "0 auto" }}>
        <SectionTitle subtitle="Powerful AI-driven tools to supercharge your studying">
          Study Tools
        </SectionTitle>

        <div style={{ background: "linear-gradient(135deg, rgba(66,133,244,0.08), rgba(175,70%,50%,0.06))", border: "1px solid rgba(66,133,244,0.2)", borderRadius: 14, padding: "16px 22px", marginBottom: 32, display: "flex", alignItems: "center", gap: 14 }}>
          <Sparkles size={22} color="var(--brand)" />
          <div>
            <p style={{ fontWeight: 700, fontSize: 15 }}>All tools powered by AI</p>
            <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>Each tool is tailored to your learning profile. The more you use them, the smarter they get.</p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
          {tools.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <motion.div key={tool.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                <div
                  style={{
                    background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 18,
                    padding: "24px", height: "100%", cursor: "pointer",
                    transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                    display: "flex", flexDirection: "column", gap: 0,
                    position: "relative", overflow: "hidden",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = tool.glow;
                    e.currentTarget.style.boxShadow = `0 0 32px -8px ${tool.glow}66, 0 0 0 1px ${tool.glow}22`;
                    e.currentTarget.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {/* Background glow */}
                  <div style={{ position: "absolute", top: -40, right: -40, width: 140, height: 140, borderRadius: "50%", background: `${tool.color}08`, pointerEvents: "none" }} />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div style={{
                      width: 52, height: 52, borderRadius: 14,
                      background: `${tool.color}18`, display: "flex", alignItems: "center", justifyContent: "center",
                      border: `1px solid ${tool.color}30`
                    }}>
                      <Icon size={24} color={tool.color} />
                    </div>
                    {tool.badge && (
                      <Badge color={tool.badge === "New" ? "var(--success)" : "var(--brand)"} bg={tool.badge === "New" ? "rgba(52,211,153,0.12)" : "rgba(66,133,244,0.12)"}>
                        {tool.badge === "Most Popular" ? "⭐ " : "✨ "}{tool.badge}
                      </Badge>
                    )}
                  </div>

                  <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10, letterSpacing: -0.3, color: "var(--text)" }}>{tool.title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.65, marginBottom: 16, flex: 1 }}>{tool.desc}</p>

                  <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
                    {tool.stats.map(s => (
                      <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 4, height: 4, borderRadius: "50%", background: tool.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 12.5, color: "var(--text-muted)" }}>{s}</span>
                      </div>
                    ))}
                  </div>

                  <button style={{
                    width: "100%", padding: "11px", borderRadius: 10, border: `1px solid ${tool.color}40`,
                    background: `${tool.color}14`, color: tool.color, cursor: "pointer",
                    fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 14,
                    transition: "all 0.18s", display: "flex", alignItems: "center", justifyContent: "center", gap: 8
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = `${tool.color}28`; }}
                    onMouseLeave={e => { e.currentTarget.style.background = `${tool.color}14`; }}
                  >
                    Open {tool.title} <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </PageWrapper>
  );
};

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activePage, setActivePage] = useState("home");

  const pages = {
    home: <HomePage setActivePage={setActivePage} />,
    dashboard: <DashboardPage setActivePage={setActivePage} />,
    "ai-mentor": <AIMentorPage />,
    career: <CareerPage />,
    squads: <SquadsPage />,
    notes: <NotesPage />,
    papers: <PapersPage />,
    tools: <ToolsPage />,
  };

  return (
    <>
      <FontLoader />
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar activePage={activePage} setActivePage={setActivePage} />
        <main style={{ flex: 1 }}>
          <AnimatePresence mode="wait">
            <div key={activePage}>
              {pages[activePage]}
            </div>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </>
  );
}
