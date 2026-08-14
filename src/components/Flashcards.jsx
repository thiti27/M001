import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Shuffle, RotateCw, ChevronLeft, ChevronRight, X } from "lucide-react";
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

export default function Flashcards({ onBack, known, markKnown }) {
  const [activeCat, setActiveCat] = useState("all");
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [order, setOrder] = useState(() => rules.map((r) => r.num));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    let list = rules.filter((r) => (activeCat === "all" ? true : r.category === activeCat));
    if (onlyUnknown) list = list.filter((r) => !known.includes(r.num));
    const orderIndex = new Map(order.map((n, i) => [n, i]));
    return list.slice().sort((a, b) => (orderIndex.get(a.num) ?? 0) - (orderIndex.get(b.num) ?? 0));
  }, [activeCat, onlyUnknown, order, known]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [activeCat, onlyUnknown]);

  useEffect(() => {
    if (index >= deck.length) setIndex(Math.max(0, deck.length - 1));
  }, [deck.length, index]);

  const card = deck[index];
  const cat = card ? getCategory(card.category) : null;

  const goNext = () => {
    setFlipped(false);
    setTimeout(() => setIndex((i) => Math.min(deck.length - 1, i + 1)), 120);
  };
  const goPrev = () => {
    setFlipped(false);
    setTimeout(() => setIndex((i) => Math.max(0, i - 1)), 120);
  };
  const shuffle = () => {
    setOrder(shuffleArr(rules.map((r) => r.num)));
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="container" style={{ paddingBottom: 60 }}>
      <TopBar title="ท่องจำ" subtitle="พลิกการ์ดเพื่อดูเนื้อหาข้อบังคับ" onBack={onBack} />

      {/* Category filter */}
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, marginBottom: 8 }}>
        <FilterChip
          active={activeCat === "all"}
          label="ทั้งหมด"
          onClick={() => setActiveCat("all")}
        />
        {categories.map((c) => (
          <FilterChip
            key={c.id}
            active={activeCat === c.id}
            label={c.name}
            icon={c.icon}
            glow={c.glow}
            onClick={() => setActiveCat(c.id)}
          />
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
            color: "var(--ink-1)",
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            checked={onlyUnknown}
            onChange={(e) => setOnlyUnknown(e.target.checked)}
            style={{ accentColor: "#8b5cf6", width: 15, height: 15 }}
          />
          แสดงเฉพาะข้อที่ยังไม่จำ
        </label>
        <button
          onClick={shuffle}
          className="glass"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "8px 14px",
            borderRadius: 12,
            border: "1px solid var(--line)",
            color: "var(--ink-0)",
            fontSize: 13,
          }}
        >
          <Shuffle size={14} /> สุ่มลำดับ
        </button>
      </div>

      {deck.length === 0 ? (
        <EmptyState onlyUnknown={onlyUnknown} onClear={() => setOnlyUnknown(false)} />
      ) : (
        <>
          {/* progress bar */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "var(--ink-2)", marginBottom: 6 }}>
              <span>การ์ดที่ {index + 1} / {deck.length}</span>
              <span>{known.includes(card.num) ? "✅ จำได้แล้ว" : "ยังไม่ได้ทำเครื่องหมาย"}</span>
            </div>
            <div style={{ height: 6, borderRadius: 99, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
              <motion.div
                animate={{ width: `${((index + 1) / deck.length) * 100}%` }}
                transition={{ duration: 0.35 }}
                style={{ height: "100%", background: "linear-gradient(90deg,#8b5cf6,#ec4899)" }}
              />
            </div>
          </div>

          {/* Card */}
          <div style={{ perspective: 1400, marginBottom: 22 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={card.num}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.28 }}
              >
                <div
                  onClick={() => setFlipped((f) => !f)}
                  style={{
                    position: "relative",
                    minHeight: 340,
                    borderRadius: 28,
                    cursor: "pointer",
                    transformStyle: "preserve-3d",
                    transition: "transform 0.55s cubic-bezier(.4,.2,.2,1)",
                    transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front */}
                  <div
                    className="glass"
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 28,
                      backfaceVisibility: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      padding: 32,
                      overflow: "hidden",
                    }}
                  >
                    <div style={{ position: "absolute", inset: 0, opacity: 0.22, background: cat.gradient }} />
                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          width: 76,
                          height: 76,
                          margin: "0 auto 20px",
                          borderRadius: 22,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: cat.gradient,
                          boxShadow: `0 14px 34px -10px ${cat.glow}80`,
                          animation: "floatY 3.5s ease-in-out infinite",
                        }}
                      >
                        <CategoryIcon name={cat.icon} size={38} color="#fff" />
                      </div>
                      <div style={{ fontSize: 12.5, letterSpacing: 1, color: "var(--ink-2)", fontWeight: 600, marginBottom: 6 }}>
                        {cat.name}
                      </div>
                      <div style={{ fontSize: 46, fontWeight: 800, marginBottom: 12 }}>
                        ข้อ {card.num}
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 600, color: "var(--ink-0)", maxWidth: 380 }}>
                        {card.keyword}
                      </div>
                      <div style={{ marginTop: 22, fontSize: 12.5, color: "var(--ink-2)", display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
                        <RotateCw size={13} /> แตะเพื่อดูเนื้อหาเต็ม
                      </div>
                    </div>
                  </div>

                  {/* Back */}
                  <div
                    className="glass"
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 28,
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      padding: 30,
                      display: "flex",
                      flexDirection: "column",
                      overflowY: "auto",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: cat.gradient,
                          flexShrink: 0,
                        }}
                      >
                        <CategoryIcon name={cat.icon} size={18} color="#fff" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 16 }}>ข้อ {card.num}</div>
                        <div style={{ fontSize: 11.5, color: "var(--ink-2)" }}>{cat.name}</div>
                      </div>
                    </div>
                    <p style={{ fontSize: 14.5, lineHeight: 1.85, color: "var(--ink-0)" }}>{card.text}</p>
                    {card.subpoints && (
                      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                        {card.subpoints.map((sp, i) => (
                          <div
                            key={i}
                            style={{
                              fontSize: 13,
                              lineHeight: 1.7,
                              color: "var(--ink-1)",
                              background: "rgba(255,255,255,0.05)",
                              borderRadius: 12,
                              padding: "8px 12px",
                              borderLeft: `3px solid ${cat.glow}`,
                            }}
                          >
                            {sp}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 18 }}>
            <CircleBtn onClick={goPrev} disabled={index === 0}>
              <ChevronLeft size={20} />
            </CircleBtn>
            <button
              onClick={() => markKnown(card.num, false)}
              className="glass"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "12px 18px",
                borderRadius: 16,
                border: `1px solid ${known.includes(card.num) ? "var(--line)" : "rgba(244,63,94,0.5)"}`,
                color: known.includes(card.num) ? "var(--ink-2)" : "#fb7185",
                fontWeight: 600,
                fontSize: 13.5,
                background: known.includes(card.num) ? undefined : "rgba(244,63,94,0.1)",
              }}
            >
              <X size={16} /> ยังไม่จำ
            </button>
            <button
              onClick={() => markKnown(card.num, true)}
              className="glass"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "12px 18px",
                borderRadius: 16,
                border: `1px solid ${known.includes(card.num) ? "rgba(34,197,94,0.5)" : "var(--line)"}`,
                color: known.includes(card.num) ? "#4ade80" : "var(--ink-2)",
                fontWeight: 600,
                fontSize: 13.5,
                background: known.includes(card.num) ? "rgba(34,197,94,0.12)" : undefined,
              }}
            >
              <Check size={16} /> จำได้แล้ว
            </button>
            <CircleBtn onClick={goNext} disabled={index === deck.length - 1}>
              <ChevronRight size={20} />
            </CircleBtn>
          </div>
        </>
      )}
    </div>
  );
}

function CircleBtn({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="glass"
      style={{
        width: 44,
        height: 44,
        borderRadius: 14,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid var(--line)",
        color: disabled ? "var(--ink-2)" : "var(--ink-0)",
        opacity: disabled ? 0.4 : 1,
      }}
    >
      {children}
    </button>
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
        padding: "8px 14px",
        borderRadius: 999,
        whiteSpace: "nowrap",
        fontSize: 13,
        fontWeight: 500,
        border: `1px solid ${active ? "transparent" : "var(--line)"}`,
        background: active ? "linear-gradient(135deg,#8b5cf6,#ec4899)" : "rgba(255,255,255,0.04)",
        color: active ? "#fff" : "var(--ink-1)",
        flexShrink: 0,
        transition: "all 0.2s",
      }}
    >
      {icon && <CategoryIcon name={icon} size={14} color={active ? "#fff" : glow} />}
      {label}
    </button>
  );
}

function EmptyState({ onClear }) {
  return (
    <div
      className="glass"
      style={{
        borderRadius: 24,
        padding: 40,
        textAlign: "center",
        color: "var(--ink-1)",
      }}
    >
      <div style={{ fontSize: 40, marginBottom: 12 }}>🎉</div>
      <p style={{ fontWeight: 600, marginBottom: 8 }}>เยี่ยมมาก! จำครบทุกข้อในหมวดนี้แล้ว</p>
      <button
        onClick={onClear}
        style={{
          marginTop: 10,
          padding: "8px 16px",
          borderRadius: 12,
          border: "1px solid var(--line)",
          background: "rgba(255,255,255,0.06)",
          color: "var(--ink-0)",
          fontSize: 13,
        }}
      >
        แสดงทั้งหมดอีกครั้ง
      </button>
    </div>
  );
}
