import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";

export default function TopBar({ title, subtitle, onBack, right }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "18px 0 22px",
      }}
    >
      <button
        onClick={onBack}
        className="glass"
        style={{
          width: 40,
          height: 40,
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid var(--line)",
          color: "var(--ink-0)",
          flexShrink: 0,
        }}
      >
        <ChevronLeft size={20} />
      </button>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>{title}</h2>
        {subtitle && (
          <p style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 2 }}>{subtitle}</p>
        )}
      </div>
      {right}
    </motion.div>
  );
}
