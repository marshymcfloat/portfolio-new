import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { SmoothScroll } from "./smooth-scroll";
import { motionStartupScript } from "./lib/motion-startup";
import "lenis/dist/lenis.css";
import "./tailwind.css";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Daniel Canoy — Full Stack Developer",
  description:
    "Daniel Canoy is a full stack developer based in Palawan, Philippines. Responsive websites and web applications built with Next.js, React, TypeScript, and PostgreSQL.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script id="motion-startup" dangerouslySetInnerHTML={{ __html: motionStartupScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
