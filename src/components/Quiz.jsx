import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Trophy, RotateCcw, Home as HomeIcon, Flame, Sparkles } from "lucide-react";
import { categories, rules, getCategory } from "../data/rules";
import { CategoryIcon } from "./IconMap";
import TopBar from "./TopBar";

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistractors(pool, exclude, n) {
  const candidates = shuffleArr(pool.filter((r) => r.num !== exclude.num));
  return candidates.slice(0, n);
}

function buildQuestions(deck, count) {
  const items = shuffleArr(deck).slice(0, count);
  return items.map((rule) => {
    const isTextQuestion = Math.random() < 0.65;
    const distractors = pickDistractors(rules, rule, 3);
    if (isTextQuestion) {
      const options = shuffleArr([rule, ...distractors]).map((r) => ({
        key: r.num,
        label: r.text,
      }));
      return {
        id: `${rule.num}-text`,
        type: "text",
        rule,
        prompt: `ข้อ ${rule.num} — "${rule.keyword}" มีเนื้อหาว่าอย่างไร?`,
        options,
        answer: rule.num,
      };
    }
    const options = shuffleArr([rule, ...distractors]).map((r) => ({
      key: r.num,
      label: `ข้อ ${r.num} — ${r.keyword}`,
    }));
    return {
      id: `${rule.num}-num`,
      type: "number",
      rule,
      prompt: rule.text,
      options,
      answer: rule.num,
    };
  });
}

export default function Quiz({ onBack, bestScore, recordQuiz }) {
  const [phase, setPhase] = useState("setup");
  const [activeCat, setActiveCat] = useState("all");
  const [count, setCount] = useState(10);
  const [questions, setQuestions] = useState([]);
  const [qi, setQi] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [wrongList, setWrongList] = useState([]);

  const filteredRules = useMemo(
    () => rules.filter((r) => (activeCat === "all" ? true : r.category === activeCat)),
    [activeCat]
  );
  const maxCount = filteredRules.length;

  const start = () => {
    const qs = buildQuestions(filteredRules, Math.min(count, maxCount));
    setQuestions(qs);
    setQi(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setWrongList([]);
    setPhase("playing");
  };

  const question = questions[qi];

  const choose = (opt) => {
    if (selected) return;
    setSelected(opt.key);
    const correct = opt.key === question.answer;
    if (correct) {
      setScore((s) => s + 1);
      setStreak((s) => {
        const ns = s + 1;
        setBestStreak((b) => Math.max(b, ns));
        return ns;
      });
    } else {
      setStreak(0);
      setWrongList((w) => [...w, question]);
    }
    setTimeout(() => {
      if (qi + 1 < questions.length) {
        setQi((i) => i + 1);
        setSelected(null);
      } else {
        recordQuiz(correct ? score + 1 : score);
        setPhase("results");
      }
    }, 950);
  };

  if (phase === "setup") {
    return (
      <div className="container" style={{ paddingBottom: 60 }}>
        <TopBar title="ท่องเป็น" subtitle="ทดสอบความจำด้วยแบบทดสอบเลือกตอบ" onBack={onBack} />

        <div className="glass" style={{ borderRadius: 24, padding: 26, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <Trophy size={18} color="#facc15" />
            <span style={{ fontSize: 14, color: "var(--ink-1)" }}>คะแนนสูงสุดที่เคยทำได้: <b style={{ color: "var(--ink-0)" }}>{bestScore}</b></span>
          </div>
        </div>

        <div className="glass" style={{ borderRadius: 24, padding: 26, marginBottom: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>เลือกหมวดหมู่</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <FilterChip active={activeCat === "all"} label={`ทั้งหมด (${rules.length} ข้อ)`} onClick={() => setActiveCat("all")} />
            {categories.map((c) => {
              const n = rules.filter((r) => r.category === c.id).length;
              return (
                <FilterChip
                  key={c.id}
                  active={activeCat === c.id}
                  label={`${c.name} (${n})`}
                  icon={c.icon}
                  glow={c.glow}
                  onClick={() => setActiveCat(c.id)}
                />
              );
            })}
          </div>
        </div>

        <div className="glass" style={{ borderRadius: 24, padding: 26, marginBottom: 26 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>จำนวนคำถาม</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[5, 10, 15, maxCount].filter((n, i, arr) => n > 0 && n <= maxCount && arr.indexOf(n) === i).map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                style={{
                  padding: "10px 18px",
                  borderRadius: 14,
                  border: `1px solid ${count === n ? "transparent" : "var(--line)"}`,
                  background: count === n ? "linear-gradient(135deg,#f97316,#ec4899)" : "rgba(255,255,255,0.05)",
                  color: count === n ? "#fff" : "var(--ink-1)",
                  fontWeight: 600,
                  fontSize: 13.5,
                }}
              >
                {n} ข้อ
              </button>
            ))}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={start}
          style={{
            width: "100%",
            padding: "16px 20px",
            borderRadius: 18,
            border: "none",
            background: "linear-gradient(135deg,#f97316,#ec4899)",
            color: "#fff",
            fontWeight: 700,
            fontSize: 16,
            boxShadow: "0 16px 34px -10px rgba(236,72,153,0.5)",
          }}
        >
          เริ่มทำแบบทดสอบ
        </motion.button>
      </div>
    );
  }

  if (phase === "results") {
    const total = questions.length;
    const pct = Math.round((score / total) * 100);
    const great = pct >= 80;
    return (
      <div className="container" style={{ paddingBottom: 60 }}>
        <TopBar title="ผลคะแนน" subtitle="สรุปผลแบบทดสอบ" onBack={onBack} />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass"
          style={{ borderRadius: 28, padding: 36, textAlign: "center", marginBottom: 24, position: "relative", overflow: "hidden" }}
        >
          <div style={{ position: "absolute", inset: 0, opacity: 0.18, background: great ? "linear-gradient(135deg,#10b981,#22d3ee)" : "linear-gradient(135deg,#f97316,#ec4899)" }} />
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: 56, marginBottom: 8 }}>{great ? "🏆" : pct >= 50 ? "💪" : "📚"}</div>
            <div style={{ fontSize: 46, fontWeight: 800 }}>{score}/{total}</div>
            <div style={{ color: "var(--ink-1)", marginTop: 6, fontSize: 14 }}>ทำถูก {pct}% · เก่งที่สุดติดต่อกัน {bestStreak} ข้อ</div>
            {score >= bestScore && (
              <div style={{ marginTop: 14, display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 999, background: "rgba(250,204,21,0.15)", color: "#facc15", fontSize: 13, fontWeight: 600 }}>
                <Sparkles size={14} /> สถิติใหม่!
              </div>
            )}
          </div>
        </motion.div>

        {wrongList.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>ข้อที่ควรทบทวน</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[...new Map(wrongList.map((w) => [w.rule.num, w])).values()].map((w) => {
                const cat = getCategory(w.rule.category);
                return (
                  <div key={w.rule.num} className="glass" style={{ borderRadius: 16, padding: 14, display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 32, height: 32, borderRadius: 10, background: cat.gradient, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <CategoryIcon name={cat.icon} size={16} color="#fff" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13.5 }}>ข้อ {w.rule.num} — {w.rule.keyword}</div>
                      <div style={{ fontSize: 12.5, color: "var(--ink-1)", marginTop: 4, lineHeight: 1.6 }}>{w.rule.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={start}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "14px 18px",
              borderRadius: 16,
              border: "none",
              background: "linear-gradient(135deg,#f97316,#ec4899)",
              color: "#fff",
              fontWeight: 700,
              fontSize: 14.5,
            }}
          >
            <RotateCcw size={16} /> ทำอีกครั้ง
          </button>
          <button
            onClick={onBack}
            className="glass"
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "14px 18px",
              borderRadius: 16,
              border: "1px solid var(--line)",
              color: "var(--ink-0)",
              fontWeight: 600,
              fontSize: 14.5,
            }}
          >
            <HomeIcon size={16} /> กลับหน้าหลัก
          </button>
        </div>
      </div>
    );
  }

  // playing
  const cat = getCategory(question.rule.category);
  return (
    <div className="container" style={{ paddingBottom: 60 }}>
      <TopBar
        title="ท่องเป็น"
        subtitle={`คำถามที่ ${qi + 1} / ${questions.length}`}
        onBack={onBack}
        right={
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: "#fb923c" }}>
            <Flame size={16} /> {streak}
          </div>
        }
      />

      <div style={{ height: 6, borderRadius: 99, background: "rgba(255,255,255,0.08)", overflow: "hidden", marginBottom: 22 }}>
        <motion.div
          animate={{ width: `${((qi + (selected ? 1 : 0)) / questions.length) * 100}%` }}
          transition={{ duration: 0.3 }}
          style={{ height: "100%", background: "linear-gradient(90deg,#f97316,#ec4899)" }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="glass"
            style={{
              borderRadius: 24,
              padding: 26,
              marginBottom: 20,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", inset: 0, opacity: 0.14, background: cat.gradient }} />
            <div style={{ position: "relative", display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: cat.gradient, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <CategoryIcon name={cat.icon} size={18} color="#fff" />
              </div>
              <p style={{ fontSize: 15.5, lineHeight: 1.7, fontWeight: 500 }}>{question.prompt}</p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {question.options.map((opt) => {
              const isCorrect = opt.key === question.answer;
              const isSelected = opt.key === selected;
              let bg = "rgba(255,255,255,0.045)";
              let border = "var(--line)";
              let textColor = "var(--ink-0)";
              if (selected) {
                if (isCorrect) {
                  bg = "rgba(34,197,94,0.15)";
                  border = "rgba(34,197,94,0.5)";
                  textColor = "#4ade80";
                } else if (isSelected) {
                  bg = "rgba(244,63,94,0.15)";
                  border = "rgba(244,63,94,0.5)";
                  textColor = "#fb7185";
                }
              }
              return (
                <button
                  key={opt.key}
                  onClick={() => choose(opt)}
                  disabled={!!selected}
                  style={{
                    textAlign: "left",
                    padding: "14px 16px",
                    borderRadius: 16,
                    border: `1px solid ${border}`,
                    background: bg,
                    color: textColor,
                    fontSize: 13.5,
                    lineHeight: 1.65,
                    display: "flex",
                    gap: 10,
                    alignItems: "flex-start",
                    transition: "all 0.2s",
                  }}
                >
                  <span style={{ flexShrink: 0, marginTop: 1 }}>
                    {selected && isCorrect ? (
                      <Check size={16} />
                    ) : selected && isSelected ? (
                      <X size={16} />
                    ) : (
                      <span style={{ width: 16, height: 16, borderRadius: 999, border: "1px solid var(--ink-2)", display: "inline-block" }} />
                    )}
                  </span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <div style={{ marginTop: 20, textAlign: "center", fontSize: 13, color: "var(--ink-2)" }}>
        คะแนนปัจจุบัน: <b style={{ color: "var(--ink-0)" }}>{score}</b> / {questions.length}
      </div>
    </div>
  );
}

function FilterChip({ active, label, icon, glow, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "9px 15px",
        borderRadius: 999,
        fontSize: 13,
        fontWeight: 500,
        border: `1px solid ${active ? "transparent" : "var(--line)"}`,
        background: active ? "linear-gradient(135deg,#f97316,#ec4899)" : "rgba(255,255,255,0.04)",
        color: active ? "#fff" : "var(--ink-1)",
      }}
    >
      {icon && <CategoryIcon name={icon} size={14} color={active ? "#fff" : glow} />}
      {label}
    </button>
  );
}
