import type { Metadata } from "next";
import { Archivo, Instrument_Sans } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Resource Lighting & Energy — Demo Redesign",
    template: "%s · RLE Demo",
  },
  description:
    "Executive demo redesign of Resource Lighting & Energy. Not the live resourcele.com site. Forms disabled.",
  // Placeholder base for demo/Vercel previews — not production SEO
  metadataBase: new URL("https://rle-website-demo.vercel.app"),
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrumentSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-offwhite-50 text-ink-950 font-sans">
        {children}
      </body>
    </html>
  );
}
