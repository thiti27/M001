import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut } from "lucide-react";
import Home from "./components/Home";
import Flashcards from "./components/Flashcards";
import Quiz from "./components/Quiz";
import Browse from "./components/Browse";
import Login from "./components/Login";
import { useProgress } from "./hooks/useProgress";
import { useAuth } from "./hooks/useAuth";

function App() {
  const [view, setView] = useState("home");
  const progress = useProgress();
  const { authed, login, logout } = useAuth();

  if (!authed) {
    return (
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Login onLogin={login} />
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <button
        onClick={logout}
        className="glass"
        title="ออกจากระบบ"
        style={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 50,
          width: 40,
          height: 40,
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid var(--line)",
          color: "var(--ink-1)",
        }}
      >
        <LogOut size={17} />
      </button>
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ flex: 1 }}
        >
          {view === "home" && (
            <Home onNavigate={setView} known={progress.known} bestScore={progress.bestScore} />
          )}
          {view === "flashcards" && (
            <Flashcards
              onBack={() => setView("home")}
              known={progress.known}
              markKnown={progress.markKnown}
            />
          )}
          {view === "quiz" && (
            <Quiz
              onBack={() => setView("home")}
              bestScore={progress.bestScore}
              recordQuiz={progress.recordQuiz}
            />
          )}
          {view === "browse" && (
            <Browse
              onBack={() => setView("home")}
              known={progress.known}
              toggleKnown={progress.toggleKnown}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <footer
        style={{
          textAlign: "center",
          padding: "20px 0 30px",
          fontSize: 11.5,
          color: "var(--ink-2)",
        }}
      >
        ข้อบังคับสภาทนายความว่าด้วยมรรยาททนายความ พ.ศ. 2529 (ข้อ 4 ประกอบข้อ 5–21)
      </footer>
    </div>
  );
}

export default App;
