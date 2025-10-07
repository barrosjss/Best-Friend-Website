import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { HamburgerMenu } from "@/components/ui/hamburger-menu"

const geist = GeistSans

export const metadata: Metadata = {
  title: "Jesús Barros | Desarrollador Full Stack",
  description: "Portafolio personal de Jesús Barros, desarrollador Full Stack especializado en transformación digital.",
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${geist.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="fixed top-6 right-6 z-50 lg:hidden">
            <HamburgerMenu />
          </div>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
