"use client";

import { useEffect, useRef } from "react";
import { useEditor } from "@/lib/store";
import { DEFAULT_OPEN, fileById } from "@/lib/files";
import { TitleBar } from "./TitleBar";
import { ActivityBar } from "./ActivityBar";
import { Sidebar } from "./Sidebar";
import { Editor } from "./Editor";
import { Terminal } from "./Terminal";
import { StatusBar } from "./StatusBar";
import { CommandPalette } from "./CommandPalette";
import { Tour } from "./Tour";
import { CopilotPanel } from "./CopilotPanel";
import { AchievementToast } from "./AchievementToast";
import { useSession } from "@/lib/session";
import { HelpCircle, Orbit, Sparkles } from "lucide-react";
import { setDesign } from "@/lib/design";
import { track } from "@/lib/track";

export function IDE({ initialFile }: { initialFile?: string }) {
  const sidebarOpen = useEditor((s) => s.sidebarOpen);
  const setPalette = useEditor((s) => s.setPalette);
  const toggleTerminal = useEditor((s) => s.toggleTerminal);
  const toggleSidebar = useEditor((s) => s.toggleSidebar);
  const setTour = useEditor((s) => s.setTour);
  const hydrateAchievements = useEditor((s) => s.hydrateAchievements);
  const hydrateSettings = useEditor((s) => s.hydrateSettings);
  const activeFile = useEditor((s) => s.activeFile);
  const seeded = useRef(false);

  useEffect(() => {
    hydrateAchievements();
    hydrateSettings();
    // Load the workspace session and, if we just came back from GitHub OAuth,
    // open the Workspace panel and clean the ?auth= flag from the URL.
    useSession.getState().refresh();
    if (typeof window !== "undefined" && new URLSearchParams(window.location.search).has("auth")) {
      useEditor.getState().setActivityView("extensions");
      const url = new URL(window.location.href);
      url.searchParams.delete("auth");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
  }, [hydrateAchievements, hydrateSettings]);

  // Deep link: open the file from ?file=<id> on first load.
  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;
    if (initialFile && fileById(initialFile)) useEditor.getState().openFile(initialFile);
  }, [initialFile]);

  // Keep the URL in sync with the active file so it can be copied / shared.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url =
      activeFile && activeFile !== DEFAULT_OPEN
        ? `?file=${encodeURIComponent(activeFile)}`
        : window.location.pathname;
    window.history.replaceState(null, "", url);
  }, [activeFile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "i") {
        e.preventDefault();
        useEditor.getState().toggleChat();
      } else if (mod && (e.key === "k" || (e.shiftKey && e.key.toLowerCase() === "p"))) {
        e.preventDefault();
        setPalette(true);
      } else if (mod && e.key === "`") {
        e.preventDefault();
        toggleTerminal();
      } else if (mod && e.key.toLowerCase() === "b") {
        e.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setPalette, toggleTerminal, toggleSidebar]);

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden">
      <TitleBar />
      <div className="flex min-h-0 flex-1">
        <ActivityBar />
        {sidebarOpen && <Sidebar />}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <Editor />
          <Terminal />
        </div>
        <CopilotPanel />
      </div>
      <StatusBar />
      <CommandPalette />
      <Tour />
      <AchievementToast />
      <div className="absolute bottom-7 right-14 z-40 flex items-center gap-2">
        <a
          href="/v7.html"
          title="Design 7.0 · 3D"
          className="hidden h-9 items-center gap-1.5 rounded-full bg-lime-300 px-3 text-[12px] font-semibold text-slate-950 shadow-lg transition hover:bg-lime-200 md:pointer-fine:flex"
        >
          <Orbit size={15} /> 7.0
        </a>
        <button
          onClick={() => {
            track("✨ переключил на дизайн 6.0");
            setDesign("v6");
          }}
          title="Design 6.0"
          className="flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-sky-500 px-3 text-[12px] font-medium text-white shadow-lg transition hover:opacity-90"
        >
          <Sparkles size={15} /> 6.0
        </button>
      </div>
      <button
        onClick={() => setTour(true)}
        title="Запустить тур по сайту"
        className="absolute bottom-7 right-3 z-40 flex h-9 w-9 items-center justify-center rounded-full bg-vsc-accent text-white shadow-lg transition hover:opacity-90"
      >
        <HelpCircle size={20} />
      </button>
    </div>
  );
}
