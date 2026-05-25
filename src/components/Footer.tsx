"use client"

import { useTranslations } from "next-intl"

export default function Footer() {
  const t = useTranslations("contact")

  return (
    <footer className="border-t border-dark-border/50 glass rounded-t-3xl">
      <div className="max-w-6xl mx-auto px-6 py-8 text-center">
        <p className="text-sm text-text-secondary">
          © {new Date().getFullYear()} Elarbi Bennani. {t("copyright")}.
        </p>
      </div>
    </footer>
  )
}
