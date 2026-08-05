import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import type { Metadata } from "next"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "JI Construction | BTP & Bungalows Modernes",
  description:
    "Entreprise premium de BTP et conception de bungalows modernes sur-mesure. Découvrez nos projets et obtenez un devis gratuit.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body className="flex min-h-screen flex-col justify-between bg-white text-neutral-900">
        <ThemeProvider>
          <Navbar />
          <main className="w-full flex-1 pt-16 md:pt-0">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
