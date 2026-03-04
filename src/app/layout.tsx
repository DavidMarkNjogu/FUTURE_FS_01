import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modern Portfolio",
  description: "High-performance digital experiences",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className="antialiased min-h-screen flex flex-col relative w-full selection:bg-emerald-500/30 selection:text-emerald-200"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
