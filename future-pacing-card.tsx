"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🔮 FUTURE PACING CARD - Mensagens de Visualização do Futuro
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * "Imagina você daqui 21 dias..."
 * Técnica de NLP que conecta o presente ao futuro desejado
 */

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, X, ChevronRight, MessageCircle } from "lucide-react"
import { getFuturePacingMessage, getSunkCostMessage, FuturePacingMessage } from "@/lib/yellow-priority-system"
import { getDaysSinceStart } from "@/lib/behavior-system"

interface FuturePacingCardProps {
  journeyDay?: number
  completedHabits?: number
  streak?: number
  onDismiss?: () => void
  variant?: 'full' | 'compact' | 'toast'
}

export function FuturePacingCard({ 
  journeyDay: propJourneyDay,
  completedHabits = 0,
  streak = 0,
  onDismiss,
  variant = 'full'
}: FuturePacingCardProps) {
  const [message, setMessage] = useState<FuturePacingMessage | null>(null)
  const [isVisible, setIsVisible] = useState(true)
  const [mounted, setMounted] = useState(false)
  
  const journeyDay = propJourneyDay ?? getDaysSinceStart()
  
  useEffect(() => {
    setMounted(true)
    
    // Verificar se já mostrou hoje
    const lastShown = localStorage.getItem('levia_future_pacing_shown')
    const today = new Date().toDateString()
    
    if (lastShown === today && variant === 'full') {
      setIsVisible(false)
      return
    }
    
    setMessage(getFuturePacingMessage(journeyDay))
    
    if (variant === 'full') {
      localStorage.setItem('levia_future_pacing_shown', today)
    }
  }, [journeyDay, variant])
  
  const handleDismiss = () => {
    setIsVisible(false)
    onDismiss?.()
  }
  
  if (!mounted || !message || !isVisible) return null
  
  // Variante Toast (notificação no topo)
  if (variant === 'toast') {
    return (
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        className="fixed top-4 left-4 right-4 z-50"
      >
        <div className="max-w-md mx-auto bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-4 shadow-2xl shadow-purple-500/30">
          <div className="flex items-start gap-3">
            <span className="text-2xl">{message.emoji}</span>
            <p className="flex-1 text-white text-sm leading-relaxed">
              {message.message}
            </p>
            <button 
              onClick={handleDismiss}
              className="p-1 rounded-full hover:bg-white/20"
            >
              <X className="w-4 h-4 text-white/70" />
            </button>
          </div>
        </div>
      </motion.div>
    )
  }
  
  // Variante Compacta
  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-3 rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20"
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">{message.emoji}</span>
          <p className="flex-1 text-white/80 text-sm line-clamp-2">
            {message.message}
          </p>
        </div>
      </motion.div>
    )
  }
  
  // Variante Full (card completo)
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 via-pink-900/30 to-violet-900/50 border border-purple-500/30 p-5"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10" />
      
      {/* Dismiss button */}
      <button 
        onClick={handleDismiss}
        className="absolute top-3 right-3 p-2 rounded-full hover:bg-white/10 transition-colors"
      >
        <X className="w-4 h-4 text-white/50" />
      </button>
      
      {/* Content */}
      <div className="relative">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="text-purple-200 text-xs font-medium uppercase tracking-wider">
              Lev.IA Inspira
            </h4>
            <p className="text-white/50 text-xs">Dia {journeyDay} da jornada</p>
          </div>
        </div>
        
        {/* Main message */}
        <div className="flex gap-3">
          <span className="text-3xl">{message.emoji}</span>
          <p className="text-white/90 leading-relaxed italic">
            "{message.message}"
          </p>
        </div>
        
        {/* Badge de tipo */}
        <div className="mt-4 flex items-center justify-between">
          <span className={`
            px-2 py-1 rounded-full text-xs font-medium
            ${message.type === 'visualization' ? 'bg-purple-500/20 text-purple-300' : ''}
            ${message.type === 'affirmation' ? 'bg-pink-500/20 text-pink-300' : ''}
            ${message.type === 'milestone' ? 'bg-amber-500/20 text-amber-300' : ''}
            ${message.type === 'encouragement' ? 'bg-emerald-500/20 text-emerald-300' : ''}
          `}>
            {message.type === 'visualization' && '🔮 Visualização'}
            {message.type === 'affirmation' && '💜 Afirmação'}
            {message.type === 'milestone' && '🏆 Milestone'}
            {message.type === 'encouragement' && '💪 Encorajamento'}
          </span>
          
          <button className="flex items-center gap-1 text-purple-300 text-sm hover:text-purple-200 transition-colors">
            <MessageCircle className="w-4 h-4" />
            Conversar com Lev.IA
          </button>
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Componente de Sunk Cost - para retenção
 */
interface SunkCostCardProps {
  journeyDay: number
  completedHabits: number
  streak: number
}

export function SunkCostCard({ journeyDay, completedHabits, streak }: SunkCostCardProps) {
  const message = getSunkCostMessage(journeyDay, completedHabits, streak)
  
  return (
    <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
      <div className="flex items-start gap-3">
        <span className="text-2xl">🔥</span>
        <div>
          <p className="text-amber-100/90 text-sm leading-relaxed">
            {message}
          </p>
          <div className="flex gap-4 mt-2 text-xs text-amber-300/70">
            <span>{journeyDay} dias</span>
            <span>•</span>
            <span>{streak} de streak</span>
            <span>•</span>
            <span>{completedHabits} hábitos</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Componente de Double Bind - duas opções, ambas levam à ação
 */
interface DoubleBind {
  question: string
  optionA: { label: string; emoji: string; action: string }
  optionB: { label: string; emoji: string; action: string }
}

interface DoubleBindCardProps {
  bind: DoubleBind
  onSelectA?: () => void
  onSelectB?: () => void
}

export function DoubleBindCard({ bind, onSelectA, onSelectB }: DoubleBindCardProps) {
  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
      <p className="text-white/80 text-sm mb-3 text-center">
        {bind.question}
      </p>
      
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onSelectA}
          className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 hover:border-purple-500/50 transition-all"
        >
          <span className="text-2xl block mb-1">{bind.optionA.emoji}</span>
          <span className="text-white text-sm">{bind.optionA.label}</span>
        </button>
        
        <button
          onClick={onSelectB}
          className="p-3 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 hover:border-amber-500/50 transition-all"
        >
          <span className="text-2xl block mb-1">{bind.optionB.emoji}</span>
          <span className="text-white text-sm">{bind.optionB.label}</span>
        </button>
      </div>
    </div>
  )
}

export default FuturePacingCard
