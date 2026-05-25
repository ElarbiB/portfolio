import type { Metadata } from "next"
import { NextIntlClientProvider } from "next-intl"
import { getMessages } from "next-intl/server"
import "../globals.css"

export const metadata: Metadata = {
  title: "Elarbi Bennani | Full-Stack & AI Engineer",
  description:
    "Portfolio d'Elarbi Bennani — Ingénieur Full-Stack & Intelligence Artificielle Appliquée",
}

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const messages = await getMessages()

  return (
    <html lang="fr" className="dark">
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
