import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { AuthProvider } from "@/components/auth-provider"
import { Providers } from "@/components/providers"
import "./globals.css"

export const metadata: Metadata = {
  title: "Lévia - Seu Santuário de Autocuidado",
  description: "Construa hábitos leves e cuide de você com carinho. Rotinas personalizadas, check-ins emocionais e muito mais.",
  keywords: ["hábitos", "rotinas", "autocuidado", "bem-estar", "saúde mental", "meditação", "mindfulness"],
  authors: [{ name: "Lévia" }],
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 10,
  userScalable: true,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0612" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html 
      lang="pt-BR" 
      suppressHydrationWarning
      className="dark"
    >
      <head>
        {/* Preconnect para recursos externos */}
        <link rel="preconnect" href="https://ownfdojwikvjeyvoircn.supabase.co" />
        <link rel="dns-prefetch" href="https://ownfdojwikvjeyvoircn.supabase.co" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Fonts - Caveat para assinaturas */}
        <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&display=swap" rel="stylesheet" />
        
        {/* PWA manifest */}
        <link rel="manifest" href="/manifest.json" />
        
        {/* Inline critical CSS para evitar FOUC */}
        <style dangerouslySetInnerHTML={{ __html: `
          html, body {
            background: #0a0612;
            color: white;
            min-height: 100vh;
          }
          
          /* Loading state - mostra skeleton enquanto JS carrega */
          .loading-skeleton {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: .5; }
          }
        `}} />
      </head>
      <body className="font-sans antialiased overflow-x-hidden bg-[#0a0612] text-white">
        <AuthProvider>
          <Providers>
            {children}
          </Providers>
        </AuthProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
