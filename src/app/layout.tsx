import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { DbInitializer } from "@/components/DbInitializer";

export const metadata: Metadata = {
  title: "West Rushville Community Board",
  description:
    "A community-driven platform for West Rushville residents to submit and vote on community needs, and access local ordinances.",
  keywords: ["West Rushville", "community board", "ordinances", "Ohio", "community needs"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col">
        <DbInitializer />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
