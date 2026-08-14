import { motion } from "framer-motion";
import { Layers, BrainCircuit, BookOpenText, Scale, Sparkles, Trophy } from "lucide-react";
import { categories, rules } from "../data/rules";
import { CategoryIcon } from "./IconMap";

const MODES = [
  {
    id: "flashcards",
    title: "ท่องจำ",
    subtitle: "Flashcards",
    desc: "พลิกการ์ดทีละข้อ จำเนื้อหาแบบเจาะลึก พร้อมทำเครื่องหมายข้อที่จำได้แล้ว",
    icon: Layers,
    gradient: "linear-gradient(135deg,#6366f1,#a855f7)",
  },
  {
    id: "quiz",
    title: "ท่องเป็น",
    subtitle: "แบบทดสอบ",
    desc: "ทดสอบความจำจริงด้วยคำถามแบบเลือกตอบ วัดคะแนนและสถิติที่ทำได้ดีที่สุด",
    icon: BrainCircuit,
    gradient: "linear-gradient(135deg,#f97316,#ec4899)",
  },
  {
    id: "browse",
    title: "อ่านทั้งหมด",
    subtitle: "รายการเต็ม",
    desc: `ดูข้อบังคับทั้ง ${rules.length} ข้อ แยกตามหมวดหมู่ ก่อนเริ่มท่องจำหรือทำแบบทดสอบ`,
    icon: BookOpenText,
    gradient: "linear-gradient(135deg,#10b981,#22d3ee)",
  },
];

export default function Home({ onNavigate, known, bestScore }) {
  const total = rules.length;
  const knownCount = known.length;
  const pct = Math.round((knownCount / total) * 100);

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 60 }}>
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center", marginBottom: 34 }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 22,
            background: "linear-gradient(135deg,#8b5cf6,#ec4899)",
            boxShadow: "0 16px 40px -10px rgba(139,92,246,0.6)",
            marginBottom: 16,
            animation: "floatY 4s ease-in-out infinite",
          }}
        >
          <Scale size={36} color="#fff" />
        </div>
        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 42px)",
            fontWeight: 800,
            background: "linear-gradient(135deg,#fff,#c4b5fd 60%,#f0abfc)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            letterSpacing: "-0.02em",
          }}
        >
          ท่องมรรยาททนายความ
        </h1>
        <p style={{ color: "var(--ink-1)", marginTop: 10, fontSize: 15 }}>
          ข้อบังคับสภาทนายความว่าด้วยมรรยาททนายความ พ.ศ. 2529 · ข้อ 5–21
        </p>
      </motion.div>

      {/* Progress overview */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass"
        style={{
          borderRadius: 24,
          padding: "22px 24px",
          marginBottom: 28,
          display: "flex",
          alignItems: "center",
          gap: 22,
          flexWrap: "wrap",
        }}
      >
        <RingProgress pct={pct} />
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <Sparkles size={18} color="#facc15" />
            <span style={{ fontWeight: 600, fontSize: 15 }}>
              จำได้แล้ว {knownCount}/{total} ข้อ
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--ink-1)", fontSize: 14 }}>
            <Trophy size={16} color="#38bdf8" />
            คะแนนสูงสุดจากแบบทดสอบ: {bestScore}/{total}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {categories.map((c) => {
            const catRules = rules.filter((r) => r.category === c.id);
            const catKnown = catRules.filter((r) => known.includes(r.num)).length;
            return (
              <div
                key={c.id}
                title={c.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 10px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid var(--line)",
                  fontSize: 12.5,
                }}
              >
                <CategoryIcon name={c.icon} size={14} color={c.glow} />
                <span style={{ color: "var(--ink-1)" }}>
                  {catKnown}/{catRules.length}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Mode cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 18,
        }}
      >
        {MODES.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.button
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 + i * 0.08 }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate(m.id)}
              className="glass"
              style={{
                textAlign: "left",
                borderRadius: 24,
                padding: 24,
                border: "1px solid var(--line)",
                position: "relative",
                overflow: "hidden",
                color: "inherit",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 0.16,
                  background: m.gradient,
                }}
              />
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: m.gradient,
                    boxShadow: "0 10px 24px -8px rgba(0,0,0,0.5)",
                    marginBottom: 16,
                  }}
                >
                  <Icon size={26} color="#fff" />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700 }}>{m.title}</h3>
                <p style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 2, fontWeight: 500 }}>
                  {m.subtitle}
                </p>
                <p style={{ fontSize: 13.5, color: "var(--ink-1)", marginTop: 10, lineHeight: 1.6 }}>
                  {m.desc}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function RingProgress({ pct }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div style={{ position: "relative", width: 84, height: 84, flexShrink: 0 }}>
      <svg width="84" height="84" viewBox="0 0 84 84">
        <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
        <circle
          cx="42"
          cy="42"
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform="rotate(-90 42 42)"
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 17,
        }}
      >
        {pct}%
      </div>
    </div>
  );
}
