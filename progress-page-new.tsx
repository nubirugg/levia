"use client"

// ═══════════════════════════════════════════════════════════════════════════
// 📈 LÉVIA - PÁGINA DE PROGRESSO
// Estatísticas, evolução e diário em um lugar
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useEffect } from "react"
import { 
  Flame, Trophy, Calendar, Target, ChevronRight, Plus,
  BookOpen, TrendingUp, Star, Check
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useUserStore } from "@/lib/store"
import { saveDiaryEntry, useLeviaContext } from "@/lib/levia-context"

// ═══════════════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════════════

interface DiaryEntry {
  id: string
  date: string
  content: string
  mood?: string
}

// ═══════════════════════════════════════════════════════════════════════════
// CONSTANTES
// ═══════════════════════════════════════════════════════════════════════════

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

const BADGES = [
  { id: "first-habit", name: "Primeiro Passo", emoji: "👣", description: "Completou primeiro hábito" },
  { id: "streak-3", name: "Início Promissor", emoji: "🔥", description: "3 dias seguidos" },
  { id: "streak-7", name: "Uma Semana", emoji: "⭐", description: "7 dias seguidos" },
  { id: "streak-14", name: "Duas Semanas", emoji: "🌟", description: "14 dias seguidos" },
  { id: "streak-21", name: "Hábito Formado", emoji: "💎", description: "21 dias seguidos" },
  { id: "streak-30", name: "Guerreira", emoji: "⚔️", description: "30 dias seguidos" },
  { id: "perfect-day", name: "Dia Perfeito", emoji: "🏆", description: "100% dos hábitos" },
  { id: "early-bird", name: "Madrugadora", emoji: "🌅", description: "Hábito antes das 7h" },
  { id: "night-owl", name: "Coruja", emoji: "🦉", description: "Hábito após 22h" },
  { id: "explorer", name: "Exploradora", emoji: "🗺️", description: "Usou todas as features" },
  { id: "writer", name: "Escritora", emoji: "✍️", description: "10 entradas no diário" },
]

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════

export function ProgressPageNew() {
  const [activeTab, setActiveTab] = useState<"stats" | "badges" | "diary">("stats")
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([])
  const [newEntry, setNewEntry] = useState("")
  const [showEntryForm, setShowEntryForm] = useState(false)
  
  const { user, getHabitsForToday, getMaxStreak } = useUserStore()
  const { context } = useLeviaContext()
  
  // Carregar diário
  useEffect(() => {
    if (typeof window === "undefined") return
    const saved = localStorage.getItem("levia_diary")
    if (saved) {
      setDiaryEntries(JSON.parse(saved))
    }
  }, [])
  
  // Dados calculados
  const todayHabits = getHabitsForToday()
  const today = new Date().toISOString().split("T")[0]
  const completedToday = todayHabits.filter(h => h.completedDates?.includes(today)).length
  const totalHabits = todayHabits.length
  const todayPercent = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0
  
  // Dados do contexto (com fallback para valores padrão)
  const streak = context?.currentStreak ?? 0
  const longestStreak = context?.longestStreak ?? 0
  const totalDays = context?.totalDaysActive ?? 0
  
  // Dados do localStorage
  const [stats, setStats] = useState({ totalHabitsCompleted: 0, perfectDays: 0 })
  
  useEffect(() => {
    if (typeof window === "undefined") return
    const evolution = localStorage.getItem("levia_evolution")
    if (evolution) {
      const data = JSON.parse(evolution)
      setStats({
        totalHabitsCompleted: data.totalHabitsCompleted || 0,
        perfectDays: data.perfectDays || 0
      })
    }
  }, [])
  
  const totalHabitsCompleted = stats.totalHabitsCompleted
  const perfectDays = stats.perfectDays
  
  // Fase atual
  const currentPhase = PHASES.find((p, i) => {
    const nextPhase = PHASES[i + 1]
    if (!nextPhase) return true
    return totalDays >= p.days && totalDays < nextPhase.days
  }) || PHASES[0]
  
  const nextPhase = PHASES[PHASES.findIndex(p => p.id === currentPhase.id) + 1]
  const daysToNext = nextPhase ? nextPhase.days - totalDays : 0
  const phaseProgress = nextPhase 
    ? ((totalDays - currentPhase.days) / (nextPhase.days - currentPhase.days)) * 100
    : 100
  
  // Badges conquistadas (simplificado)
  const earnedBadges = BADGES.filter(badge => {
    if (badge.id === "first-habit" && totalHabitsCompleted >= 1) return true
    if (badge.id === "streak-3" && longestStreak >= 3) return true
    if (badge.id === "streak-7" && longestStreak >= 7) return true
    if (badge.id === "streak-14" && longestStreak >= 14) return true
    if (badge.id === "streak-21" && longestStreak >= 21) return true
    if (badge.id === "streak-30" && longestStreak >= 30) return true
    if (badge.id === "perfect-day" && perfectDays >= 1) return true
    if (badge.id === "writer" && diaryEntries.length >= 10) return true
    return false
  })
  
  // Últimos 7 dias
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    const dateStr = date.toISOString().split("T")[0]
    const dayNames = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]
    
    // Verificar hábitos completados nesse dia
    let completed = 0
    let total = 0
    todayHabits.forEach(h => {
      total++
      if (h.completedDates?.includes(dateStr)) completed++
    })
    
    return {
      day: dayNames[date.getDay()],
      date: dateStr,
      completed,
      total,
      isToday: dateStr === today
    }
  })
  
  // Salvar entrada de diário
  const handleSaveDiary = () => {
    if (!newEntry.trim()) return
    
    saveDiaryEntry(newEntry.trim())
    
    // Atualizar local
    const entry: DiaryEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      content: newEntry.trim()
    }
    setDiaryEntries(prev => [...prev, entry])
    setNewEntry("")
    setShowEntryForm(false)
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pb-24">
      <div className="max-w-lg mx-auto px-4 py-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Seu Progresso</h1>
            <p className="text-white/50 text-sm">Acompanhe sua evolução ✨</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/20">
            <span className="text-amber-400">💎</span>
            <span className="text-white font-medium">{user?.pearls || 0}</span>
          </div>
        </div>
        
        {/* Card de Streak */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm mb-1">Streak Atual</p>
              <div className="flex items-center gap-2">
                <Flame className="w-8 h-8 text-orange-400" />
                <span className="text-4xl font-bold text-white">{streak}</span>
                <span className="text-white/60">dias</span>
              </div>
              <p className="text-white/50 text-xs mt-2">
                Próximo marco: {streak < 3 ? "3" : streak < 7 ? "7" : streak < 14 ? "14" : streak < 21 ? "21" : "30"} dias
              </p>
            </div>
            <div className="text-right">
              <p className="text-white/40 text-xs">Recorde</p>
              <p className="text-2xl font-bold text-amber-400">{longestStreak}</p>
              {streak >= longestStreak && streak > 0 && (
                <span className="text-amber-400 text-xs">🔥 NOVO!</span>
              )}
            </div>
          </div>
        </div>
        
        {/* Fase de Evolução */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{currentPhase.emoji}</span>
            <div>
              <h3 className="text-white font-semibold">{currentPhase.name}</h3>
              {nextPhase && (
                <p className="text-white/50 text-sm">{daysToNext} dias para {nextPhase.emoji} {nextPhase.name}</p>
              )}
            </div>
          </div>
          {nextPhase && (
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all"
                style={{ width: `${phaseProgress}%` }}
              />
            </div>
          )}
        </div>
        
        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-white/5 rounded-2xl mb-6">
          {[
            { id: "stats", label: "Estatísticas", icon: TrendingUp },
            { id: "badges", label: "Conquistas", icon: Trophy },
            { id: "diary", label: "Diário", icon: BookOpen },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-medium transition-all",
                activeTab === tab.id
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  : "text-white/60 hover:text-white"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* Content */}
        {activeTab === "stats" && (
          <div className="space-y-6">
            {/* Grid de Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <span className="text-white/60 text-sm">Dias Ativos</span>
                </div>
                <p className="text-2xl font-bold text-white">{totalDays}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-purple-400" />
                  <span className="text-white/60 text-sm">Hábitos Feitos</span>
                </div>
                <p className="text-2xl font-bold text-white">{totalHabitsCompleted}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-4 h-4 text-amber-400" />
                  <span className="text-white/60 text-sm">Dias Perfeitos</span>
                </div>
                <p className="text-2xl font-bold text-white">{perfectDays}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-4 h-4 text-pink-400" />
                  <span className="text-white/60 text-sm">Conquistas</span>
                </div>
                <p className="text-2xl font-bold text-white">{earnedBadges.length}/{BADGES.length}</p>
              </div>
            </div>
            
            {/* Últimos 7 dias */}
            <div>
              <h3 className="text-white font-semibold mb-3">Últimos 7 dias</h3>
              <div className="flex gap-2">
                {last7Days.map(day => (
                  <div 
                    key={day.date}
                    className={cn(
                      "flex-1 flex flex-col items-center gap-2 py-3 rounded-xl",
                      day.isToday ? "bg-purple-500/20 border border-purple-500/30" : "bg-white/5"
                    )}
                  >
                    <span className="text-white/50 text-xs">{day.day}</span>
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center",
                      day.completed === day.total && day.total > 0
                        ? "bg-emerald-500 text-white"
                        : day.completed > 0
                        ? "bg-purple-500/50 text-white"
                        : "bg-white/10"
                    )}>
                      {day.completed === day.total && day.total > 0 ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <span className="text-xs text-white/50">{day.completed}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {activeTab === "badges" && (
          <div className="grid grid-cols-3 gap-3">
            {BADGES.map(badge => {
              const earned = earnedBadges.some(b => b.id === badge.id)
              
              return (
                <div
                  key={badge.id}
                  className={cn(
                    "p-4 rounded-2xl text-center transition-all",
                    earned
                      ? "bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30"
                      : "bg-white/5 border border-white/10 opacity-50"
                  )}
                >
                  <span className={cn("text-3xl block mb-2", !earned && "grayscale")}>
                    {badge.emoji}
                  </span>
                  <p className="text-white text-xs font-medium">{badge.name}</p>
                </div>
              )
            })}
          </div>
        )}
        
        {activeTab === "diary" && (
          <div className="space-y-4">
            {/* Botão de nova entrada */}
            {!showEntryForm ? (
              <button
                onClick={() => setShowEntryForm(true)}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-white font-medium hover:from-purple-500/30 hover:to-pink-500/30 transition-all"
              >
                <Plus className="w-5 h-5" />
                Nova entrada no diário
              </button>
            ) : (
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <textarea
                  value={newEntry}
                  onChange={(e) => setNewEntry(e.target.value)}
                  placeholder="Como você está se sentindo? O que aconteceu hoje?"
                  className="w-full h-32 bg-transparent text-white placeholder-white/40 resize-none focus:outline-none"
                  autoFocus
                />
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => setShowEntryForm(false)}
                    className="flex-1 py-2 rounded-xl bg-white/10 text-white/60"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSaveDiary}
                    className="flex-1 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium"
                  >
                    Salvar
                  </button>
                </div>
              </div>
            )}
            
            {/* Entradas */}
            {diaryEntries.length === 0 ? (
              <div className="text-center py-12 text-white/50">
                <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>Seu diário está vazio</p>
                <p className="text-sm">Comece a escrever sobre sua jornada</p>
              </div>
            ) : (
              <div className="space-y-3">
                {[...diaryEntries].reverse().slice(0, 10).map(entry => (
                  <div
                    key={entry.id}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10"
                  >
                    <p className="text-white/40 text-xs mb-2">
                      {new Date(entry.date).toLocaleDateString("pt-BR", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </p>
                    <p className="text-white/80">{entry.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        
      </div>
    </div>
  )
}

export default ProgressPageNew
