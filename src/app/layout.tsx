import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider } from "next-auth/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Replizz AI",
  description: "Boost sales with AI chatbots – instant replies, 24/7 support, and effortless bot training.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionProvider>
          {children}
          {/* <iframe
                src="https://replizz-ai.vercel.app/agent/sEJTnTZtNvvrWzdv3Jtf"
                style={{
                    position: "fixed",
                    bottom: 0,
                    right: 0,
                    width: "400px",
                    height: "500px",
                    border: "none",
                    zIndex: 9999,
                }}
            ></iframe> */}
          <Toaster richColors />
        </SessionProvider>
      </body>
    </html>
  );
}
