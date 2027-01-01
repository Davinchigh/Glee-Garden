/**
 * Root layout: document language, metadata, skip link, and global CSS.
 */

import type { Metadata, Viewport } from "next"
import { brand } from "@/content/site"
import "./globals.css"

export const metadata: Metadata = {
  title: brand.title,
  description: brand.description,
  icons: { icon: "/icon.svg" },
  openGraph: { title: brand.openGraphTitle, description: brand.openGraphDescription, images: [brand.openGraphImage] },
}
export const viewport: Viewport = { themeColor: brand.themeColor }

/** Wraps every page with the skip link and the document body. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={brand.locale}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
