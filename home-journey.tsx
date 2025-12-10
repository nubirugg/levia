"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🏠 HOME JOURNEY - Nova Home com Jornada Guiada (Estilo Fabulous)
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Substituição da home tradicional por uma experiência de jornada guiada.
 * 
 * LÓGICA:
 * - Dia 1: Apenas "Ritual de Chegada" (esconde complexidade)
 * - Dias 2-3: Missão + mini trilha
 * - Dias 4-10: + Hábitos básicos
 * - Dias 11+: Interface completa
 * 
 * Inspirado no Fabulous (Duke University) + temática lunar do Lévia.
 */

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Sparkles, Moon, Star, Gift, Crown, Settings,
  ChevronRight, Book, Music, Heart, MessageCircle,
  Lock, Unlock, Trophy, Flame, Calendar
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useUserJourney } from "@/hooks/useUserJourney"

// Dynamic imports para evitar SSR issues
const JourneyPath = dynamic(() => import("@/components/journey-path").then(m => ({ default: m.JourneyPath })), { ssr: false })
const MiniJourneyIndicator = dynamic(() => import("@/components/journey-path").then(m => ({ default: m.MiniJourneyIndicator })), { ssr: false })
const DailyMissionCard = dynamic(() => import("@/components/daily-mission").then(m => ({ default: m.DailyMissionCard })), { ssr: false })
const LeviaLogo = dynamic(() => import("@/components/levia-logo").then(m => ({ default: m.LeviaLogo })), { ssr: false })

interface HomeJourneyProps {
  userName?: string
  onNavigate: (page: string) => void
  onOpenSettings: () => void
  onOpenChat: () => void
}

export function HomeJourney({
  userName,
  onNavigate,
  onOpenSettings,
  onOpenChat
}: HomeJourneyProps) {
  const {
    isLoading,
    currentDay,
    currentPhase,
    todaysMission,
    isTodayCompleted,
    completeTodaysMission,
    canAccessFeature,
    progress
  } = useUserJourney()
  
  const [showJourneyPath, setShowJourneyPath] = useState(false)
  const [mounted, setMounted] = useState(false)
  
  const displayName = userName?.split(' ')[0] || 'Querida'
  // Usando dados do hook ao invés de chamar funções diretamente
  const pearls = progress.totalPearls
  const badges = progress.badges

  useEffect(() => {
    setMounted(true)
  }, [])

  if (isLoading || !mounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-2 border-purple-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // RENDERIZAÇÃO CONDICIONAL BASEADA NO DIA
  // ═══════════════════════════════════════════════════════════════════════════

  // DIA 1: Experiência minimalista - Apenas missão de boas-vindas
  if (currentDay === 1) {
    return (
      <Day1Experience
        userName={displayName}
        mission={todaysMission}
        phase={currentPhase}
        isCompleted={isTodayCompleted}
        onComplete={completeTodaysMission}
        onOpenChat={onOpenChat}
      />
    )
  }

  // DIAS 2-3: Missão + contexto básico
  if (currentDay <= 3) {
    return (
      <EarlyDaysExperience
        userName={displayName}
        currentDay={currentDay}
        mission={todaysMission}
        phase={currentPhase}
        isCompleted={isTodayCompleted}
        pearls={pearls}
        onComplete={completeTodaysMission}
        onOpenChat={onOpenChat}
        onNavigate={onNavigate}
      />
    )
  }

  // DIAS 4+: Experiência progressivamente completa
  return (
    <FullJourneyExperience
      userName={displayName}
      currentDay={currentDay}
      currentPhase={currentPhase}
      mission={todaysMission}
      isCompleted={isTodayCompleted}
      pearls={pearls}
      badges={badges}
      showJourneyPath={showJourneyPath}
      setShowJourneyPath={setShowJourneyPath}
      onComplete={completeTodaysMission}
      onOpenSettings={onOpenSettings}
      onOpenChat={onOpenChat}
      onNavigate={onNavigate}
      canAccessFeature={canAccessFeature}
    />
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌱 DIA 1 - EXPERIÊNCIA MINIMALISTA
// ═══════════════════════════════════════════════════════════════════════════

function Day1Experience({
  userName,
  mission,
  phase,
  isCompleted,
  onComplete,
  onOpenChat
}: {
  userName: string
  mission: any
  phase: any
  isCompleted: boolean
  onComplete: () => void
  onOpenChat: () => void
}) {
  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-slate-950 to-slate-950" />
      
      {/* Subtle Stars */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 50}%`
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 min-h-screen flex flex-col p-6">
        {/* Logo */}
        <div className="flex justify-center pt-8 pb-4">
          <LeviaLogo className="w-24 h-auto" />
        </div>
        
        {/* Welcome Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <p className="text-purple-300 text-sm mb-2">Bem-vinda, {userName}</p>
          <h1 className="text-white text-2xl font-bold mb-2">Sua Jornada Começa Aqui</h1>
          <p className="text-white/60 text-sm">
            Não vamos mudar tudo hoje.
            <br />
            Vamos plantar a primeira semente.
          </p>
        </motion.div>
        
        {/* Single Mission Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex-1 flex items-center"
        >
          {mission && (
            <div className="w-full">
              <DailyMissionCard
                mission={mission}
                phase={phase}
                isCompleted={isCompleted}
                onComplete={onComplete}
              />
            </div>
          )}
        </motion.div>
        
        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center pb-8"
        >
          {isCompleted ? (
            <p className="text-emerald-300/80 text-sm">
              🌱 Primeira semente plantada. Até amanhã!
            </p>
          ) : (
            <button
              onClick={onOpenChat}
              className="text-white/50 text-sm flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Precisa de ajuda? Fale com a Lev.IA
            </button>
          )}
        </motion.div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌿 DIAS 2-3 - EXPERIÊNCIA INICIAL
// ═══════════════════════════════════════════════════════════════════════════

function EarlyDaysExperience({
  userName,
  currentDay,
  mission,
  phase,
  isCompleted,
  pearls,
  onComplete,
  onOpenChat,
  onNavigate
}: {
  userName: string
  currentDay: number
  mission: any
  phase: any
  isCompleted: boolean
  pearls: number
  onComplete: () => void
  onOpenChat: () => void
  onNavigate: (page: string) => void
}) {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="p-4 flex items-center justify-between">
        <div>
          <p className="text-white/50 text-xs">Dia {currentDay} • {phase.name}</p>
          <h1 className="text-white font-bold">Olá, {userName}</h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 rounded-full">
          <Star className="w-4 h-4 text-amber-400" />
          <span className="text-amber-300 text-sm font-medium">{pearls}</span>
        </div>
      </header>
      
      {/* Progress */}
      <div className="px-4 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-white/50 text-xs">Fase 1: {phase.name}</span>
          <span className="text-white/30 text-xs">• {currentDay}/3 dias</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(currentDay / 3) * 100}%` }}
            className={cn("h-full rounded-full bg-gradient-to-r", phase.gradient)}
          />
        </div>
      </div>
      
      {/* Mission */}
      <main className="p-4">
        {mission && (
          <DailyMissionCard
            mission={mission}
            phase={phase}
            isCompleted={isCompleted}
            onComplete={onComplete}
          />
        )}
        
        {/* Teaser do que vem */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-violet-500/20 rounded-lg flex items-center justify-center">
              <Lock className="w-5 h-5 text-violet-400" />
            </div>
            <div className="flex-1">
              <p className="text-white/80 text-sm font-medium">Fase 2: A Conexão</p>
              <p className="text-white/40 text-xs">Desbloqueia no Dia 4</p>
            </div>
            <Moon className="w-5 h-5 text-violet-400/50" />
          </div>
        </motion.div>
      </main>
      
      {/* Chat Button */}
      <div className="fixed bottom-24 right-4">
        <button
          onClick={onOpenChat}
          className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌟 DIAS 4+ - EXPERIÊNCIA COMPLETA
// ═══════════════════════════════════════════════════════════════════════════

function FullJourneyExperience({
  userName,
  currentDay,
  currentPhase,
  mission,
  isCompleted,
  pearls,
  badges,
  showJourneyPath,
  setShowJourneyPath,
  onComplete,
  onOpenSettings,
  onOpenChat,
  onNavigate,
  canAccessFeature
}: {
  userName: string
  currentDay: number
  currentPhase: any
  mission: any
  isCompleted: boolean
  pearls: number
  badges: string[]
  showJourneyPath: boolean
  setShowJourneyPath: (show: boolean) => void
  onComplete: () => void
  onOpenSettings: () => void
  onOpenChat: () => void
  onNavigate: (page: string) => void
  canAccessFeature: (feature: string) => boolean
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur-md bg-slate-950/80 border-b border-white/5">
        <div className="p-4 flex items-center justify-between">
          <div>
            <p className="text-white/50 text-xs">Continue sua jornada</p>
            <h1 className="text-white font-bold text-lg">Olá, {userName} 💜</h1>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Pearls */}
            <div className="flex items-center gap-1 px-3 py-1.5 bg-amber-500/20 rounded-full">
              <Star className="w-4 h-4 text-amber-400" />
              <span className="text-amber-300 text-sm font-medium">{pearls}</span>
            </div>
            
            {/* Settings */}
            <button
              onClick={onOpenSettings}
              className="p-2 rounded-full bg-white/5"
            >
              <Settings className="w-5 h-5 text-white/60" />
            </button>
          </div>
        </div>
        
        {/* Journey Indicator */}
        <div className="px-4 pb-3">
          <MiniJourneyIndicator
            currentDay={currentDay}
            currentPhase={currentPhase}
            onClick={() => setShowJourneyPath(true)}
          />
        </div>
      </header>
      
      {/* Main Content */}
      <main className="p-4 space-y-4 pb-24">
        {/* Daily Mission */}
        {mission && (
          <DailyMissionCard
            mission={mission}
            phase={currentPhase}
            isCompleted={isCompleted}
            onComplete={onComplete}
          />
        )}
        
        {/* Quick Access Cards */}
        <div className="grid grid-cols-2 gap-3">
          {/* Biblioteca */}
          <QuickAccessCard
            title="Biblioteca"
            subtitle="E-books e Frequências"
            icon={<Book className="w-5 h-5" />}
            gradient="from-violet-500 to-purple-600"
            onClick={() => onNavigate('explorar')}
          />
          
          {/* Cosmic */}
          <QuickAccessCard
            title="Cosmic"
            subtitle={canAccessFeature('cosmic') ? "Seu mapa astral" : "Dia 10"}
            icon={<Moon className="w-5 h-5" />}
            gradient="from-indigo-500 to-blue-600"
            locked={!canAccessFeature('cosmic')}
            onClick={() => canAccessFeature('cosmic') && onNavigate('cosmic')}
          />
          
          {/* Lev.IA */}
          <QuickAccessCard
            title="Lev.IA"
            subtitle="Desabafe comigo"
            icon={<MessageCircle className="w-5 h-5" />}
            gradient="from-pink-500 to-rose-600"
            onClick={onOpenChat}
          />
          
          {/* Progresso */}
          <QuickAccessCard
            title="Progresso"
            subtitle={`${badges.length} badges`}
            icon={<Trophy className="w-5 h-5" />}
            gradient="from-amber-500 to-orange-600"
            onClick={() => onNavigate('progress')}
          />
        </div>
        
        {/* Phase Preview - usando dados da fase atual para mostrar preview da próxima */}
        {currentPhase.id < 3 && (
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center",
                "bg-gradient-to-br",
                currentPhase.id === 1 ? "from-violet-500 to-purple-600" : "from-amber-500 to-rose-500"
              )}>
                <span className="text-lg">{currentPhase.id === 1 ? "🌙" : "✨"}</span>
              </div>
              <div className="flex-1">
                <p className="text-white/80 text-sm font-medium">
                  Próxima: {currentPhase.id === 1 ? "A Conexão" : "A Ascensão"}
                </p>
                <p className="text-white/40 text-xs">
                  Desbloqueia no Dia {currentPhase.id === 1 ? 4 : 11}
                </p>
              </div>
              <Lock className="w-4 h-4 text-white/30" />
            </div>
          </div>
        )}
      </main>
      
      {/* Journey Path Modal */}
      <AnimatePresence>
        {showJourneyPath && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 overflow-y-auto"
            onClick={() => setShowJourneyPath(false)}
          >
            <div className="min-h-screen p-4 pt-12">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-white font-bold text-lg">Sua Jornada</h2>
                  <button
                    onClick={() => setShowJourneyPath(false)}
                    className="text-white/60"
                  >
                    Fechar
                  </button>
                </div>
                <JourneyPath
                  currentDay={currentDay}
                  currentPhase={currentPhase}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎴 QUICK ACCESS CARD
// ═══════════════════════════════════════════════════════════════════════════

function QuickAccessCard({
  title,
  subtitle,
  icon,
  gradient,
  locked = false,
  onClick
}: {
  title: string
  subtitle: string
  icon: React.ReactNode
  gradient: string
  locked?: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      disabled={locked}
      className={cn(
        "p-4 rounded-xl text-left transition-all relative overflow-hidden",
        locked
          ? "bg-white/5 opacity-50 cursor-not-allowed"
          : "bg-white/5 hover:bg-white/10 active:scale-95"
      )}
    >
      <div className={cn(
        "w-10 h-10 rounded-lg flex items-center justify-center mb-2",
        "bg-gradient-to-br",
        gradient
      )}>
        {locked ? <Lock className="w-5 h-5 text-white/50" /> : icon}
      </div>
      <p className="text-white font-medium text-sm">{title}</p>
      <p className="text-white/50 text-xs">{subtitle}</p>
      
      {locked && (
        <div className="absolute top-2 right-2">
          <Lock className="w-3 h-3 text-white/30" />
        </div>
      )}
    </button>
  )
}

export default HomeJourney
