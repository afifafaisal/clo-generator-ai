import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans" 
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-display" 
});

export const metadata: Metadata = {
  title: "Afifa Faisal | AI Automation & Software Engineer Portfolio",
  description: "Cinematic portfolio of Afifa Faisal, AI Automation Engineer and Software Engineer building intelligent systems with creativity and code.",
  keywords: ["Afifa Faisal", "AI Automation Engineer", "Software Engineer", "Workflow Automation", "FastAPI", "n8n", "RAG Systems", "AI Agents", "React", "Next.js"],
  authors: [{ name: "Afifa Faisal" }],
  openGraph: {
    title: "Afifa Faisal | AI Automation & Software Engineer Portfolio",
    description: "Cinematic portfolio of Afifa Faisal, AI Automation Engineer and Software Engineer building intelligent systems with creativity and code.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-[#030712] text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
