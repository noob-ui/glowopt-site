import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "glowopt-theme";

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "light";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => readStored() ?? systemTheme());
  const [explicit, setExplicit] = useState<boolean>(() => readStored() !== null);

  // Kullanıcı bir seçim yapmadıysa sistem temasını izlemeye devam et.
  useEffect(() => {
    if (explicit || !window.matchMedia) {
      return;
    }
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setTheme(media.matches ? "dark" : "light");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [explicit]);

  useEffect(() => {
    if (explicit) {
      document.documentElement.setAttribute("data-theme", theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [theme, explicit]);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    setExplicit(true);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* localStorage kapalı olabilir; tema yine de bu oturumda uygulanır. */
    }
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={
        theme === "dark" ? "Aydınlık temaya geç" : "Karanlık temaya geç"
      }
    >
      {theme === "dark" ? "Aydınlık tema" : "Karanlık tema"}
    </button>
  );
}
