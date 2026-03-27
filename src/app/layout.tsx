import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "OPERAT — Strategic Executive Dashboard",
  description: "Production-grade analytics dashboard for OPERAT SaaS founder Kazi Samir",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-inter scroll-smooth">
        <div className="glow-top" />
        <div className="glow-bot" />
        <div className="flex min-h-screen bg-[#0B0F1A]">
          <Sidebar />
          <main className="flex-1 w-full lg:ml-[240px] relative overflow-hidden">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
