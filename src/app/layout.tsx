import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { cookies } from "next/headers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdul Azis Al Kahfi — Marketing & Operations",
  description: "Digital marketer based in Samarinda. Connecting content, paid distribution, and customer conversations into one system.",
  openGraph: {
    title: "Abdul Azis Al Kahfi — Marketing & Operations",
    description: "Digital marketer based in Samarinda. Connecting content, paid distribution, and customer conversations into one system.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const currentLocale = cookieStore.get("NEXT_LOCALE")?.value || "en";

  return (
    <html lang={currentLocale} className="scroll-smooth">
      <body className={`${inter.variable} antialiased bg-paper text-ink selection:bg-accent selection:text-paper`}>
        <SmoothScroll>
          <Navbar currentLocale={currentLocale} />
          {children}
          <Footer currentLocale={currentLocale} />
        </SmoothScroll>
      </body>
    </html>
  );
}
