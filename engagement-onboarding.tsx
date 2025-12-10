"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🚀 ENGAGEMENT ONBOARDING - Esteira de Engajamento (Fabulous/Me+ Style)
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Mostrado imediatamente após assinatura premium
 * Objetivo: Criar primeiro micro-hábito e primeira vitória
 * 
 * FLUXO:
 * 1. Boas-vindas celebratórias
 * 2. Escolha do primeiro ritual (micro, fácil de completar)
 * 3. Configuração do horário (criar implementação intention)
 * 4. Preview do que vem por aí (antecipação)
 * 5. Primeiro conteúdo do dia (ebook do dia 1)
 * 6. Tutorial S.O.S
 */

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Sparkles, Heart, Clock, Book, ChevronRight, Check, 
  Coffee, Moon, Sun, Droplets, Wind, Smile, Flame,
  Gift, Lock, Crown
} from "lucide-react"
import { cn } from "@/lib/utils"
import confetti from "canvas-confetti"
import { playSound } from "@/lib/behavior-system"
import { DRIP_EBOOKS, DRIP_FREQUENCIES, getUnlockedEbooks } from "@/lib/drip-content-system"

interface EngagementOnboardingProps {
  userName?: string
  onComplete: () => void
  onOpenEbook?: (ebookId: string) => void
}

// Micro-rituais fáceis de completar
const STARTER_RITUALS = [
  {
    id: "agua",
    emoji: "💧",
    name: "Beber água ao acordar",
    duration: "1 min",
    description: "Um copo de água logo ao acordar",
    benefit: "Hidrata e desperta o corpo",
    time: "morning"
  },
  {
    id: "respiracao",
    emoji: "🌬️",
    name: "3 respirações profundas",
    duration: "1 min",
    description: "Inspire, segure, expire",
    benefit: "Acalma e centra a mente",
    time: "morning"
  },
  {
    id: "gratidao",
    emoji: "💜",
    name: "1 gratidão do dia",
    duration: "1 min",
    description: "Pense em uma coisa boa",
    benefit: "Mentalidade positiva",
    time: "morning"
  },
  {
    id: "espreguicar",
    emoji: "🧘‍♀️",
    name: "Espreguiçar na cama",
    duration: "2 min",
    description: "Alongue braços e pernas",
    benefit: "Ativa a circulação",
    time: "morning"
  }
]

// Horários disponíveis
const TIME_OPTIONS = [
  { id: "6am", label: "6:00", period: "Madrugadora" },
  { id: "7am", label: "7:00", period: "Cedo" },
  { id: "8am", label: "8:00", period: "Tranquilo" },
  { id: "9am", label: "9:00", period: "Relaxado" },
  { id: "custom", label: "Outro", period: "Seu horário" }
]

export function EngagementOnboarding({ 
  userName = "linda", 
  onComplete,
  onOpenEbook 
}: EngagementOnboardingProps) {
  const [step, setStep] = useState(0)
  const [selectedRitual, setSelectedRitual] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(true)
  
  const totalSteps = 6
  
  // Confetti no step de boas-vindas
  useEffect(() => {
    if (step === 0) {
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#a855f7', '#ec4899', '#f59e0b']
        })
        playSound('celebration')
      }, 500)
    }
  }, [step])
  
  const handleNext = () => {
    if (step < totalSteps - 1) {
      playSound('unlock')
      setStep(step + 1)
    } else {
      handleComplete()
    }
  }
  
  const handleComplete = () => {
    // Salvar configurações
    if (selectedRitual) {
      const ritual = STARTER_RITUALS.find(r => r.id === selectedRitual)
      if (ritual) {
        const habits = JSON.parse(localStorage.getItem('levia_habits') || '[]')
        habits.push({
          id: `habit_${Date.now()}`,
          name: ritual.name,
          emoji: ritual.emoji,
          duration: 1,
          frequency: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
          completedDates: [],
          createdAt: new Date().toISOString()
        })
        localStorage.setItem('levia_habits', JSON.stringify(habits))
      }
    }
    
    if (selectedTime) {
      localStorage.setItem('levia_ritual_time', selectedTime)
    }
    
    // Marcar como completo
    localStorage.setItem('levia_engagement_onboarding_done', 'true')
    
    playSound('celebration')
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 }
    })
    
    setTimeout(() => {
      setIsVisible(false)
      onComplete()
    }, 1000)
  }
  
  const handleSelectRitual = (id: string) => {
    setSelectedRitual(id)
    playSound('check')
  }
  
  if (!isVisible) return null
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-950 z-50 overflow-y-auto"
      >
        <div className="min-h-screen flex flex-col items-center justify-center p-6">
          
          {/* Progress Bar */}
          <div className="fixed top-0 left-0 right-0 h-1 bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
              initial={{ width: 0 }}
              animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          
          <div className="w-full max-w-md">
            <AnimatePresence mode="wait">
              
              {/* STEP 0: BOAS-VINDAS */}
              {step === 0 && (
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.3 }}
                    className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center"
                  >
                    <Crown className="w-12 h-12 text-white" />
                  </motion.div>
                  
                  <h1 className="text-3xl font-bold text-white mb-3">
                    Bem-vinda, {userName}! 🎉
                  </h1>
                  
                  <p className="text-slate-400 text-lg mb-8">
                    Sua jornada de transformação começa agora
                  </p>
                  
                  <div className="bg-slate-800/80 rounded-2xl p-6 mb-8 border border-slate-700">
                    <p className="text-slate-200 italic">
                      "Não existe jornada de mil quilômetros que não comece com um único passo."
                    </p>
                    <p className="text-purple-400 text-sm mt-2">— Lao Tsé</p>
                  </div>
                  
                  <button
                    onClick={handleNext}
                    className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl flex items-center justify-center gap-2"
                  >
                    Começar Minha Jornada
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
              
              {/* STEP 1: ESCOLHER PRIMEIRO RITUAL */}
              {step === 1 && (
                <motion.div
                  key="ritual"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="text-center mb-6">
                    <span className="text-4xl mb-4 block">🌱</span>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      Seu Primeiro Ritual
                    </h2>
                    <p className="text-slate-400">
                      Comece pequeno. Um minuto por dia já transforma.
                    </p>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    {STARTER_RITUALS.map((ritual) => (
                      <button
                        key={ritual.id}
                        onClick={() => handleSelectRitual(ritual.id)}
                        className={cn(
                          "w-full p-4 rounded-2xl border transition-all flex items-center gap-4",
                          selectedRitual === ritual.id
                            ? "bg-purple-900/50 border-purple-500/70"
                            : "bg-slate-800/80 border-slate-700 hover:bg-slate-800"
                        )}
                      >
                        <span className="text-3xl">{ritual.emoji}</span>
                        <div className="flex-1 text-left">
                          <p className="text-white font-medium">{ritual.name}</p>
                          <p className="text-slate-400 text-sm">{ritual.benefit}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-purple-400 text-sm font-medium">{ritual.duration}</p>
                          {selectedRitual === ritual.id && (
                            <Check className="w-5 h-5 text-purple-400 mt-1" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                  
                  <button
                    onClick={handleNext}
                    disabled={!selectedRitual}
                    className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Escolher Este
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
              
              {/* STEP 2: ESCOLHER HORÁRIO */}
              {step === 2 && (
                <motion.div
                  key="time"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="text-center mb-6">
                    <span className="text-4xl mb-4 block">⏰</span>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      Quando você acorda?
                    </h2>
                    <p className="text-white/60">
                      Vamos criar seu ritual matinal
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {TIME_OPTIONS.map((time) => (
                      <button
                        key={time.id}
                        onClick={() => {
                          setSelectedTime(time.id)
                          playSound('check')
                        }}
                        className={cn(
                          "p-4 rounded-2xl border transition-all text-center",
                          selectedTime === time.id
                            ? "bg-purple-500/20 border-purple-500/50"
                            : "bg-white/5 border-white/10 hover:bg-white/10"
                        )}
                      >
                        <p className="text-white font-bold text-lg">{time.label}</p>
                        <p className="text-white/50 text-xs">{time.period}</p>
                      </button>
                    ))}
                  </div>
                  
                  {selectedRitual && selectedTime && (
                    <div className="bg-purple-500/10 rounded-2xl p-4 mb-6 border border-purple-500/20">
                      <p className="text-purple-300 text-sm">
                        ✨ Seu ritual: <strong>{STARTER_RITUALS.find(r => r.id === selectedRitual)?.name}</strong>
                      </p>
                      <p className="text-white/50 text-sm mt-1">
                        Às {TIME_OPTIONS.find(t => t.id === selectedTime)?.label} da manhã
                      </p>
                    </div>
                  )}
                  
                  <button
                    onClick={handleNext}
                    disabled={!selectedTime}
                    className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Confirmar Horário
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
              
              {/* STEP 3: PREVIEW DO QUE VEM */}
              {step === 3 && (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="text-center mb-6">
                    <span className="text-4xl mb-4 block">🗓️</span>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      Sua Jornada de 21 Dias
                    </h2>
                    <p className="text-white/60">
                      Novo conteúdo liberado a cada dia
                    </p>
                  </div>
                  
                  {/* Preview dos primeiros dias */}
                  <div className="space-y-3 mb-6">
                    {DRIP_EBOOKS.slice(0, 5).map((ebook, i) => (
                      <div
                        key={ebook.id}
                        className={cn(
                          "p-4 rounded-2xl border flex items-center gap-4",
                          i === 0 
                            ? "bg-purple-500/20 border-purple-500/30" 
                            : "bg-white/5 border-white/10 opacity-60"
                        )}
                      >
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center",
                          i === 0 ? "bg-purple-500" : "bg-white/10"
                        )}>
                          {i === 0 ? (
                            <span className="text-2xl">{ebook.coverEmoji}</span>
                          ) : (
                            <Lock className="w-5 h-5 text-white/40" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium text-sm">
                            Dia {ebook.unlockDay}: {ebook.title}
                          </p>
                          <p className="text-white/50 text-xs">{ebook.readingTime} de leitura</p>
                        </div>
                        {i === 0 && (
                          <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
                            Hoje!
                          </span>
                        )}
                      </div>
                    ))}
                    
                    <div className="text-center text-white/40 text-sm py-2">
                      + {DRIP_EBOOKS.length - 5} conteúdos exclusivos...
                    </div>
                  </div>
                  
                  <button
                    onClick={handleNext}
                    className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl flex items-center justify-center gap-2"
                  >
                    Ver Meu Primeiro Conteúdo
                    <Gift className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
              
              {/* STEP 4: PRIMEIRO EBOOK */}
              {step === 4 && (
                <motion.div
                  key="ebook"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="text-center mb-6">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring" }}
                      className="text-5xl mb-4 block"
                    >
                      🎁
                    </motion.span>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      Seu Primeiro Presente!
                    </h2>
                    <p className="text-white/60">
                      Um e-book exclusivo para começar
                    </p>
                  </div>
                  
                  {/* Ebook Card */}
                  <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-3xl p-6 border border-amber-500/30 mb-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                        <span className="text-3xl">{DRIP_EBOOKS[0].coverEmoji}</span>
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">
                          {DRIP_EBOOKS[0].title}
                        </h3>
                        <p className="text-white/60 text-sm">
                          {DRIP_EBOOKS[0].subtitle}
                        </p>
                      </div>
                    </div>
                    
                    <p className="text-white/70 text-sm mb-4">
                      {DRIP_EBOOKS[0].description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1 text-amber-400">
                        <Book className="w-4 h-4" />
                        {DRIP_EBOOKS[0].pages} páginas
                      </span>
                      <span className="flex items-center gap-1 text-amber-400">
                        <Clock className="w-4 h-4" />
                        {DRIP_EBOOKS[0].readingTime}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        onOpenEbook?.(DRIP_EBOOKS[0].id)
                        handleNext()
                      }}
                      className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-2xl flex items-center justify-center gap-2"
                    >
                      Ler Agora
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    
                    <button
                      onClick={handleNext}
                      className="w-full py-3 text-white/50 text-sm hover:text-white/70 transition-colors"
                    >
                      Ler depois
                    </button>
                  </div>
                </motion.div>
              )}
              
              {/* STEP 5: TUTORIAL S.O.S */}
              {step === 5 && (
                <motion.div
                  key="sos"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <span className="text-4xl">🆘</span>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      Seu Porto Seguro
                    </h2>
                    <p className="text-white/60">
                      O botão S.O.S está sempre disponível
                    </p>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                          <Wind className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium">Respiração Guiada</p>
                          <p className="text-white/50 text-sm">Acalme em 60 segundos</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                          <Heart className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium">Desabafe com Lev.IA</p>
                          <p className="text-white/50 text-sm">Estou aqui 24h para ouvir você</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-purple-500/10 rounded-2xl p-4 mb-6 border border-purple-500/20 text-center">
                    <p className="text-purple-300 text-sm">
                      💜 Encontre o S.O.S na barra inferior do app
                    </p>
                  </div>
                  
                  <button
                    onClick={handleComplete}
                    className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl flex items-center justify-center gap-2"
                  >
                    Começar Minha Jornada!
                    <Sparkles className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
              
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

/**
 * Hook para verificar se deve mostrar engagement onboarding
 */
export function useEngagementOnboarding() {
  const [shouldShow, setShouldShow] = useState(false)
  
  useEffect(() => {
    // Verificar se já completou e se é usuário novo
    const completed = localStorage.getItem('levia_engagement_onboarding_done')
    const hasCompletedOnboarding = localStorage.getItem('levia_onboarding_complete')
    
    // Mostrar se: completou onboarding principal MAS não completou engagement
    if (hasCompletedOnboarding && !completed) {
      setShouldShow(true)
    }
  }, [])
  
  const dismiss = () => {
    localStorage.setItem('levia_engagement_onboarding_done', 'true')
    setShouldShow(false)
  }
  
  return { shouldShow, dismiss }
}

export default EngagementOnboarding
