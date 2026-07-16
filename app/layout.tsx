import type { Metadata } from "next";
import { Archivo_Black, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const display = Archivo_Black({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Skill Cabinet",
    template: "%s — Skill Cabinet",
  },
  description:
    "A working cabinet of agent skills with clear behavior, limits, and source.",
  openGraph: {
    title: "Skill Cabinet",
    description: "Agent skills with standards.",
    images: ["/og.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skill Cabinet",
    description: "Agent skills with standards.",
    images: ["/og.png"],
  },
  metadataBase: new URL("https://skill-cabinet.robosalvy.chatgpt.site"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} ${mono.variable}`}>
        {children}
      </body>
    </html>
  );
}
