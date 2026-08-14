import { useCallback, useEffect, useState } from "react";

const KEY = "marayat-progress-v1";

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { known: [], bestScore: 0, attempts: 0 };
    const parsed = JSON.parse(raw);
    return {
      known: parsed.known ?? [],
      bestScore: parsed.bestScore ?? 0,
      attempts: parsed.attempts ?? 0,
    };
  } catch {
    return { known: [], bestScore: 0, attempts: 0 };
  }
}

export function useProgress() {
  const [state, setState] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  const toggleKnown = useCallback((num) => {
    setState((s) => {
      const known = s.known.includes(num)
        ? s.known.filter((n) => n !== num)
        : [...s.known, num];
      return { ...s, known };
    });
  }, []);

  const markKnown = useCallback((num, isKnown) => {
    setState((s) => {
      const has = s.known.includes(num);
      if (isKnown && !has) return { ...s, known: [...s.known, num] };
      if (!isKnown && has) return { ...s, known: s.known.filter((n) => n !== num) };
      return s;
    });
  }, []);

  const recordQuiz = useCallback((score) => {
    setState((s) => ({
      ...s,
      bestScore: Math.max(s.bestScore, score),
      attempts: s.attempts + 1,
    }));
  }, []);

  const reset = useCallback(() => {
    setState({ known: [], bestScore: 0, attempts: 0 });
  }, []);

  return { ...state, toggleKnown, markKnown, recordQuiz, reset };
}
