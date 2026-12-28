import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Site } from "@/components/site";
import "./globals.css";
import "./topics.css";

export const metadata: Metadata = {
  title: {
    default: "Science with Gayani Pathirana | 7, 8, 9 ශ්‍රේණි සඳහා විද්‍යාව",
    template: "%s | Science with Gayani",
  },
  description:
    "ගයනි පතිරණ සමඟ සිංහල මාධ්‍යයෙන් විද්‍යාව ඉගෙන ගන්න. 7, 8 සහ 9 ශ්‍රේණි සඳහා ක්‍රියාකාරකම්, පුහුණු ප්‍රශ්න සහ Zoom පන්ති.",
};
export const viewport: Viewport = { themeColor: "#f4faf5" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="si" data-scroll-behavior="smooth">
      <body>
        <Site>{children}</Site>
      </body>
    </html>
  );
}
