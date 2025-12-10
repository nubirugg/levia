"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🫂 REENGAGEMENT MODAL - Modal de Boas Vindas de Volta
 * ═══════════════════════════════════════════════════════════════════════════
 * Técnica: Ostracismo Positivo (Iceberg)
 * 
 * Quando a usuária volta após ausência, mostra mensagem compassiva.
 */

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Sparkles, X } from "lucide-react"
import { 
  getReengagementMessage, 
  checkStreakForgiveness,
  useStreakForgiveness,
  playSound,
  ReengagementMessage 
} from "@/lib/behavior-system"

interface ReengagementModalProps {
  userName?: string
  onClose: () => void
}

export function ReengagementModal({ userName, onClose }: ReengagementModalProps) {
  const [message, setMessage] = useState<ReengagementMessage | null>(null)
  const [streakForgiveness, setStreakForgiveness] = useState<{ shouldForgive: boolean; message: string } | null>(null)
  const [showForgiveness, setShowForgiveness] = useState(false)
  
  useEffect(() => {
    const reengagementMsg = getReengagementMessage()
    const forgiveness = checkStreakForgiveness()
    
    setMessage(reengagementMsg)
    setStreakForgiveness(forgiveness)
    
    if (reengagementMsg) {
      playSound('welcome')
    }
  }, [])
  
  const handleUseForgiveness = () => {
    useStreakForgiveness()
    playSound('unlock')
    setShowForgiveness(true)
  }
  
  // Se não tem mensagem, não mostrar modal
  if (!message) return null
  
  const displayName = userName || "linda"
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-purple-100 dark:border-purple-900"
        >
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
          
          {/* Emoji do tipo de mensagem */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.1 }}
            className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shadow-lg shadow-purple-500/30"
          >
            <span className="text-4xl">{message.emoji}</span>
          </motion.div>
          
          {/* Saudação */}
          <motion.h2
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-bold text-center text-foreground mb-2"
          >
            Oi, {displayName}! 💜
          </motion.h2>
          
          {/* Mensagem principal */}
          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center text-muted-foreground mb-6"
          >
            {message.message}
          </motion.p>
          
          {/* Perdão de Streak */}
          {streakForgiveness?.shouldForgive && !showForgiveness && (
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-4 mb-4 border border-amber-200 dark:border-amber-800"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center">
                  <span className="text-lg">🔥</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">Perdão de Streak</h4>
                  <p className="text-xs text-muted-foreground">Você tem 1 perdão por semana</p>
                </div>
              </div>
              <p className="text-sm text-foreground/80 mb-3">
                {streakForgiveness.message}
              </p>
              <button
                onClick={handleUseForgiveness}
                className="w-full py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium text-sm hover:from-amber-600 hover:to-orange-600 transition-colors"
              >
                Usar Perdão e Manter Streak 🔥
              </button>
            </motion.div>
          )}
          
          {/* Mensagem de sucesso do perdão */}
          {showForgiveness && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-4 mb-4 border border-emerald-200 dark:border-emerald-800 text-center"
            >
              <span className="text-2xl">✨</span>
              <p className="text-sm text-emerald-700 dark:text-emerald-300 font-medium mt-1">
                Streak preservado! Vamos em frente! 💪
              </p>
            </motion.div>
          )}
          
          {/* Botão principal */}
          <motion.button
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/30 hover:from-purple-600 hover:to-pink-600 transition-colors"
          >
            <Sparkles className="w-5 h-5" />
            Vamos Começar!
          </motion.button>
          
          {/* Mensagem secundária */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xs text-center text-muted-foreground mt-4"
          >
            Que tal começar com algo pequeno hoje? 🌱
          </motion.p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

/**
 * Toast de celebração para completar todos os hábitos
 */
interface CelebrationToastProps {
  message: string
  onClose: () => void
}

export function CelebrationToast({ message, onClose }: CelebrationToastProps) {
  useEffect(() => {
    playSound('celebration')
    
    const timer = setTimeout(() => {
      onClose()
    }, 4000)
    
    return () => clearTimeout(timer)
  }, [onClose])
  
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl shadow-purple-500/40"
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">🎉</span>
        <p className="font-semibold">{message}</p>
      </div>
    </motion.div>
  )
}

/**
 * Hook para gerenciar o modal de reengajamento
 */
export function useReengagement() {
  const [showModal, setShowModal] = useState(false)
  const [checked, setChecked] = useState(false)
  
  useEffect(() => {
    if (checked) return
    
    // Verificar na montagem do componente
    const message = getReengagementMessage()
    if (message) {
      setShowModal(true)
    }
    setChecked(true)
  }, [checked])
  
  return {
    showModal,
    closeModal: () => setShowModal(false)
  }
}

export default ReengagementModal
