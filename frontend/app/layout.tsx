import type { Metadata } from "next";
import "./globals.css";
import { AntdProvider } from "@/components/providers/AntdProvider";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "MoveGuard AI - Security Intelligence for Move Smart Contracts",
  description: "AI-powered security scanning for Aptos Move smart contracts. Get instant vulnerability reports in 30 seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <AntdProvider>
          <Header />
          <main style={{ minHeight: "100vh" }}>
            {children}
          </main>
        </AntdProvider>
      </body>
    </html>
  );
}
