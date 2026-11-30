import type { Metadata } from "next";
import { DM_Mono, DM_Sans } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Richard Odhiambo, AI Engineer",
  description:
    "Agentic workflows, MCP integrations and evals on Claude, built for financial services, where every figure has to trace back to its source.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmMono.variable}`}>
      <body>
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
