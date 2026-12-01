import type { Metadata } from "next"
import { Anton, Inter_Tight, Instrument_Serif } from "next/font/google"
import "./globals.css"

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
})

const interTight = Inter_Tight({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
})

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Aashika Pandey — Creative Developer & Builder",
  description:
    "Personal developer portfolio of Aashika Pandey: 3D web experiences, AI systems, cybersecurity dashboards, and full-stack engineering.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${interTight.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-[#F5F0E8] text-[#282522] antialiased selection:bg-[#8C5551] selection:text-[#F5F0E8]">
        {children}
      </body>
    </html>
  )
}
