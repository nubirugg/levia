"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 📋 DAILY MISSION - Missão do Dia (Estilo Fabulous)
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Componente que exibe a missão diária com:
 * - Carta motivacional (letter from future self)
 * - Instrução clara
 * - Ação interativa (timer, check, write, etc)
 * - Recompensa
 */

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Play, Check, Gift, ChevronRight, Heart, 
  Timer, Pencil, Wind, Volume2, X, Sparkles,
  Crown, Star, Lock
} from "lucide-react"
import { cn } from "@/lib/utils"
import { DailyMission as DailyMissionType, LunarPhase } from "@/lib/lunar-journey-system"
import confetti from "canvas-confetti"

interface DailyMissionProps {
  mission: DailyMissionType
  phase: LunarPhase
  isCompleted: boolean
  onComplete: () => void
  onViewLetter?: () => void
}

export function DailyMissionCard({
  mission,
  phase,
  isCompleted,
  onComplete,
  onViewLetter
}: DailyMissionProps) {
  const [showLetter, setShowLetter] = useState(false)
  const [showAction, setShowAction] = useState(false)
  const [actionCompleted, setActionCompleted] = useState(false)
  
  // Mostrar carta primeiro se for missão nova
  useEffect(() => {
    if (!isCompleted && mission.letter) {
      // Pequeno delay para mostrar carta
      const timer = setTimeout(() => setShowLetter(true), 500)
      return () => clearTimeout(timer)
    }
  }, [mission.id])

  const handleStartMission = () => {
    setShowLetter(false)
    setShowAction(true)
  }

  const handleActionComplete = () => {
    setActionCompleted(true)
    
    // Celebração!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ec4899', '#a855f7', '#f59e0b']
    })
    
    setTimeout(() => {
      onComplete()
      setShowAction(false)
    }, 1500)
  }

  if (isCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-emerald-500 rounded-xl flex items-center justify-center">
            <Check className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-emerald-300 font-bold">Missão Completa!</h3>
            <p className="text-emerald-400/70 text-sm">{mission.title}</p>
          </div>
          <div className="flex items-center gap-1 px-3 py-1.5 bg-amber-500/20 rounded-full">
            <Star className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm font-medium">+{mission.reward.pearls}</span>
          </div>
        </div>
        
        {mission.reward.badge && (
          <div className="mt-4 pt-4 border-t border-emerald-500/20">
            <div className="flex items-center gap-2 text-amber-300">
              <Crown className="w-4 h-4" />
              <span className="text-sm">Badge conquistada: {mission.reward.badge}</span>
            </div>
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <>
      {/* Card Principal */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "rounded-2xl p-6 border",
          "bg-gradient-to-br",
          phase.gradient,
          "border-white/20"
        )}
      >
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
            <span className="text-3xl">{mission.emoji}</span>
          </div>
          <div className="flex-1">
            <p className="text-white/60 text-xs uppercase tracking-wider mb-1">
              Missão do Dia {mission.day}
            </p>
            <h2 className="text-white font-bold text-lg">{mission.title}</h2>
            <p className="text-white/70 text-sm">{mission.subtitle}</p>
          </div>
        </div>
        
        {/* Description */}
        <p className="text-white/80 text-sm mb-4">{mission.description}</p>
        
        {/* Environment Tip */}
        {mission.environmentTip && (
          <div className="bg-white/10 rounded-xl p-3 mb-4">
            <p className="text-white/70 text-xs">
              💡 <span className="text-white/90">{mission.environmentTip}</span>
            </p>
          </div>
        )}
        
        {/* Action Button */}
        <button
          onClick={handleStartMission}
          className="w-full py-3 bg-white text-slate-900 font-semibold rounded-xl flex items-center justify-center gap-2"
        >
          <Play className="w-5 h-5" />
          Começar ({mission.duration})
        </button>
        
        {/* Reward Preview */}
        <div className="mt-4 pt-4 border-t border-white/20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <Gift className="w-4 h-4" />
            <span>Recompensa:</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-amber-200">
              <Star className="w-4 h-4" />
              <span className="font-medium">{mission.reward.pearls}</span>
            </div>
            {mission.reward.badge && (
              <div className="flex items-center gap-1 text-purple-200">
                <Crown className="w-4 h-4" />
                <span className="text-xs">Badge</span>
              </div>
            )}
          </div>
        </div>
        
        {/* Ver Carta */}
        {mission.letter && (
          <button
            onClick={() => setShowLetter(true)}
            className="mt-3 w-full py-2 text-white/60 text-sm flex items-center justify-center gap-2 hover:text-white/80"
          >
            <Heart className="w-4 h-4" />
            Ler carta motivacional
          </button>
        )}
      </motion.div>

      {/* Modal da Carta */}
      <AnimatePresence>
        {showLetter && mission.letter && (
          <LetterModal
            letter={mission.letter}
            phase={phase}
            onClose={() => setShowLetter(false)}
            onContinue={handleStartMission}
          />
        )}
      </AnimatePresence>

      {/* Modal da Ação */}
      <AnimatePresence>
        {showAction && (
          <ActionModal
            mission={mission}
            phase={phase}
            onComplete={handleActionComplete}
            onClose={() => setShowAction(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 💌 LETTER MODAL - Carta Motivacional
// ═══════════════════════════════════════════════════════════════════════════

interface LetterModalProps {
  letter: {
    title: string
    content: string
    signature: string
  }
  phase: LunarPhase
  onClose: () => void
  onContinue: () => void
}

function LetterModal({ letter, phase, onClose, onContinue }: LetterModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, rotateX: -10 }}
        animate={{ scale: 1, opacity: 1, rotateX: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-sm bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ perspective: 1000 }}
      >
        {/* Envelope Header */}
        <div className={cn(
          "p-4 bg-gradient-to-r",
          phase.gradient
        )}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-white" />
              <span className="text-white font-medium">{letter.title}</span>
            </div>
            <button onClick={onClose} className="p-1 rounded-full bg-white/20">
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
        
        {/* Letter Content */}
        <div className="p-6 space-y-4">
          <div 
            className="text-slate-700 text-sm leading-relaxed whitespace-pre-line font-serif"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {letter.content}
          </div>
          
          <div className="pt-4 text-right">
            <p className="text-slate-600 italic font-serif">{letter.signature}</p>
          </div>
        </div>
        
        {/* Action */}
        <div className="p-4 bg-white/50">
          <button
            onClick={onContinue}
            className={cn(
              "w-full py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2",
              "bg-gradient-to-r",
              phase.gradient
            )}
          >
            Começar Missão
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// ⚡ ACTION MODAL - Modal de Ação
// ═══════════════════════════════════════════════════════════════════════════

interface ActionModalProps {
  mission: DailyMissionType
  phase: LunarPhase
  onComplete: () => void
  onClose: () => void
}

function ActionModal({ mission, phase, onComplete, onClose }: ActionModalProps) {
  const [progress, setProgress] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const [text, setText] = useState("")
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const handleStart = () => {
    setIsActive(true)
    
    if (mission.action.type === 'timer' || mission.action.type === 'audio' || mission.action.type === 'breathe') {
      const duration = mission.action.timerSeconds || 60
      const startTime = Date.now()
      
      intervalRef.current = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000
        const progressPercent = Math.min((elapsed / duration) * 100, 100)
        setProgress(progressPercent)
        
        if (progressPercent >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          onComplete()
        }
      }, 100)
    }
  }

  const handleCheck = () => {
    setProgress(100)
    onComplete()
  }

  const handleSubmitText = () => {
    if (text.trim().length > 0) {
      // Salvar no localStorage (SSR-safe)
      if (typeof window !== 'undefined') {
        const key = `levia_journal_${mission.id}`
        localStorage.setItem(key, text)
      }
      onComplete()
    }
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const renderAction = () => {
    switch (mission.action.type) {
      case 'check':
        return (
          <div className="text-center space-y-6">
            <p className="text-white/80">{mission.instruction}</p>
            <button
              onClick={handleCheck}
              className="w-24 h-24 mx-auto rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center hover:bg-white/20 transition-all"
            >
              <Check className="w-12 h-12 text-white" />
            </button>
            <p className="text-white/50 text-sm">Toque para confirmar</p>
          </div>
        )
        
      case 'timer':
      case 'audio':
      case 'breathe':
        return (
          <div className="text-center space-y-6">
            <p className="text-white/80">{mission.instruction}</p>
            
            {/* Circular Progress */}
            <div className="relative w-40 h-40 mx-auto">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                  fill="none"
                />
                <motion.circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="white"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress / 100 }}
                  style={{ pathLength: progress / 100 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                {!isActive ? (
                  <button
                    onClick={handleStart}
                    className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center"
                  >
                    <Play className="w-10 h-10 text-white ml-1" />
                  </button>
                ) : (
                  <div className="text-center">
                    {mission.action.type === 'breathe' ? (
                      <Wind className="w-10 h-10 text-white mx-auto mb-1" />
                    ) : mission.action.type === 'audio' ? (
                      <Volume2 className="w-10 h-10 text-white mx-auto mb-1" />
                    ) : (
                      <Timer className="w-10 h-10 text-white mx-auto mb-1" />
                    )}
                    <span className="text-white font-bold">{Math.round(progress)}%</span>
                  </div>
                )}
              </div>
            </div>
            
            <p className="text-white/50 text-sm">
              {isActive ? "Continue..." : "Toque para começar"}
            </p>
          </div>
        )
        
      case 'write':
        return (
          <div className="space-y-4">
            <p className="text-white/80 text-center">{mission.instruction}</p>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Escreva aqui..."
              className="w-full h-32 bg-white/10 border border-white/20 rounded-xl p-4 text-white placeholder:text-white/40 resize-none focus:outline-none focus:border-white/40"
            />
            <button
              onClick={handleSubmitText}
              disabled={text.trim().length === 0}
              className={cn(
                "w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2",
                text.trim().length > 0
                  ? "bg-white text-slate-900"
                  : "bg-white/20 text-white/50 cursor-not-allowed"
              )}
            >
              <Pencil className="w-5 h-5" />
              Salvar
            </button>
          </div>
        )
        
      case 'navigate':
        return (
          <div className="text-center space-y-6">
            <p className="text-white/80">{mission.instruction}</p>
            <button
              onClick={handleCheck}
              className={cn(
                "px-8 py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 mx-auto",
                "bg-gradient-to-r",
                phase.gradient
              )}
            >
              <Sparkles className="w-5 h-5" />
              Explorar
            </button>
          </div>
        )
        
      default:
        return (
          <button
            onClick={handleCheck}
            className="w-full py-3 bg-white text-slate-900 rounded-xl font-semibold"
          >
            Completar
          </button>
        )
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-950 z-50 flex flex-col"
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <button
          onClick={onClose}
          className="p-2 rounded-full bg-white/10"
        >
          <X className="w-5 h-5 text-white" />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xl">{mission.emoji}</span>
          <span className="text-white font-medium">{mission.title}</span>
        </div>
        <div className="w-9" /> {/* Spacer */}
      </div>
      
      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          {renderAction()}
        </div>
      </div>
      
      {/* Footer */}
      <div className="p-4 text-center">
        <p className="text-white/40 text-sm">
          {mission.duration} • {mission.reward.pearls} pérolas
        </p>
      </div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎉 COMPLETION CELEBRATION
// ═══════════════════════════════════════════════════════════════════════════

interface CompletionCelebrationProps {
  mission: DailyMissionType
  onContinue: () => void
}

export function CompletionCelebration({ mission, onContinue }: CompletionCelebrationProps) {
  useEffect(() => {
    // Confetti explosion
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#ec4899', '#a855f7', '#f59e0b', '#10b981']
    })
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-slate-950 z-50 flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
        className="text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.4 }}
          className="w-24 h-24 bg-gradient-to-br from-amber-400 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <Crown className="w-12 h-12 text-white" />
        </motion.div>
        
        <h1 className="text-3xl font-bold text-white mb-2">Incrível! 🎉</h1>
        <p className="text-white/70 mb-6">{mission.title} completa!</p>
        
        {/* Rewards */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="px-4 py-2 bg-amber-500/20 rounded-xl flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-400" />
            <span className="text-amber-300 font-bold">+{mission.reward.pearls}</span>
          </div>
          {mission.reward.badge && (
            <div className="px-4 py-2 bg-purple-500/20 rounded-xl flex items-center gap-2">
              <Crown className="w-5 h-5 text-purple-400" />
              <span className="text-purple-300 text-sm">{mission.reward.badge}</span>
            </div>
          )}
        </div>
        
        <button
          onClick={onContinue}
          className="px-8 py-3 bg-white text-slate-900 font-semibold rounded-xl"
        >
          Continuar
        </button>
      </motion.div>
    </motion.div>
  )
}

export default DailyMissionCard
