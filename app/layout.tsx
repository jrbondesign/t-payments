import type React from "react"
import { Poppins } from "next/font/google"
import "./globals.css"

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
})

export const metadata = {
  title: "Thryv 2.0 - Sales Dashboard",
  description: "A modern web dashboard for Thryv 2.0 sales",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Add Sul Sans font - assuming it's available via a CDN or similar */}
        <link rel="stylesheet" href="https://use.typekit.net/sul-sans.css" />
      </head>
      <body className={`${poppins.className} font-sul-sans`}>{children}</body>
    </html>
  )
}
