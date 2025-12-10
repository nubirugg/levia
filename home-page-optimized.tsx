"use client"

// ═══════════════════════════════════════════════════════════════════════════
// 🦋 LÉVIA - HOME PAGE OTIMIZADA v3
// Foco: Performance, zero CLS, fluidez mobile
// Atualizado: Trigger Lev.IA, entrada diário, frequência do dia
// + Ciência Comportamental: Gradientes dinâmicos, One Big Thing
// + Yellow Priority: Future Pacing, Sunk Cost, Double Bind, Ritual Blocks
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useEffect, useCallback, useMemo } from "react"
import { 
  Plus, ChevronRight, Gift, Flame, 
  Moon, Sun, Sunrise, BookOpen, Radio, MessageCircle, 
  Target, Check, X, PenLine, Headphones
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useUserStore } from "@/lib/store"
import { useLeviaContext, saveDiaryEntry, saveCheckIn } from "@/lib/levia-context"
import confetti from "canvas-confetti"
import { 
  getTimeOfDay, 
  getArchetypeMessage,
  getUserArchetype,
  playSound,
  getDaysSinceStart
} from "@/lib/behavior-system"
import { 
  getFuturePacingMessage, 
  getSunkCostMessage, 
  getDoubleBind,
  getDynamicTheme,
  type DoubleBind
} from "@/lib/yellow-priority-system"
import { OneBigThing } from "@/components/one-big-thing"
import { FuturePacingCard, SunkCostCard, DoubleBindCard } from "@/components/future-pacing-card"
import { RitualBlocks } from "@/components/ritual-blocks"

// ═══════════════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════════════

interface HomePageOptimizedProps {
  onShowPaywall: () => void
  onNavigateToEvolution?: () => void
  onNavigateToLibrary?: () => void
  onNavigateToEnergy?: () => void
  onNavigateToChat?: () => void
  onNavigateToProgress?: () => void
  onNavigateToExplore?: () => void
}

// ═══════════════════════════════════════════════════════════════════════════
// CONSTANTES
// ═══════════════════════════════════════════════════════════════════════════

const JOURNEY_DAYS = [
  { day: 1, emoji: "👣", title: "O Primeiro Passo", focus: "Complete pelo menos 1 hábito hoje" },
  { day: 2, emoji: "🎵", title: "Criando Ritmo", focus: "Faça no mesmo horário de ontem" },
  { day: 3, emoji: "💪", title: "Resistindo", focus: "Dia 3 é quando a maioria desiste" },
  { day: 4, emoji: "🌟", title: "Ficando Fácil", focus: "Perceba: hoje foi mais fácil" },
  { day: 5, emoji: "🌸", title: "Meio da Semana", focus: "Você já completou metade!" },
  { day: 6, emoji: "🔥", title: "Quase Lá", focus: "Amanhã completa uma semana" },
  { day: 7, emoji: "🏆", title: "Uma Semana!", focus: "VOCÊ CONSEGUIU!" },
]

const PHASES = [
  { id: "seed", name: "Semente", emoji: "🌱", days: 0 },
  { id: "sprout", name: "Broto", emoji: "🌿", days: 3 },
  { id: "bloom", name: "Florescendo", emoji: "🌸", days: 7 },
  { id: "butterfly", name: "Borboleta", emoji: "🦋", days: 14 },
  { id: "habit", name: "Hábito", emoji: "💫", days: 21 },
  { id: "warrior", name: "Guerreira", emoji: "⚔️", days: 30 },
  { id: "phoenix", name: "Fênix", emoji: "🔥", days: 60 },
  { id: "goddess", name: "Deusa", emoji: "👑", days: 90 },
]

// ═══════════════════════════════════════════════════════════════════════════
// HOOKS LOCAIS
// ═══════════════════════════════════════════════════════════════════════════

function useEvolutionState() {
  const [state, setState] = useState({
    journeyDay: 1,
    streak: 0,
    longestStreak: 0,
    totalDays: 0,
    onboardingDone: false,
  })
  
  useEffect(() => {
    if (typeof window === "undefined") return
    
    const saved = localStorage.getItem("levia_evolution")
    if (saved) {
      try {
        const data = JSON.parse(saved)
        setState({
          journeyDay: data.journeyDay || 1,
          streak: data.currentStreak || 0,
          longestStreak: data.longestStreak || 0,
          totalDays: data.totalDaysActive || 0,
          onboardingDone: data.onboardingCompleted || false,
        })
      } catch {}
    }
  }, [])
  
  return state
}

function useCanSpin() {
  const [canSpin, setCanSpin] = useState(false)
  
  useEffect(() => {
    if (typeof window === "undefined") return
    const lastSpin = localStorage.getItem("levia_last_spin_date")
    setCanSpin(lastSpin !== new Date().toDateString())
  }, [])
  
  return canSpin
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENTES INLINE OTIMIZADOS (sem motion.div)
// ═══════════════════════════════════════════════════════════════════════════

function StreakBadge({ streak, longest }: { streak: number; longest?: number }) {
  const isRecord = longest && streak >= longest && streak > 0
  
  return (
    <div className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30">
      <Flame className={cn("w-5 h-5", streak > 0 ? "text-orange-400" : "text-white/40")} />
      <span className="text-xl font-bold text-white">{streak}</span>
      <span className="text-white/60 text-sm">dias</span>
      {isRecord && (
        <span className="ml-1 px-2 py-0.5 bg-amber-500/30 rounded-full text-amber-400 text-xs font-bold">
          NOVO
        </span>
      )}
    </div>
  )
}

function PhaseBadge({ totalDays }: { totalDays: number }) {
  const phase = useMemo(() => {
    for (let i = PHASES.length - 1; i >= 0; i--) {
      if (totalDays >= PHASES[i].days) return PHASES[i]
    }
    return PHASES[0]
  }, [totalDays])
  
  const nextPhase = useMemo(() => {
    const idx = PHASES.findIndex(p => p.id === phase.id)
    return idx < PHASES.length - 1 ? PHASES[idx + 1] : null
  }, [phase])
  
  const daysToNext = nextPhase ? nextPhase.days - totalDays : 0
  
  return (
    <div className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30">
      <span className="text-2xl">{phase.emoji}</span>
      <div className="text-left">
        <p className="text-white font-semibold text-sm">{phase.name}</p>
        {nextPhase && (
          <p className="text-white/50 text-xs">{daysToNext}d → {nextPhase.emoji}</p>
        )}
      </div>
    </div>
  )
}

function ProgressBar({ completed, total }: { completed: number; total: number }) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0
  const isPerfect = percent === 100 && total > 0
  
  return (
    <div className={cn(
      "p-4 rounded-2xl border",
      isPerfect 
        ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-500/30"
        : "bg-white/5 border-white/10"
    )}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-white/70 text-sm">Hoje</span>
        <span className={cn(
          "font-bold",
          isPerfect ? "text-emerald-400" : "text-white"
        )}>
          {isPerfect ? "🏆 Dia Perfeito!" : `${completed} de ${total}`}
        </span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div 
          className={cn(
            "h-full rounded-full transition-all duration-500",
            isPerfect 
              ? "bg-gradient-to-r from-emerald-400 to-teal-400"
              : "bg-gradient-to-r from-purple-500 to-pink-500"
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

function JourneyBanner({ day }: { day: number }) {
  const guide = JOURNEY_DAYS[Math.min(day - 1, 6)]
  const progress = Math.round(((day - 1) / 7) * 100)
  
  return (
    <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-amber-500/10 border border-white/10">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">{guide.emoji}</span>
        <div className="flex-1">
          <p className="text-white/60 text-xs">Dia {day} de 7</p>
          <h3 className="text-white font-bold">{guide.title}</h3>
        </div>
        <div className="w-12 h-12 relative">
          <svg className="w-12 h-12 -rotate-90">
            <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
            <circle 
              cx="24" cy="24" r="20" fill="none" 
              stroke="url(#grad1)" strokeWidth="4" strokeLinecap="round"
              strokeDasharray={`${progress * 1.26} 126`}
            />
            <defs>
              <linearGradient id="grad1">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
            {progress}%
          </span>
        </div>
      </div>
      <p className="text-white/70 text-sm">{guide.focus}</p>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════

export function HomePageOptimized({
  onShowPaywall,
  onNavigateToEvolution,
  onNavigateToLibrary,
  onNavigateToEnergy,
  onNavigateToChat,
  onNavigateToProgress,
  onNavigateToExplore,
}: HomePageOptimizedProps) {
  // Estado
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showSpin, setShowSpin] = useState(false)
  const [showLeviaTrigger, setShowLeviaTrigger] = useState(false)
  const [quickNote, setQuickNote] = useState("")
  const [showQuickNote, setShowQuickNote] = useState(false)
  const [pearls, setPearls] = useState(0)
  const [, forceUpdate] = useState(0) // Force re-render
  const [themeKey, setThemeKey] = useState(0) // Para forçar re-render no tema
  const [userName, setUserName] = useState("Querida") // Nome do usuário
  
  // Carregar nome do usuário do localStorage
  useEffect(() => {
    const loadName = () => {
      const savedName = localStorage.getItem('levia_user_name')
      if (savedName) {
        setUserName(savedName.split(" ")[0])
      }
    }
    
    // Carregar imediatamente
    loadName()
    
    // Recarregar quando voltar foco (ex: depois de onboarding)
    window.addEventListener('focus', loadName)
    
    // Escutar atualizações do nome
    const handleNameUpdate = (e: CustomEvent) => {
      const newName = e.detail?.split(" ")[0] || "Querida"
      setUserName(newName)
    }
    
    window.addEventListener('levia_name_updated', handleNameUpdate as EventListener)
    
    // Também verificar a cada 500ms nos primeiros 3 segundos (para pegar onboarding)
    let checks = 0
    const interval = setInterval(() => {
      loadName()
      checks++
      if (checks >= 6) clearInterval(interval)
    }, 500)
    
    return () => {
      window.removeEventListener('focus', loadName)
      window.removeEventListener('levia_name_updated', handleNameUpdate as EventListener)
      clearInterval(interval)
    }
  }, [])
  
  // CORREÇÃO v26: Escutar mudanças de tema E garantir aplicação ao montar
  useEffect(() => {
    // Importar dinamicamente para evitar SSR issues
    import('@/lib/themes').then(({ getActiveTheme, applyTheme }) => {
      const theme = getActiveTheme()
      applyTheme(theme)
    })
    
    const handleThemeChange = () => {
      setThemeKey(k => k + 1)
    }
    window.addEventListener('themeChanged', handleThemeChange)
    return () => window.removeEventListener('themeChanged', handleThemeChange)
  }, [])
  
  // Hooks
  const { user, getHabitsForToday, toggleHabitCompletion, habits } = useUserStore()
  const evolution = useEvolutionState()
  const canSpin = useCanSpin()
  const { context, trigger } = useLeviaContext()
  
  // Sincronizar pérolas e escutar mudanças nos hábitos
  useEffect(() => {
    const syncPearls = () => {
      const stored = parseInt(localStorage.getItem('levia_total_pearls') || '0')
      setPearls(stored)
    }
    
    const handleHabitsUpdated = () => {
      forceUpdate(k => k + 1)
      syncPearls()
    }
    
    syncPearls()
    
    // Escutar evento de mudança nos hábitos
    window.addEventListener('habitsUpdated', handleHabitsUpdated)
    
    // Polling para pérolas (backup)
    const interval = setInterval(syncPearls, 500)
    
    return () => {
      window.removeEventListener('habitsUpdated', handleHabitsUpdated)
      clearInterval(interval)
    }
  }, [])
  
  // Mostrar trigger da Lev.IA se humor negativo
  useEffect(() => {
    if (trigger.shouldTrigger && trigger.type === 'mood') {
      // Delay para não aparecer imediatamente
      const timer = setTimeout(() => {
        setShowLeviaTrigger(true)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [trigger])
  
  // CORREÇÃO v27: Ler hábitos DIRETO do localStorage (mais confiável)
  const [localHabits, setLocalHabits] = useState<any[]>([])
  const [refreshKey, setRefreshKey] = useState(0)
  const today = new Date().toDateString()
  
  // Carregar hábitos do localStorage
  useEffect(() => {
    const loadHabits = () => {
      try {
        const stored = localStorage.getItem('levia_habits')
        if (stored) {
          const allHabits = JSON.parse(stored)
          // Filtrar hábitos do dia
          const todayHabits = allHabits.filter((h: any) => {
            if (h.frequency === 'daily') return true
            const dayOfWeek = new Date().getDay()
            const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
            if (h.frequency === dayNames[dayOfWeek]) return true
            if (h.frequency === 'weekdays' && dayOfWeek >= 1 && dayOfWeek <= 5) return true
            if (h.frequency === 'weekends' && (dayOfWeek === 0 || dayOfWeek === 6)) return true
            return false
          })
          setLocalHabits(todayHabits)
        }
      } catch (e) {
        console.error("[Home v27] Error loading habits:", e)
      }
    }
    
    loadHabits()
    
    // Re-carregar quando voltar para aba
    const handleFocus = () => {
      loadHabits()
    }
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [refreshKey])
  
  // Usar localHabits para renderização
  const todayHabits = localHabits
  const completedCount = todayHabits.filter(h => h.completedDates?.includes(today)).length
  const totalCount = todayHabits.length
  
  // Tema dinâmico baseado na hora do dia
  const dynamicTheme = useMemo(() => getDynamicTheme(), [])
  const timeOfDay = useMemo(() => getTimeOfDay(), [])
  const userArchetype = useMemo(() => getUserArchetype(), [])
  const journeyDay = useMemo(() => getDaysSinceStart(), [])
  
  // Saudação baseada na hora
  const greeting = useMemo(() => {
    const hour = new Date().getHours()
    if (hour < 12) return "Bom dia"
    if (hour < 18) return "Boa tarde"
    return "Boa noite"
  }, [])
  
  // Mensagem motivacional do arquétipo
  const archetypeMessage = useMemo(() => {
    if (!userArchetype) return null
    if (timeOfDay === 'morning' || timeOfDay === 'afternoon') {
      return userArchetype.morningMessage
    }
    return userArchetype.eveningMessage
  }, [userArchetype, timeOfDay])
  
  // 🟡 YELLOW PRIORITY: Future Pacing & Sunk Cost
  const futurePacingMessage = useMemo(() => getFuturePacingMessage(journeyDay), [journeyDay])
  const sunkCostMessage = useMemo(() => {
    if (totalCount === 0) return null
    return getSunkCostMessage(journeyDay, completedCount, evolution.streak)
  }, [journeyDay, completedCount, evolution.streak, totalCount])
  
  // 🟡 YELLOW PRIORITY: Double Bind (para quando não tem hábitos ou tudo completo)
  const doubleBind = useMemo(() => getDoubleBind(), [])
  
  // 🟡 Estado para controlar exibição do Future Pacing
  const [showFuturePacing, setShowFuturePacing] = useState(true)
  
  // 🟡 Mostrar Ritual Blocks apenas se tiver muitos hábitos
  const showRitualBlocks = todayHabits.length >= 4
  
  const TimeIcon = useMemo(() => {
    const hour = new Date().getHours()
    if (hour >= 5 && hour < 12) return Sunrise
    if (hour >= 12 && hour < 18) return Sun
    return Moon
  }, [])
  
  // Nome já está no estado userName, usar direto
  const displayName = userName || user?.name?.split(" ")[0] || "Querida"
  
  // Handler de completar hábito - CORREÇÃO v27 (atualiza localStorage diretamente)
  const handleComplete = useCallback((habitId: string) => {
    const todayDate = new Date().toDateString()
    
    try {
      // 1. Ler do localStorage
      const stored = localStorage.getItem('levia_habits')
      if (!stored) return
      
      const allHabits = JSON.parse(stored)
      
      // 2. Encontrar e atualizar o hábito
      const updatedHabits = allHabits.map((h: any) => {
        if (h.id !== habitId) return h
        
        const isCompleted = h.completedDates?.includes(todayDate)
        
        if (isCompleted) {
          // Desmarcar
          return {
            ...h,
            completedDates: (h.completedDates || []).filter((d: string) => d !== todayDate)
          }
        } else {
          // Marcar como completo
          // Dar pérolas
          const currentPearls = parseInt(localStorage.getItem('levia_total_pearls') || '0')
          localStorage.setItem('levia_total_pearls', (currentPearls + 5).toString())
          setPearls(currentPearls + 5)
          
          return {
            ...h,
            completedDates: [...(h.completedDates || []), todayDate],
            streak: (h.streak || 0) + 1
          }
        }
      })
      
      // 3. Salvar no localStorage
      localStorage.setItem('levia_habits', JSON.stringify(updatedHabits))
      
      // 4. Atualizar estado local imediatamente
      setLocalHabits(prev => prev.map(h => {
        if (h.id !== habitId) return h
        const isCompleted = h.completedDates?.includes(todayDate)
        return {
          ...h,
          completedDates: isCompleted
            ? (h.completedDates || []).filter((d: string) => d !== todayDate)
            : [...(h.completedDates || []), todayDate]
        }
      }))
      
      // 5. Forçar refresh
      setRefreshKey(k => k + 1)
      
      // 6. Confetti
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#a855f7', '#ec4899', '#f59e0b']
      })
      
    } catch (e) {
      console.error("[Home v27] Error completing habit:", e)
    }
  }, [])
  
  return (
    <>
      {/* Background com gradientes dinâmicos baseados na hora */}
      <div 
        className={cn(
          "fixed inset-0 transition-all duration-1000",
          `bg-gradient-to-b ${dynamicTheme.bgGradient}`
        )}
        style={{
          background: `linear-gradient(to bottom, rgba(10, 6, 18, 0.95), rgba(15, 10, 26, 0.9), rgba(21, 10, 36, 0.85))`
        }}
      />
      
      {/* Overlay com cor do período do dia */}
      <div 
        className={cn(
          "fixed inset-0 pointer-events-none transition-opacity duration-1000 opacity-30",
          `bg-gradient-to-br ${dynamicTheme.bgGradient}`
        )}
      />
      
      {/* Conteúdo */}
      <main className="relative min-h-screen pb-24">
        <div className="max-w-lg mx-auto px-4 py-4 space-y-4">
          
          {/* Header - altura fixa para evitar CLS */}
          <header className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-white text-xl">🦋</span>
              </div>
              <span className="text-white font-bold text-lg">Lévia</span>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Spin */}
              <button
                onClick={() => setShowSpin(true)}
                className={cn(
                  "relative p-2.5 rounded-xl transition-colors",
                  canSpin ? "bg-amber-500/20" : "bg-white/5"
                )}
              >
                <Gift className={cn("w-5 h-5", canSpin ? "text-amber-400" : "text-white/40")} />
                {canSpin && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full animate-pulse" />
                )}
              </button>
              
              {/* Status */}
              <div className="px-3 py-1.5 rounded-xl bg-white/5 flex items-center gap-1.5">
                <span className="text-purple-400">💎</span>
                <span className="text-white text-sm font-medium">{pearls}</span>
              </div>
            </div>
          </header>
          
          {/* Saudação - altura mínima fixa */}
          <section className="min-h-[60px]">
            <div className="flex items-center gap-2 mb-1">
              <TimeIcon className={cn(
                "w-5 h-5",
                dynamicTheme.timeOfDay === 'dawn' && "text-amber-400",
                dynamicTheme.timeOfDay === 'morning' && "text-yellow-400",
                dynamicTheme.timeOfDay === 'afternoon' && "text-orange-400",
                dynamicTheme.timeOfDay === 'evening' && "text-purple-400",
                dynamicTheme.timeOfDay === 'night' && "text-indigo-400"
              )} />
              <h1 className="text-xl font-bold">
                <span className="text-white">{greeting}, </span>
                <span 
                  className={cn(
                    "bg-clip-text text-transparent bg-gradient-to-r",
                    dynamicTheme.textGradient
                  )}
                  style={{
                    backgroundSize: '200% 100%',
                    animation: 'gradient-shift 3s ease-in-out infinite'
                  }}
                >
                  {displayName}
                </span>
              </h1>
            </div>
            <p className="text-white/60 text-sm">
              {evolution.streak > 0 
                ? `🔥 ${evolution.streak} dias de brilho!` 
                : dynamicTheme.motivation}
            </p>
          </section>
          
          {/* CSS para animação do gradiente */}
          <style jsx>{`
            @keyframes gradient-shift {
              0%, 100% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
            }
          `}</style>
          
          {/* Jornada (primeiros 7 dias) - altura reservada */}
          {!evolution.onboardingDone && (
            <section className="min-h-[120px]">
              <JourneyBanner day={evolution.journeyDay} />
            </section>
          )}
          
          {/* Stats Row - altura fixa */}
          <section className="grid grid-cols-2 gap-3 min-h-[70px]">
            <StreakBadge streak={evolution.streak} longest={evolution.longestStreak} />
            <PhaseBadge totalDays={evolution.totalDays} />
          </section>
          
          {/* Mensagem do Arquétipo */}
          {archetypeMessage && userArchetype && (
            <section className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{userArchetype.emoji}</span>
                <div className="flex-1">
                  <p className="text-xs text-purple-400 font-medium mb-1">{userArchetype.name}</p>
                  <p className="text-white/80 text-sm italic">"{archetypeMessage}"</p>
                </div>
              </div>
            </section>
          )}
          
          {/* 🎯 ONE BIG THING - Prioridade do Dia */}
          {todayHabits.length > 0 && (
            <section>
              <OneBigThing 
                habits={todayHabits}
                onComplete={handleComplete}
              />
            </section>
          )}
          
          {/* 🔮 FUTURE PACING - Visualização do Futuro */}
          {showFuturePacing && futurePacingMessage && journeyDay <= 21 && (
            <FuturePacingCard
              journeyDay={journeyDay}
              variant="compact"
              onDismiss={() => setShowFuturePacing(false)}
            />
          )}
          
          {/* Progresso do dia - altura fixa */}
          <section className="min-h-[72px]">
            <ProgressBar completed={completedCount} total={totalCount} />
          </section>
          
          {/* Hábitos */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-400" />
                Seus Rituais
              </h2>
              <button
                onClick={() => setShowCreateModal(true)}
                className="p-2 rounded-xl bg-purple-500/20 border border-purple-500/30"
              >
                <Plus className="w-4 h-4 text-purple-400" />
              </button>
            </div>
            
            {todayHabits.length === 0 ? (
              <div className="space-y-4">
                {/* Empty state com Double Bind */}
                <div className="text-center py-10 px-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-4xl mb-3 block">✨</span>
                  <h3 className="text-white font-semibold mb-1">Comece sua jornada</h3>
                  <p className="text-white/60 text-sm mb-4">Crie seu primeiro ritual</p>
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Criar Ritual
                  </button>
                </div>
                
                {/* 🔀 Double Bind - duas opções que levam à ação */}
                <DoubleBindCard
                  bind={doubleBind}
                  onSelectA={() => {
                    if (doubleBind.optionA.action === 'habits') setShowCreateModal(true)
                    else if (doubleBind.optionA.action === 'frequency') onNavigateToExplore?.()
                    else if (doubleBind.optionA.action === 'chat') onNavigateToChat?.()
                    else if (doubleBind.optionA.action === 'library') onNavigateToLibrary?.()
                  }}
                  onSelectB={() => {
                    if (doubleBind.optionB.action === 'habits') setShowCreateModal(true)
                    else if (doubleBind.optionB.action === 'frequency') onNavigateToExplore?.()
                    else if (doubleBind.optionB.action === 'chat') onNavigateToChat?.()
                    else if (doubleBind.optionB.action === 'library') onNavigateToLibrary?.()
                  }}
                />
              </div>
            ) : showRitualBlocks ? (
              /* 🌅🌤️🌙 RITUAL BLOCKS - Agrupamento por período */
              <RitualBlocks 
                habits={todayHabits}
                onComplete={handleComplete}
              />
            ) : (
              <div className="space-y-2">
                {todayHabits.map((habit) => {
                  const isCompleted = habit.completedDates?.includes(today)
                  
                  return (
                    <button
                      key={habit.id}
                      onClick={() => handleComplete(habit.id)}
                      className={cn(
                        "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                        isCompleted 
                          ? "bg-emerald-500/20 border border-emerald-500/30" 
                          : "bg-white/5 border border-white/10 active:scale-[0.98]"
                      )}
                    >
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center transition-colors",
                        isCompleted 
                          ? "bg-emerald-500 text-white" 
                          : "border-2 border-white/30"
                      )}>
                        {isCompleted && <Check className="w-4 h-4" />}
                      </div>
                      <span className="text-xl">{habit.emoji || "✨"}</span>
                      <span className={cn(
                        "flex-1 text-left font-medium",
                        isCompleted ? "text-emerald-400" : "text-white"
                      )}>
                        {habit.name}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </section>
          
          {/* Trigger da Lev.IA (quando humor negativo) */}
          {showLeviaTrigger && (
            <section className="p-4 rounded-2xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 relative">
              <button
                onClick={() => setShowLeviaTrigger(false)}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-white/10"
              >
                <X className="w-4 h-4 text-white/50" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-pink-500/30 flex items-center justify-center">
                  <span className="text-2xl">💜</span>
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">{trigger.message}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowLeviaTrigger(false)
                  onNavigateToChat?.()
                }}
                className="w-full mt-3 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium text-sm"
              >
                Conversar com Lev.IA
              </button>
            </section>
          )}
          
          {/* Entrada rápida no diário */}
          {showQuickNote ? (
            <section className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <textarea
                value={quickNote}
                onChange={(e) => setQuickNote(e.target.value)}
                placeholder="Como você está se sentindo agora?"
                className="w-full h-20 bg-transparent text-white placeholder-white/40 resize-none focus:outline-none text-sm"
                autoFocus
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => {
                    setShowQuickNote(false)
                    setQuickNote("")
                  }}
                  className="flex-1 py-2 rounded-xl bg-white/10 text-white/60 text-sm"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    if (quickNote.trim()) {
                      saveDiaryEntry(quickNote.trim())
                      setQuickNote("")
                      setShowQuickNote(false)
                      // Mini feedback
                      confetti({ particleCount: 20, spread: 40, origin: { y: 0.6 } })
                    }
                  }}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium text-sm"
                >
                  Salvar
                </button>
              </div>
            </section>
          ) : (
            <button
              onClick={() => setShowQuickNote(true)}
              className="w-full flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <PenLine className="w-5 h-5 text-purple-400" />
              </div>
              <div className="text-left flex-1">
                <p className="text-white font-medium text-sm">Como você está?</p>
                <p className="text-white/50 text-xs">Anote no diário</p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/30" />
            </button>
          )}
          
          {/* 🔥 SUNK COST - Retenção quando progresso parcial */}
          {completedCount > 0 && completedCount < totalCount && totalCount >= 2 && (
            <SunkCostCard
              journeyDay={journeyDay}
              completedHabits={completedCount}
              streak={evolution.streak}
            />
          )}
          
          {/* Ações rápidas */}
          <section className="grid grid-cols-2 gap-3">
            <button
              onClick={onNavigateToChat}
              className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/30"
            >
              <div className="w-10 h-10 rounded-xl bg-pink-500/30 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-pink-400" />
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-sm">Lev.IA</p>
                <p className="text-white/50 text-xs">Conversar</p>
              </div>
            </button>
            
            <button
              onClick={onNavigateToLibrary}
              className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Headphones className="w-5 h-5 text-purple-400" />
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-sm">Explorar</p>
                <p className="text-white/50 text-xs">Frequências & E-books</p>
              </div>
            </button>
            
            <button
              onClick={onNavigateToProgress}
              className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Flame className="w-5 h-5 text-amber-400" />
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-sm">Progresso</p>
                <p className="text-white/50 text-xs">Evolução & Diário</p>
              </div>
            </button>
            
            <button
              onClick={() => setShowSpin(true)}
              className={cn(
                "flex items-center gap-3 p-4 rounded-2xl border",
                canSpin 
                  ? "bg-gradient-to-br from-amber-500/20 to-orange-500/20 border-amber-500/30" 
                  : "bg-white/5 border-white/10 opacity-60"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                canSpin ? "bg-amber-500/30" : "bg-white/10"
              )}>
                <Gift className={cn("w-5 h-5", canSpin ? "text-amber-400" : "text-white/40")} />
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-sm">Giro da Sorte</p>
                <p className={cn("text-xs", canSpin ? "text-amber-400" : "text-white/50")}>
                  {canSpin ? "Disponível!" : "Amanhã"}
                </p>
              </div>
            </button>
          </section>
          
          {/* Fase Card (após onboarding) */}
          {evolution.onboardingDone && (
            <section className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30">
              <div className="flex items-center gap-3">
                <span className="text-3xl">
                  {PHASES.find(p => evolution.totalDays >= p.days)?.emoji || "🌱"}
                </span>
                <div className="flex-1">
                  <p className="text-white font-semibold">
                    {PHASES.find(p => evolution.totalDays >= p.days)?.name || "Semente"}
                  </p>
                  <p className="text-white/60 text-sm">
                    {evolution.totalDays} dias de brilho
                  </p>
                </div>
                <button
                  onClick={onNavigateToProgress}
                  className="p-2 rounded-xl bg-white/10"
                >
                  <ChevronRight className="w-5 h-5 text-white/70" />
                </button>
              </div>
            </section>
          )}
          
        </div>
      </main>
      
      {/* Modais - carregamento lazy */}
      {showCreateModal && (
        <CreateHabitModalLazy 
          onClose={() => setShowCreateModal(false)} 
        />
      )}
      
      {showSpin && (
        <SpinWheelLazy 
          isOpen={showSpin} 
          onClose={() => setShowSpin(false)} 
        />
      )}
    </>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// LAZY COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════

import dynamic from "next/dynamic"

const CreateHabitModalLazy = dynamic(
  () => import("@/components/create-habit-modal-lite").then(mod => ({ default: mod.CreateHabitModal })),
  { ssr: false }
)

const SpinWheelLazy = dynamic(
  () => import("@/components/daily-spin-premium").then(mod => ({ default: mod.DailySpinPremium })),
  { ssr: false }
)

export default HomePageOptimized
