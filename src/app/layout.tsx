import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kratik Jain | AI Engineer & Data Engineer",
  description:
    "Portfolio of Kratik Jain — AI Engineer & Data Engineer in Jaipur, Rajasthan, India. Building Guardrailed Agentic Systems, MCP Servers & Fault-Tolerant Data Pipelines.",
  keywords: [
    "Kratik Jain",
    "AI Engineer",
    "Data Engineer",
    "MCP Server",
    "Model Context Protocol",
    "Amazon Bedrock",
    "LangChain",
    "Medallion ETL",
    "FastAPI",
    "PySpark",
    "AWS",
    "Jaipur",
  ],
  authors: [{ name: "Kratik Jain", url: "https://github.com/Its-Kratik" }],
  creator: "Kratik Jain",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Kratik Jain | AI Engineer & Data Engineer",
    description:
      "Building Guardrailed Agentic Systems, MCP Servers & Fault-Tolerant Data Pipelines. Based in Jaipur, Rajasthan, India.",
    siteName: "Kratik Jain — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kratik Jain | AI Engineer & Data Engineer",
    description:
      "Building Guardrailed Agentic Systems, MCP Servers & Fault-Tolerant Data Pipelines.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--bg-page)] text-[var(--text-primary)] font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
