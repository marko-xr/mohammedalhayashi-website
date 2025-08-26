import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohammed Saleh Alhayashi | Mobile Programmer",
  description: "Professional portfolio of Mohammed Saleh Alhayashi - Mobile App Developer specializing in modern mobile applications and innovative solutions.",
  keywords: ["Mobile Developer", "App Development", "iOS", "Android", "React Native", "Flutter", "Portfolio"],
  authors: [{ name: "Mohammed Saleh Alhayashi" }],
  creator: "Mohammed Saleh Alhayashi",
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
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
