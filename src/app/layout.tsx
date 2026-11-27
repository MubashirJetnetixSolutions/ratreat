import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Roofing Treat LLC | Dashboard",
  description: "Roofing Treat LLC CRM & Operations Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#F7F8FA] text-[#1E293B]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
