"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type ViewMode = "mobile" | "desktop";

// Matches Tailwind's `md` breakpoint, so JS and CSS agree on what "desktop" means.
const DESKTOP_QUERY = "(min-width: 768px)";

const ViewModeContext = createContext<{ mode: ViewMode }>({ mode: "mobile" });

/** Returns "desktop" or "mobile" based on the real screen width. */
export const useViewMode = () => useContext(ViewModeContext);

/**
 * The site renders at the real size of the screen: a full-width website on
 * desktop and a phone-friendly layout on mobile. Layout changes come from the
 * responsive CSS classes; this provider only shares the current mode with
 * components that need it in JavaScript.
 */
export default function ViewModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ViewMode>("mobile");

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const update = () => setMode(query.matches ? "desktop" : "mobile");
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-view", mode);
  }, [mode]);

  return <ViewModeContext.Provider value={{ mode }}>{children}</ViewModeContext.Provider>;
}
