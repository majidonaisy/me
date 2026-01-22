import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProviderWrapper } from "./components/theme-provider";
import { ThemeToggle } from "./components/theme-toggle";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Full-Stack Developer | Backend Enthusiast",
  description:
    "Full-stack developer specializing in TypeScript, React, Node.js, and cloud technologies. Backend enthusiast with passion for DevOps and AI.",
  keywords: [
    "full-stack developer",
    "TypeScript",
    "React",
    "Node.js",
    "backend developer",
    "cloud",
    "DevOps",
  ],
  openGraph: {
    title: "Full-Stack Developer | Backend Enthusiast",
    description: "Portfolio showcasing full-stack development projects",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProviderWrapper>
          <ThemeToggle />
          {children}
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
