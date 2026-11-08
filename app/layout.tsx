import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import AuthSessionListener from "@/app/_components/auth-session-listener";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Lingo Flow",
  description: "A simple and easy to use language learning app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthSessionListener />
        {children}
      </body>
    </html>
  );
}
