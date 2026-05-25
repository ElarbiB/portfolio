"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useRef } from "react"
import { useInView } from "framer-motion"
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"

export default function Contact() {
  const t = useTranslations("contact")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const links = [
    {
      icon: Mail,
      label: "Email",
      value: "elarbibennani@gmail.com",
      href: "mailto:elarbibennani@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+212 707 771 795",
      href: "tel:+212707771795",
    },
    {
      icon: MapPin,
      label: "Location",
      value: t("location"),
      href: null,
    },
  ]

  const socials = [
    { icon: Github, href: "https://github.com/ElarbiB", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/elarbi-bennani-5718a0216",
      label: "LinkedIn",
    },
  ]

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/[0.02] to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-primary/3 rounded-full blur-3xl animate-pulse-glow" />

      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent"
        >
          {t("title")}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-text-secondary mb-12"
        >
          {t("subtitle")}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            {links.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-accent-primary">
                  <link.icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-text-secondary">{link.label}</p>
                  {link.href ? (
                    <a
                      href={link.href}
                      className="text-text-primary hover:text-accent-primary transition-colors"
                    >
                      {link.value}
                    </a>
                  ) : (
                    <span className="text-text-primary">{link.value}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col gap-4"
          >
            <p className="text-text-secondary text-sm mb-2">Réseaux sociaux</p>
            <div className="flex gap-4">
              {socials.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-13 h-13 p-3 rounded-xl glass-card flex items-center justify-center text-text-secondary hover:text-accent-primary transition-all"
                >
                  <social.icon size={22} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
