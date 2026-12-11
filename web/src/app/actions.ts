"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";

// Keeps the cookie far below the 4 KB browser limit; older ids have left the page anyway.
const maxIds = 200;

/** Marks an article as read or unread in the `lus` cookie, then re-renders the page. */
export async function setRead(id: number, read: boolean) {
  // Server Actions are public endpoints: the arguments come from the browser.
  if (!Number.isInteger(id) || typeof read !== "boolean") throw new Error("Invalid article id");

  const cookieStore = await cookies();
  const ids = (cookieStore.get("lus")?.value.split(",") ?? []).filter((readId) => readId !== String(id));
  if (read) ids.push(String(id));
  cookieStore.set("lus", ids.slice(-maxIds).join(","), {
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: true,
    sameSite: "lax",
  });
  refresh();
}

/** Stores the chosen theme in the `theme` cookie, then re-renders the page. */
export async function setTheme(theme: "light" | "dark") {
  if (theme !== "light" && theme !== "dark") throw new Error("Invalid theme");

  (await cookies()).set("theme", theme, { maxAge: 60 * 60 * 24 * 365, httpOnly: true, sameSite: "lax" });
  refresh();
}
