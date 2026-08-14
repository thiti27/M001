import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, User, KeyRound, ShieldAlert } from "lucide-react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const ok = onLogin(username, password);
    if (!ok) {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 420);
    }
  };

  return (
    <div
      className="container"
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 40,
        paddingBottom: 40,
      }}
    >
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, x: shake ? [0, -10, 10, -8, 8, -4, 4, 0] : 0 }}
        transition={{ duration: shake ? 0.42 : 0.5 }}
        className="glass"
        style={{
          width: "100%",
          maxWidth: 380,
          borderRadius: 28,
          padding: "36px 30px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 68,
            height: 68,
            margin: "0 auto 18px",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg,#8b5cf6,#ec4899)",
            boxShadow: "0 16px 40px -10px rgba(139,92,246,0.6)",
          }}
        >
          <Lock size={30} color="#fff" />
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>เข้าสู่ระบบ</h1>
        <p style={{ fontSize: 13, color: "var(--ink-2)", marginBottom: 26 }}>
          สำหรับผู้ที่เกี่ยวข้องเท่านั้น
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: error ? 14 : 24 }}>
          <FieldInput
            icon={<User size={16} />}
            type="text"
            placeholder="ชื่อผู้ใช้"
            value={username}
            onChange={(v) => {
              setUsername(v);
              setError(false);
            }}
            autoFocus
          />
          <FieldInput
            icon={<KeyRound size={16} />}
            type="password"
            placeholder="รหัสผ่าน"
            value={password}
            onChange={(v) => {
              setPassword(v);
              setError(false);
            }}
          />
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              justifyContent: "center",
              color: "#fb7185",
              fontSize: 12.5,
              marginBottom: 18,
            }}
          >
            <ShieldAlert size={14} /> ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง
          </motion.div>
        )}

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            width: "100%",
            padding: "14px 20px",
            borderRadius: 16,
            border: "none",
            background: "linear-gradient(135deg,#8b5cf6,#ec4899)",
            color: "#fff",
            fontWeight: 700,
            fontSize: 15,
            boxShadow: "0 14px 30px -10px rgba(139,92,246,0.5)",
          }}
        >
          เข้าสู่ระบบ
        </motion.button>
      </motion.form>
    </div>
  );
}

function FieldInput({ icon, type, placeholder, value, onChange, autoFocus }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 14px",
        borderRadius: 14,
        border: "1px solid var(--line)",
        background: "rgba(255,255,255,0.04)",
      }}
    >
      <span style={{ color: "var(--ink-2)", display: "flex" }}>{icon}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        style={{
          flex: 1,
          background: "transparent",
          border: "none",
          outline: "none",
          color: "var(--ink-0)",
          fontSize: 14.5,
          fontFamily: "inherit",
        }}
      />
    </div>
  );
}
