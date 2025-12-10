"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🆘 TUTORIAL S.O.S - Explica o botão de emergência
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Mostrado na primeira vez que usuária usa o app
 * Explica: O que é, quando usar, como funciona
 */

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Sparkles, MessageCircle, X, ChevronRight, Wind } from "lucide-react"
import { cn } from "@/lib/utils"

interface SOSTutorialProps {
  isOpen: boolean
  onClose: () => void
  onOpenSOS?: () => void
}

export function SOSTutorial({ isOpen, onClose, onOpenSOS }: SOSTutorialProps) {
  const [step, setStep] = useState(0)
  
  const steps = [
    {
      emoji: "🆘",
      title: "Conheça o Botão S.O.S",
      description: "Seu porto seguro para momentos difíceis. Quando a ansiedade apertar ou você precisar de apoio imediato.",
      highlight: "Sempre disponível na barra inferior"
    },
    {
      emoji: "🌬️",
      title: "Respiração Guiada",
      description: "Técnica de respiração 4-4-6 com frequência 528Hz para acalmar em 60 segundos.",
      highlight: "Inspire 4s • Segure 4s • Expire 6s"
    },
    {
      emoji: "💜",
      title: "Desabafe com a Lev.IA",
      description: "Precisa conversar? A Lev.IA está aqui para ouvir sem julgamentos. Desabafe, chore, fale o que precisar.",
      highlight: "Disponível 24 horas por dia"
    }
  ]
  
  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      // Marcar tutorial como visto
      localStorage.setItem('levia_sos_tutorial_seen', 'true')
      onClose()
    }
  }
  
  const handleSkip = () => {
    localStorage.setItem('levia_sos_tutorial_seen', 'true')
    onClose()
  }
  
  if (!isOpen) return null
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-sm bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl overflow-hidden border border-white/10"
        >
          {/* Header */}
          <div className="relative p-6 pb-0">
            <button
              onClick={handleSkip}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-4 h-4 text-white/60" />
            </button>
            
            {/* Progress dots */}
            <div className="flex justify-center gap-2 mb-6">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-2 h-2 rounded-full transition-colors",
                    i === step ? "bg-purple-500" : "bg-white/20"
                  )}
                />
              ))}
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6 pt-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center"
              >
                {/* Emoji/Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.1 }}
                  className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center"
                >
                  <span className="text-4xl">{steps[step].emoji}</span>
                </motion.div>
                
                {/* Title */}
                <h2 className="text-xl font-bold text-white mb-2">
                  {steps[step].title}
                </h2>
                
                {/* Description */}
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  {steps[step].description}
                </p>
                
                {/* Highlight */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-500/20 border border-purple-500/30">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-purple-300 text-sm font-medium">
                    {steps[step].highlight}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Actions */}
          <div className="p-6 pt-2">
            <button
              onClick={handleNext}
              className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl flex items-center justify-center gap-2"
            >
              {step < steps.length - 1 ? (
                <>
                  Próximo
                  <ChevronRight className="w-5 h-5" />
                </>
              ) : (
                <>
                  Entendi!
                  <Heart className="w-5 h-5" />
                </>
              )}
            </button>
            
            {step < steps.length - 1 && (
              <button
                onClick={handleSkip}
                className="w-full mt-2 py-2 text-white/40 text-sm hover:text-white/60 transition-colors"
              >
                Pular tutorial
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

/**
 * Hook para verificar se deve mostrar tutorial
 */
export function useSOSTutorial() {
  const [shouldShow, setShouldShow] = useState(false)
  
  useEffect(() => {
    const seen = localStorage.getItem('levia_sos_tutorial_seen')
    if (!seen) {
      // Mostrar após pequeno delay na primeira sessão
      setTimeout(() => setShouldShow(true), 3000)
    }
  }, [])
  
  const dismiss = () => {
    localStorage.setItem('levia_sos_tutorial_seen', 'true')
    setShouldShow(false)
  }
  
  return { shouldShow, dismiss }
}

// ═══════════════════════════════════════════════════════════════════════════
// SOS MODAL ATUALIZADO - Com botão "Desabafar com Lev.IA"
// ═══════════════════════════════════════════════════════════════════════════

interface SOSModalProps {
  isOpen: boolean
  onClose: () => void
  onOpenChat?: () => void
}

export function SOSModal({ isOpen, onClose, onOpenChat }: SOSModalProps) {
  const [phase, setPhase] = useState<"menu" | "breathing" | "complete">("menu")
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const [cycles, setCycles] = useState(0)
  const [isBreathing, setIsBreathing] = useState(false)
  
  const targetCycles = 3
  
  // Configuração das fases de respiração
  const breathConfig = {
    inhale: { duration: 4000, label: "Inspire", instruction: "Pelo nariz, devagar..." },
    hold: { duration: 4000, label: "Segure", instruction: "Mantenha o ar..." },
    exhale: { duration: 6000, label: "Expire", instruction: "Pela boca, suavemente..." },
  }
  
  // Reset ao abrir
  useEffect(() => {
    if (isOpen) {
      setPhase("menu")
      setCycles(0)
      setBreathPhase("inhale")
      setIsBreathing(false)
    }
  }, [isOpen])
  
  // Ciclo de respiração
  useEffect(() => {
    if (!isBreathing || phase !== "breathing") return
    
    const timer = setTimeout(() => {
      if (breathPhase === "inhale") {
        setBreathPhase("hold")
      } else if (breathPhase === "hold") {
        setBreathPhase("exhale")
      } else {
        const newCycles = cycles + 1
        setCycles(newCycles)
        
        if (newCycles >= targetCycles) {
          setPhase("complete")
          setIsBreathing(false)
        } else {
          setBreathPhase("inhale")
        }
      }
    }, breathConfig[breathPhase].duration)
    
    return () => clearTimeout(timer)
  }, [breathPhase, isBreathing, cycles, phase])
  
  const startBreathing = () => {
    setPhase("breathing")
    setIsBreathing(true)
    setCycles(0)
    setBreathPhase("inhale")
  }
  
  const handleOpenChat = () => {
    // Passar contexto de emergência para o chat
    if (typeof window !== 'undefined') {
      localStorage.setItem('levia_chat_context', JSON.stringify({
        source: 'sos',
        mood: 'distressed',
        timestamp: new Date().toISOString()
      }))
    }
    onClose()
    onOpenChat?.()
  }
  
  if (!isOpen) return null
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 z-10"
        >
          <X className="w-5 h-5 text-white/60" />
        </button>
        
        <div className="w-full max-w-md px-6">
          {/* MENU INICIAL */}
          {phase === "menu" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              {/* Header */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Heart className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-2">
                Você está segura aqui
              </h2>
              <p className="text-white/60 mb-8">
                O que você precisa agora?
              </p>
              
              {/* Options */}
              <div className="space-y-3">
                {/* Respiração */}
                <button
                  onClick={startBreathing}
                  className="w-full p-4 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-teal-500/20 border border-cyan-500/30 hover:border-cyan-500/50 transition-all flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/30 flex items-center justify-center">
                    <Wind className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">Respire Comigo</p>
                    <p className="text-white/50 text-sm">Técnica 4-4-6 para acalmar</p>
                  </div>
                </button>
                
                {/* Desabafar */}
                <button
                  onClick={handleOpenChat}
                  className="w-full p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 hover:border-purple-500/50 transition-all flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/30 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">Desabafar com Lev.IA</p>
                    <p className="text-white/50 text-sm">Estou aqui para ouvir você 💜</p>
                  </div>
                </button>
              </div>
              
              {/* Reassurance */}
              <p className="mt-8 text-white/40 text-sm">
                Este momento vai passar. Respire. 💜
              </p>
            </motion.div>
          )}
          
          {/* RESPIRAÇÃO */}
          {phase === "breathing" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              {/* Audio indicator */}
              <div className="flex items-center justify-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/10 w-fit mx-auto">
                <span className="text-white/60 text-sm">▶</span>
                <span className="text-white/60 text-sm">♪ 528Hz</span>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-2">
                Respire Comigo
              </h2>
              <p className="text-white/60 mb-8">
                Siga o ritmo do círculo
              </p>
              
              {/* Breathing Circle */}
              <div className="relative w-64 h-64 mx-auto mb-8">
                {/* Glow effect */}
                <motion.div
                  animate={{
                    scale: breathPhase === "exhale" ? 1 : 1.3,
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{
                    scale: { duration: breathConfig[breathPhase].duration / 1000, ease: "easeInOut" },
                    opacity: { duration: 2, repeat: Infinity }
                  }}
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 blur-xl"
                />
                
                {/* Main circle */}
                <motion.div
                  animate={{
                    scale: breathPhase === "exhale" ? 1 : 1.3
                  }}
                  transition={{
                    duration: breathConfig[breathPhase].duration / 1000,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-4 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center"
                >
                  <Heart className="w-16 h-16 text-white/80" />
                </motion.div>
              </div>
              
              {/* Instructions */}
              <motion.div
                key={breathPhase}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-3xl font-bold text-white mb-2">
                  {breathConfig[breathPhase].label}
                </h3>
                <p className="text-white/60">
                  {breathConfig[breathPhase].instruction}
                </p>
              </motion.div>
              
              {/* Progress */}
              <div className="flex items-center justify-center gap-2 mt-8">
                {[...Array(targetCycles)].map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-3 h-3 rounded-full transition-colors",
                      i < cycles ? "bg-purple-400" : "bg-white/20"
                    )}
                  />
                ))}
              </div>
              <p className="text-white/40 text-sm mt-2">
                {cycles} de {targetCycles} ciclos
              </p>
            </motion.div>
          )}
          
          {/* COMPLETE */}
          {phase === "complete" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center"
              >
                <Sparkles className="w-12 h-12 text-white" />
              </motion.div>
              
              <h2 className="text-2xl font-bold text-white mb-2">
                Você conseguiu! 💜
              </h2>
              <p className="text-white/60 mb-8">
                Você está segura. Este momento vai passar. Respire.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={onClose}
                  className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl"
                >
                  Continuar
                </button>
                
                <button
                  onClick={handleOpenChat}
                  className="w-full py-3 bg-white/10 text-white/80 font-medium rounded-2xl hover:bg-white/20 transition-colors"
                >
                  Ainda preciso conversar
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default SOSModal
