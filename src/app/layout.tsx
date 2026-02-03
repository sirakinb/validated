import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/NavBar";
import { SessionProvider } from "@/components/SessionProvider";

const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Validated | AI Expert Validation Platform",
  description:
    "Get expert validation for AI-generated work, from quick chat checks to formal sign-off.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable} antialiased`}>
        <SessionProvider>
          <div className="min-h-screen bg-paper text-ink">
            <NavBar />
            {children}
            <footer className="border-t border-ink/10 bg-paper px-6 py-10">
              <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <p className="text-sm font-semibold text-ink">Validated</p>
                  <p className="text-sm text-ink/60">
                    Expert sign-off for high-stakes AI work.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-sm text-ink/60">
                  <span>Security-first validation</span>
                  <span className="h-1 w-1 rounded-full bg-ink/30" />
                  <span>Human accountability</span>
                </div>
              </div>
            </footer>
          </div>
        </SessionProvider>
      </body>
    </html>
  );
}
