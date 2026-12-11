import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

// The theme cookie is read on every request, so no route can be served from a static shell.
export const instant = false;

export const metadata: Metadata = {
  title: "Tech Watch",
  description: "Articles tech analysés",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Set by the setTheme action; without it, the CSS follows the system theme.
  const theme = (await cookies()).get("theme")?.value;
  return (
    <html
      lang="fr"
      data-theme={theme === "light" || theme === "dark" ? theme : undefined}
      className={`${hankenGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
