"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { LeviaLogo } from "@/components/levia-logo"
import { Sparkles, Heart, MessageCircle, Shield, X } from "lucide-react"

interface LeviaIntroModalProps {
  isOpen: boolean
  onClose: () => void
  onContinue: () => void
}

export function LeviaIntroModal({ isOpen, onClose, onContinue }: LeviaIntroModalProps) {
  const [hasSeenIntro, setHasSeenIntro] = useState(false)

  useEffect(() => {
    const seen = localStorage.getItem("levia_intro_seen")
    if (seen === "true") {
      setHasSeenIntro(true)
    }
  }, [])

  const handleContinue = () => {
    localStorage.setItem("levia_intro_seen", "true")
    setHasSeenIntro(true)
    onContinue()
  }

  // Se já viu a intro, não mostra o modal
  if (hasSeenIntro && isOpen) {
    onContinue()
    return null
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-purple-500/20"
          >
            {/* Decorative background */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-b from-purple-500/20 to-transparent rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-amber-500/10 to-transparent rounded-full blur-2xl" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-rose-500/10 to-transparent rounded-full blur-2xl" />
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Fechar" className="absolute top-4 right-4 p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="relative z-10 p-6 pt-8 text-center">
              {/* Logo with glow */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", damping: 15 }}
                className="flex justify-center mb-6"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full blur-xl opacity-50 animate-pulse" />
                  <LeviaLogo size={80} showGlow />
                </div>
              </motion.div>

              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-white mb-2">
                  Conheça a <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">Lev.IA</span>
                </h2>
                <p className="text-purple-200/80 text-sm">
                  Sua companheira de autocuidado, disponível 24h
                </p>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 space-y-3"
              >
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-white text-sm font-medium">Apoio nos momentos difíceis</p>
                    <p className="text-purple-300/70 text-xs">Sempre pronta para te ouvir e acolher</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-white text-sm font-medium">Conselheira inteligente</p>
                    <p className="text-purple-300/70 text-xs">Desenvolvida com IA para entender você</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-white text-sm font-medium">Amiga para conversar</p>
                    <p className="text-purple-300/70 text-xs">De desabafos a papos leves, sem julgamentos</p>
                  </div>
                </div>
              </motion.div>

              {/* Privacy note */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 flex items-center justify-center gap-2 text-purple-300/60 text-xs"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Suas conversas são privadas e seguras</span>
              </motion.div>

              {/* CTA Button */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleContinue}
                className="mt-6 w-full py-4 bg-gradient-to-r from-amber-500 via-rose-500 to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all"
              >
                Começar Conversa 💜
              </motion.button>

              <p className="mt-3 text-purple-300/50 text-xs">
                Toque para conhecer sua nova companheira
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Hook para usar o modal facilmente
export function useLeviaIntro() {
  const [showIntro, setShowIntro] = useState(false)
  const [shouldOpenChat, setShouldOpenChat] = useState(false)

  const openLeviaWithIntro = () => {
    const hasSeenIntro = localStorage.getItem("levia_intro_seen") === "true"
    if (hasSeenIntro) {
      setShouldOpenChat(true)
    } else {
      setShowIntro(true)
    }
  }

  const closeIntro = () => {
    setShowIntro(false)
  }

  const continueToChat = () => {
    setShowIntro(false)
    setShouldOpenChat(true)
  }

  const resetChatState = () => {
    setShouldOpenChat(false)
  }

  return {
    showIntro,
    shouldOpenChat,
    openLeviaWithIntro,
    closeIntro,
    continueToChat,
    resetChatState,
  }
}
