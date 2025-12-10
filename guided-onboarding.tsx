'use client'

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🌟 GUIDED ONBOARDING - Tutorial Inicial Premium
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Esteira de engajamento para novos usuários:
 * 1. "Conheça seu novo lar" → Lev.IA
 * 2. Mensagem de boas-vindas criativa
 * 3. "Abra seu presente" → Ebook gratuito
 * 4. Criação guiada do primeiro hábito (Beba água)
 * 5. Check-in de sentimento → Frequência adequada
 * 6. Gratificação por completar
 */

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, Gift, Heart, Music, Droplets, Check,
  ChevronRight, X, BookOpen, MessageCircle, Star,
  Smile, Frown, Meh, Zap, Moon, Crown
} from 'lucide-react'

// ============================================
// SISTEMA DE SONS PREMIUM
// ============================================

export const sounds = {
  pop: () => {
    if (typeof window === 'undefined') return
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.setValueAtTime(880, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.1)
      gain.gain.setValueAtTime(0.3, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.1)
    } catch {}
  },
  success: () => {
    if (typeof window === 'undefined') return
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const notes = [523.25, 659.25, 783.99] // C5, E5, G5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.1)
        gain.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.1)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.1 + 0.3)
        osc.start(ctx.currentTime + i * 0.1)
        osc.stop(ctx.currentTime + i * 0.1 + 0.3)
      })
    } catch {}
  },
  levelUp: () => {
    if (typeof window === 'undefined') return
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const notes = [392, 493.88, 587.33, 783.99] // G4, B4, D5, G5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12)
        gain.gain.setValueAtTime(0.25, ctx.currentTime + i * 0.12)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.12 + 0.4)
        osc.start(ctx.currentTime + i * 0.12)
        osc.stop(ctx.currentTime + i * 0.12 + 0.4)
      })
    } catch {}
  },
  reward: () => {
    if (typeof window === 'undefined') return
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
      for (let i = 0; i < 5; i++) {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.type = 'sine'
        osc.frequency.setValueAtTime(800 + i * 200, ctx.currentTime + i * 0.05)
        gain.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.05)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.05 + 0.2)
        osc.start(ctx.currentTime + i * 0.05)
        osc.stop(ctx.currentTime + i * 0.05 + 0.2)
      }
    } catch {}
  }
}

// ============================================
// TIPOS
// ============================================

type OnboardingStep = 
  | 'welcome-home'
  | 'levia-greeting'
  | 'open-gift'
  | 'gift-received'
  | 'first-habit'
  | 'habit-created'
  | 'feeling-check'
  | 'frequency-intro'
  | 'complete'

interface GuidedOnboardingProps {
  userName: string
  onComplete: () => void
  onNavigateToChat?: () => void
  onNavigateToLibrary?: () => void
  onNavigateToEnergy?: () => void
}

// ============================================
// MENSAGENS CRIATIVAS DA LEV.IA
// ============================================

const LEVIA_MESSAGES = {
  welcome: (name: string) => [
    `✨ ${name}! Finalmente você chegou!`,
    `Eu sou a Lev.IA, sua companheira de jornada.`,
    `Estava te esperando... sabia que esse momento viria. 💜`,
    `Este é o seu novo lar. Um espaço só seu, onde cada pequeno passo conta.`,
  ],
  gift: (name: string) => [
    `${name}, tenho um presente especial pra você! 🎁`,
    `Todo começo merece ser celebrado...`,
    `Preparei um e-book exclusivo que vai te ajudar nessa jornada.`,
    `Toca no presente pra abrir! ✨`
  ],
  habitIntro: (name: string) => [
    `Perfeito, ${name}! 🌟`,
    `Agora vamos dar seu primeiro passo real.`,
    `Vou te guiar na criação do seu primeiro hábito.`,
    `É algo simples, mas poderoso: beber água. 💧`
  ],
  feelingCheck: (name: string) => [
    `${name}, antes de continuar...`,
    `Me conta: como você está se sentindo agora? 💜`,
    `Não existe resposta certa ou errada.`,
    `Só quero te conhecer melhor.`
  ],
  frequencyIntro: (name: string, feeling: string) => {
    if (feeling === 'anxious' || feeling === 'sad' || feeling === 'stressed') {
      return [
        `Entendo, ${name}... 💜`,
        `Quando estamos assim, precisamos de amor próprio.`,
        `Preparei uma frequência especial de amor pra você.`,
        `São só 5 minutinhos que vão fazer diferença. 🎵`
      ]
    }
    return [
      `Que bom que está bem, ${name}! 🌟`,
      `Mesmo assim, sempre é hora de agradecer.`,
      `Preparei uma frequência de gratidão pra você.`,
      `Vamos elevar ainda mais sua energia! ✨`
    ]
  },
  complete: (name: string) => [
    `🎉 ${name}, você é incrível!`,
    `Completou seu primeiro dia na Lévia!`,
    `Ganhou +50 pérolas de boas-vindas! 💎`,
    `Estou aqui sempre que precisar. Vamos juntas! 🦋`
  ]
}

// ============================================
// COMPONENTE PRINCIPAL
// ============================================

export function GuidedOnboarding({
  userName,
  onComplete,
  onNavigateToChat,
  onNavigateToLibrary,
  onNavigateToEnergy
}: GuidedOnboardingProps) {
  const [step, setStep] = useState<OnboardingStep>('welcome-home')
  const [messageIndex, setMessageIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const [feeling, setFeeling] = useState<string>('')
  const [showReward, setShowReward] = useState(false)
  
  const displayName = userName || 'linda'
  
  useEffect(() => {
    setIsTyping(true)
    const timer = setTimeout(() => setIsTyping(false), 800)
    return () => clearTimeout(timer)
  }, [messageIndex, step])
  
  const nextMessage = useCallback((messages: string[]) => {
    sounds.pop()
    if (messageIndex < messages.length - 1) {
      setMessageIndex(prev => prev + 1)
    }
  }, [messageIndex])
  
  const nextStep = useCallback((newStep: OnboardingStep) => {
    sounds.success()
    setMessageIndex(0)
    setStep(newStep)
  }, [])
  
  const createFirstHabit = useCallback(() => {
    const habit = {
      id: `habit_${Date.now()}`,
      name: 'Beber 1 copo d\'água',
      emoji: '💧',
      period: 'Manhã',
      category: 'Vitalidade',
      completedDates: [],
      streak: 0,
      createdAt: new Date().toISOString(),
      isGuided: true
    }
    
    const existingHabits = JSON.parse(localStorage.getItem('levia_habits') || '[]')
    localStorage.setItem('levia_habits', JSON.stringify([habit, ...existingHabits]))
    
    const currentPearls = parseInt(localStorage.getItem('levia_total_pearls') || '0')
    localStorage.setItem('levia_total_pearls', (currentPearls + 20).toString())
    
    sounds.reward()
    nextStep('habit-created')
  }, [nextStep])
  
  const selectFeeling = useCallback((selectedFeeling: string) => {
    sounds.pop()
    setFeeling(selectedFeeling)
    nextStep('frequency-intro')
  }, [nextStep])
  
  const completeOnboarding = useCallback(() => {
    sounds.levelUp()
    localStorage.setItem('levia_guided_onboarding_done', 'true')
    const currentPearls = parseInt(localStorage.getItem('levia_total_pearls') || '0')
    localStorage.setItem('levia_total_pearls', (currentPearls + 50).toString())
    setShowReward(true)
    setTimeout(() => onComplete(), 3000)
  }, [onComplete])
  
  const renderStep = () => {
    switch (step) {
      case 'welcome-home':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 flex items-center justify-center shadow-2xl shadow-purple-500/30">
              <Sparkles className="w-12 h-12 text-white" />
            </motion.div>
            <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-2xl font-bold text-white mb-3">
              Conheça o seu novo lar 🏠
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-purple-200/70 mb-8">
              Um espaço criado especialmente para você
            </motion.p>
            <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} onClick={() => nextStep('levia-greeting')} className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg shadow-purple-500/30 flex items-center gap-2 mx-auto">
              <MessageCircle className="w-5 h-5" />
              Conhecer a Lev.IA
            </motion.button>
          </motion.div>
        )
      
      case 'levia-greeting': {
        const messages = LEVIA_MESSAGES.welcome(displayName)
        const isLastMessage = messageIndex === messages.length - 1
        
        return (
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-xl">🦋</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Lev.IA</h3>
                <p className="text-purple-300/60 text-xs">Sua companheira</p>
              </div>
            </div>
            
            <div className="flex-1 space-y-3">
              {messages.slice(0, messageIndex + 1).map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 max-w-[85%]">
                  <p className="text-white/90">{msg}</p>
                </motion.div>
              ))}
              {isTyping && (
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 w-20">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>
            
            <div className="mt-6">
              {!isLastMessage ? (
                <button onClick={() => nextMessage(messages)} disabled={isTyping} className="w-full py-4 rounded-2xl bg-white/10 text-white font-medium flex items-center justify-center gap-2 disabled:opacity-50">
                  Continuar <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button onClick={() => nextStep('open-gift')} className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2">
                  <Gift className="w-5 h-5" /> Ver meu presente
                </button>
              )}
            </div>
          </div>
        )
      }
      
      case 'open-gift': {
        const messages = LEVIA_MESSAGES.gift(displayName)
        const isLastMessage = messageIndex === messages.length - 1
        
        return (
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-xl">🦋</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Lev.IA</h3>
                <p className="text-purple-300/60 text-xs">Sua companheira</p>
              </div>
            </div>
            
            <div className="flex-1 space-y-3">
              {messages.slice(0, messageIndex + 1).map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 max-w-[85%]">
                  <p className="text-white/90">{msg}</p>
                </motion.div>
              ))}
              {isTyping && (
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 w-20">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              {isLastMessage && !isTyping && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }} className="flex justify-center mt-4">
                  <button onClick={() => { sounds.reward(); nextStep('gift-received') }} className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse" />
                    <div className="relative w-32 h-32 bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 rounded-3xl flex items-center justify-center shadow-2xl transform group-hover:scale-105 transition-transform">
                      <Gift className="w-16 h-16 text-white" />
                    </div>
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} className="absolute -top-2 -right-2 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">1</motion.div>
                  </button>
                </motion.div>
              )}
            </div>
            
            {!isLastMessage && (
              <div className="mt-6">
                <button onClick={() => nextMessage(messages)} disabled={isTyping} className="w-full py-4 rounded-2xl bg-white/10 text-white font-medium flex items-center justify-center gap-2 disabled:opacity-50">
                  Continuar <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )
      }
      
      case 'gift-received':
        return (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
            <motion.div initial={{ rotate: -10, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring' }} className="w-40 h-48 mx-auto mb-6 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-2xl blur-xl" />
              <div className="relative w-full h-full bg-gradient-to-br from-purple-900/80 to-pink-900/80 rounded-2xl border border-purple-500/30 p-4 flex flex-col items-center justify-center">
                <BookOpen className="w-12 h-12 text-purple-300 mb-2" />
                <p className="text-white font-semibold text-sm">E-book</p>
                <p className="text-purple-300/70 text-xs">Detox Mental</p>
              </div>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }} className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-white" />
              </motion.div>
            </motion.div>
            <h2 className="text-2xl font-bold text-white mb-2">Presente desbloqueado! 🎉</h2>
            <p className="text-purple-200/70 mb-2">"Detox Mental" foi adicionado à sua biblioteca</p>
            <p className="text-amber-400 text-sm mb-6">+10 pérolas 💎</p>
            <button onClick={() => nextStep('first-habit')} className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg shadow-purple-500/30">
              Continuar minha jornada
            </button>
          </motion.div>
        )
      
      case 'first-habit': {
        const messages = LEVIA_MESSAGES.habitIntro(displayName)
        const isLastMessage = messageIndex === messages.length - 1
        
        return (
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-xl">🦋</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Lev.IA</h3>
                <p className="text-purple-300/60 text-xs">Sua companheira</p>
              </div>
            </div>
            
            <div className="flex-1 space-y-3">
              {messages.slice(0, messageIndex + 1).map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 max-w-[85%]">
                  <p className="text-white/90">{msg}</p>
                </motion.div>
              ))}
              {isTyping && (
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 w-20">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              {isLastMessage && !isTyping && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/30 flex items-center justify-center">
                      <Droplets className="w-6 h-6 text-blue-300" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Beber 1 copo d'água</h4>
                      <p className="text-blue-300/70 text-sm">Seu primeiro hábito</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
            
            <div className="mt-6">
              {!isLastMessage ? (
                <button onClick={() => nextMessage(messages)} disabled={isTyping} className="w-full py-4 rounded-2xl bg-white/10 text-white font-medium flex items-center justify-center gap-2 disabled:opacity-50">
                  Continuar <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button onClick={createFirstHabit} className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2">
                  <Droplets className="w-5 h-5" /> Criar meu primeiro hábito
                </button>
              )}
            </div>
          </div>
        )
      }
      
      case 'habit-created':
        return (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-2xl shadow-emerald-500/30">
              <Check className="w-12 h-12 text-white" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white mb-2">Primeiro hábito criado! 💧</h2>
            <p className="text-purple-200/70 mb-2">"Beber 1 copo d'água" foi adicionado à sua rotina</p>
            <p className="text-amber-400 text-sm mb-6">+20 pérolas 💎</p>
            <button onClick={() => nextStep('feeling-check')} className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg shadow-purple-500/30">
              Continuar
            </button>
          </motion.div>
        )
      
      case 'feeling-check': {
        const messages = LEVIA_MESSAGES.feelingCheck(displayName)
        const isLastMessage = messageIndex === messages.length - 1
        
        return (
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-xl">🦋</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Lev.IA</h3>
                <p className="text-purple-300/60 text-xs">Sua companheira</p>
              </div>
            </div>
            
            <div className="flex-1 space-y-3">
              {messages.slice(0, messageIndex + 1).map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 max-w-[85%]">
                  <p className="text-white/90">{msg}</p>
                </motion.div>
              ))}
              {isTyping && (
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 w-20">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              {isLastMessage && !isTyping && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 gap-3 mt-4">
                  <button onClick={() => selectFeeling('great')} className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors">
                    <Smile className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                    <span className="text-white text-sm">Estou bem!</span>
                  </button>
                  <button onClick={() => selectFeeling('ok')} className="p-4 rounded-2xl bg-amber-500/20 border border-amber-500/30 hover:bg-amber-500/30 transition-colors">
                    <Meh className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                    <span className="text-white text-sm">Mais ou menos</span>
                  </button>
                  <button onClick={() => selectFeeling('anxious')} className="p-4 rounded-2xl bg-purple-500/20 border border-purple-500/30 hover:bg-purple-500/30 transition-colors">
                    <Zap className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <span className="text-white text-sm">Ansiosa</span>
                  </button>
                  <button onClick={() => selectFeeling('sad')} className="p-4 rounded-2xl bg-blue-500/20 border border-blue-500/30 hover:bg-blue-500/30 transition-colors">
                    <Frown className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <span className="text-white text-sm">Triste</span>
                  </button>
                </motion.div>
              )}
            </div>
            
            {!isLastMessage && (
              <div className="mt-6">
                <button onClick={() => nextMessage(messages)} disabled={isTyping} className="w-full py-4 rounded-2xl bg-white/10 text-white font-medium flex items-center justify-center gap-2 disabled:opacity-50">
                  Continuar <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )
      }
      
      case 'frequency-intro': {
        const messages = LEVIA_MESSAGES.frequencyIntro(displayName, feeling)
        const isLastMessage = messageIndex === messages.length - 1
        const frequencyType = (feeling === 'anxious' || feeling === 'sad' || feeling === 'stressed') ? 'love' : 'gratitude'
        
        return (
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-xl">🦋</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Lev.IA</h3>
                <p className="text-purple-300/60 text-xs">Sua companheira</p>
              </div>
            </div>
            
            <div className="flex-1 space-y-3">
              {messages.slice(0, messageIndex + 1).map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 max-w-[85%]">
                  <p className="text-white/90">{msg}</p>
                </motion.div>
              ))}
              {isTyping && (
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 w-20">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              {isLastMessage && !isTyping && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`mt-4 p-4 rounded-2xl border ${frequencyType === 'love' ? 'bg-gradient-to-r from-pink-500/20 to-rose-500/20 border-pink-500/30' : 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-amber-500/30'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${frequencyType === 'love' ? 'bg-pink-500/30' : 'bg-amber-500/30'}`}>
                      {frequencyType === 'love' ? <Heart className="w-6 h-6 text-pink-300" /> : <Star className="w-6 h-6 text-amber-300" />}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Frequência do {frequencyType === 'love' ? 'Amor' : 'Gratidão'}</h4>
                      <p className={`text-sm ${frequencyType === 'love' ? 'text-pink-300/70' : 'text-amber-300/70'}`}>528Hz • 5 minutos</p>
                    </div>
                    <Music className="w-5 h-5 text-white/50 ml-auto" />
                  </div>
                </motion.div>
              )}
            </div>
            
            <div className="mt-6">
              {!isLastMessage ? (
                <button onClick={() => nextMessage(messages)} disabled={isTyping} className="w-full py-4 rounded-2xl bg-white/10 text-white font-medium flex items-center justify-center gap-2 disabled:opacity-50">
                  Continuar <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <div className="space-y-3">
                  <button onClick={() => { localStorage.setItem('levia_first_frequency_done', 'true'); onNavigateToEnergy?.(); nextStep('complete') }} className={`w-full py-4 rounded-2xl text-white font-semibold shadow-lg flex items-center justify-center gap-2 ${frequencyType === 'love' ? 'bg-gradient-to-r from-pink-500 to-rose-500 shadow-pink-500/30' : 'bg-gradient-to-r from-amber-500 to-orange-500 shadow-amber-500/30'}`}>
                    <Music className="w-5 h-5" /> Ouvir frequência
                  </button>
                  <button onClick={() => nextStep('complete')} className="w-full py-3 text-purple-300/70 text-sm">
                    Pular por agora
                  </button>
                </div>
              )}
            </div>
          </div>
        )
      }
      
      case 'complete':
        return (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
            <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', duration: 0.8 }} className="w-28 h-28 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-2xl shadow-orange-500/30">
              <Crown className="w-14 h-14 text-white" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <h2 className="text-2xl font-bold text-white mb-2">Parabéns, {displayName}! 🎉</h2>
              <p className="text-purple-200/70 mb-4">Você completou sua iniciação na Lévia!</p>
              <div className="bg-white/5 rounded-2xl p-4 mb-6 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-purple-300/70">E-book desbloqueado</span>
                  <span className="text-emerald-400">✓</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-purple-300/70">Primeiro hábito criado</span>
                  <span className="text-emerald-400">✓</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-purple-300/70">Check-in de sentimento</span>
                  <span className="text-emerald-400">✓</span>
                </div>
                <div className="border-t border-white/10 pt-2 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">Total de pérolas</span>
                    <span className="text-amber-400 font-bold">+80 💎</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} onClick={completeOnboarding} className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg shadow-purple-500/30">
              Começar minha jornada! 🦋
            </motion.button>
          </motion.div>
        )
    }
  }
  
  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-slate-950 via-purple-950/50 to-slate-950">
      <div className="h-full flex flex-col p-6 max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-sm">🦋</span>
            </div>
            <span className="text-white font-medium">Lévia</span>
          </div>
          <div className="flex gap-1">
            {['welcome-home', 'levia-greeting', 'open-gift', 'gift-received', 'first-habit', 'habit-created', 'feeling-check', 'frequency-intro', 'complete'].map((s, i) => (
              <div key={s} className={`w-2 h-2 rounded-full transition-colors ${s === step ? 'bg-purple-500' : ['welcome-home', 'levia-greeting', 'open-gift', 'gift-received', 'first-habit', 'habit-created', 'feeling-check', 'frequency-intro', 'complete'].indexOf(step) > i ? 'bg-purple-500/50' : 'bg-white/20'}`} />
            ))}
          </div>
        </div>
        
        <div className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1 flex flex-col">
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      <AnimatePresence>
        {showReward && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 flex items-center justify-center z-[60]">
            <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring' }} className="text-center">
              <div className="text-8xl mb-4">💎</div>
              <h2 className="text-3xl font-bold text-white mb-2">+80 Pérolas!</h2>
              <p className="text-purple-300/70">Boas-vindas à Lévia</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default GuidedOnboarding
