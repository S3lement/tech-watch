"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { setRead, setTheme } from "./actions";

/** Link to the original article that marks it as read when opened, including middle-click. */
export function ArticleLink({ id, href, children }: { id: number; href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline-offset-3 hover:underline"
      onClick={() => setRead(id, true)}
      onAuxClick={(event) => event.button === 1 && setRead(id, true)}
    >
      {children}
    </a>
  );
}

/** Button rather than a form: a form posted before hydration leaves a POST page that the browser resubmits on refresh. */
export function UnreadButton({ id }: { id: number }) {
  return (
    <button type="button" className="cursor-pointer underline underline-offset-3 hover:text-foreground" onClick={() => setRead(id, false)}>
      Marquer non lu
    </button>
  );
}

const darkQuery = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(darkQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Switches to the other theme; without a chosen theme, the current one is the system's. */
export function ThemeButton({ theme }: { theme?: "light" | "dark" }) {
  const systemDark = useSyncExternalStore(subscribe, () => window.matchMedia(darkQuery).matches, () => false);
  const next = (theme ?? (systemDark ? "dark" : "light")) === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      aria-label={next === "dark" ? "Passer au thème sombre" : "Passer au thème clair"}
      title={next === "dark" ? "Thème sombre" : "Thème clair"}
      className="-m-2 cursor-pointer p-2 transition-colors duration-150 hover:text-foreground"
      onClick={() => setTheme(next)}
    >
      {next === "dark" ? <Moon aria-hidden className="size-5" /> : <Sun aria-hidden className="size-5" />}
    </button>
  );
}
