"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, FileText, Download, Eye, Loader2 } from "lucide-react"

export default function ReportModal({
  isOpen,
  onClose,
  file,
  title,
}: {
  isOpen: boolean
  onClose: () => void
  file?: string
  title?: string
}) {
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading")
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const checkRef = useRef(false)

  useEffect(() => {
    if (!isOpen || !file || checkRef.current) return
    checkRef.current = true
    setState("loading")

    fetch(file, { method: "HEAD" })
      .then((res) => {
        if (res.ok) {
          setState("ready")
        } else {
          setState("missing")
        }
      })
      .catch(() => setState("missing"))
  }, [isOpen, file])

  useEffect(() => {
    if (!isOpen) {
      checkRef.current = false
      setState("loading")
    }
  }, [isOpen])

  const handleDownload = useCallback(() => {
    if (!file) return
    const a = document.createElement("a")
    a.href = file
    a.download = title ? `${title}.pdf` : "rapport.pdf"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }, [file, title])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            transition={{ type: "spring", duration: 0.6, bounce: 0.3 }}
            className="relative w-full max-w-5xl glass rounded-2xl overflow-hidden max-h-[90vh] flex flex-col shadow-2xl shadow-accent-primary/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-dark-border shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center shadow-lg shadow-accent-primary/20">
                  <FileText size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-text-primary font-semibold text-lg">
                    {title || "Rapport"}
                  </h3>
                  <p className="text-xs text-text-secondary">
                    {state === "ready"
                      ? "Document PDF"
                      : state === "missing"
                      ? "Non disponible"
                      : "Chargement..."}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {file && state === "ready" && (
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl bg-accent-primary/10 text-accent-primary hover:bg-accent-primary/20 transition-all"
                  >
                    <Download size={16} />
                    <span className="hidden sm:inline">Télécharger</span>
                  </button>
                )}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2.5 rounded-xl text-text-secondary hover:text-text-primary hover:bg-dark-border transition-all"
                >
                  <X size={20} />
                </motion.button>
              </div>
            </div>

            <div className="flex-1 bg-dark-border/10 relative min-h-[65vh]">
              {state === "loading" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-dark-border/50 flex items-center justify-center mx-auto mb-4">
                      <Loader2 size={32} className="animate-spin text-accent-primary" />
                    </div>
                    <p className="text-text-secondary">Vérification du fichier...</p>
                  </div>
                </div>
              )}

              {state === "ready" && file && (
                <iframe
                  ref={iframeRef}
                  src={file}
                  className="w-full h-[75vh] bg-white"
                  title={title}
                />
              )}

              {state === "missing" && (
                <div className="flex items-center justify-center h-full p-8">
                  <div className="text-center max-w-sm">
                    <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 flex items-center justify-center mx-auto mb-6">
                      <Eye size={40} className="text-accent-primary/60" />
                    </div>
                    <h4 className="text-xl font-semibold text-text-primary mb-3">
                      Rapport en préparation
                    </h4>
                    <p className="text-text-secondary leading-relaxed mb-8">
                      Le rapport détaillé de ce projet sera mis en ligne prochainement.
                      Revenez bientôt ou téléchargez-le dès sa publication.
                    </p>
                    {file && (
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                        <button
                          onClick={handleDownload}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-medium hover:shadow-lg hover:shadow-accent-primary/25 transition-all duration-300"
                        >
                          <Download size={18} />
                          Télécharger
                        </button>
                        <button
                          onClick={onClose}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-dark-border text-text-secondary hover:text-text-primary transition-all"
                        >
                          Fermer
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
