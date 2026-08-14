import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { categories, rules } from "../data/rules";
import { CategoryIcon } from "./IconMap";
import TopBar from "./TopBar";

export default function Browse({ onBack, known, toggleKnown }) {
  const [openNum, setOpenNum] = useState(null);

  return (
    <div className="container" style={{ paddingBottom: 60 }}>
      <TopBar title="อ่านทั้งหมด" subtitle={`ข้อบังคับ ${rules.length} ข้อ แยกตามหมวดหมู่`} onBack={onBack} />

      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        {categories.map((cat, ci) => {
          const catRules = rules.filter((r) => r.category === cat.id);
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: ci * 0.06 }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 11,
                    background: cat.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    boxShadow: `0 8px 20px -6px ${cat.glow}80`,
                  }}
                >
                  <CategoryIcon name={cat.icon} size={17} color="#fff" />
                </div>
                <div>
                  <h3 style={{ fontSize: 15.5, fontWeight: 700 }}>{cat.name}</h3>
                  <p style={{ fontSize: 11.5, color: "var(--ink-2)" }}>{cat.range}</p>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {catRules.map((r) => {
                  const isOpen = openNum === r.num;
                  const isKnown = known.includes(r.num);
                  return (
                    <div
                      key={r.num}
                      className="glass"
                      style={{ borderRadius: 18, overflow: "hidden", border: `1px solid ${isOpen ? cat.glow + "55" : "var(--line)"}` }}
                    >
                      <button
                        onClick={() => setOpenNum(isOpen ? null : r.num)}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "14px 16px",
                          textAlign: "left",
                          color: "var(--ink-0)",
                        }}
                      >
                        <span
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: 9,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12.5,
                            fontWeight: 700,
                            background: isKnown ? "rgba(34,197,94,0.18)" : "rgba(255,255,255,0.06)",
                            color: isKnown ? "#4ade80" : "var(--ink-1)",
                            flexShrink: 0,
                          }}
                        >
                          {r.num}
                        </span>
                        <span style={{ flex: 1, fontSize: 13.5, fontWeight: 500 }}>{r.keyword}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleKnown(r.num);
                          }}
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 8,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: `1px solid ${isKnown ? "rgba(34,197,94,0.5)" : "var(--line)"}`,
                            background: isKnown ? "rgba(34,197,94,0.15)" : "transparent",
                            color: isKnown ? "#4ade80" : "var(--ink-2)",
                            flexShrink: 0,
                          }}
                          title="ทำเครื่องหมายว่าจำได้แล้ว"
                        >
                          <Check size={13} />
                        </button>
                        <motion.span animate={{ rotate: isOpen ? 180 : 0 }} style={{ display: "flex", color: "var(--ink-2)" }}>
                          <ChevronDown size={16} />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            style={{ overflow: "hidden" }}
                          >
                            <div style={{ padding: "0 16px 16px 58px" }}>
                              <p style={{ fontSize: 13, lineHeight: 1.8, color: "var(--ink-1)" }}>{r.text}</p>
                              {r.subpoints && (
                                <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                                  {r.subpoints.map((sp, i) => (
                                    <div
                                      key={i}
                                      style={{
                                        fontSize: 12.5,
                                        lineHeight: 1.7,
                                        color: "var(--ink-2)",
                                        borderLeft: `3px solid ${cat.glow}`,
                                        paddingLeft: 10,
                                      }}
                                    >
                                      {sp}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
