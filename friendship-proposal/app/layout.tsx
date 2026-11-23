import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "For Miss Verma ♡",
  description: "A little friendship story, made with care.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#160f25", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
