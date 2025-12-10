"use client"

/**
 * 🎯 ROTINAS PAGE LITE - SEM FRAMER MOTION
 * Versão otimizada para performance
 */

import { useState, useEffect } from "react"
import { useUserStore } from "@/lib/store"
import { HabitCardLite } from "@/components/habit-card-lite"
import { CreateHabitModal } from "@/components/create-habit-modal-lite"
import { Plus, Crown, Sunrise, Sun, Moon, Clock, Droplets, Dumbbell, Apple, Check, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface RoutinesPageProps {
  onShowPaywall: () => void
}

const categories = [
  { id: "all", label: "Todas", icon: Clock },
  { id: "morning", label: "Manhã", icon: Sunrise },
  { id: "afternoon", label: "Tarde", icon: Sun },
  { id: "evening", label: "Noite", icon: Moon },
  { id: "vitality", label: "Vitalidade", icon: Dumbbell },
]

const vitalityHabits = [
  { id: "hydration", name: "Hidratação", emoji: "💧", description: "8 copos de água", icon: Droplets },
  { id: "movement", name: "Movimento 30min", emoji: "🏃‍♀️", description: "Qualquer atividade física", icon: Dumbbell },
  { id: "nutrition", name: "Alimentação Viva", emoji: "🥗", description: "Frutas e vegetais frescos", icon: Apple },
]

const suggestedRoutines = {
  morning: [
    { name: "Gratidão Matinal", emoji: "🙏", description: "3 coisas que você agradece", category: "morning" },
    { name: "Skincare AM", emoji: "✨", description: "Limpeza + hidratante + protetor", category: "morning" },
    { name: "Alongamento", emoji: "🧘‍♀️", description: "5 minutos de movimento suave", category: "morning" },
  ],
  afternoon: [
    { name: "Pausa Consciente", emoji: "🌸", description: "5 respirações profundas", category: "afternoon" },
    { name: "Lanche Nutritivo", emoji: "🍎", description: "Frutas ou oleaginosas", category: "afternoon" },
  ],
  evening: [
    { name: "Skincare PM", emoji: "🌙", description: "Limpeza + sérum + hidratante", category: "evening" },
    { name: "Chá Relaxante", emoji: "🍵", description: "Camomila ou erva-doce", category: "evening" },
    { name: "Diário de Reflexão", emoji: "📝", description: "Escrever sobre o dia", category: "evening" },
  ],
}

export function RoutinesPage({ onShowPaywall }: RoutinesPageProps) {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [localHabits, setLocalHabits] = useState<any[]>([])
  const { user, canAddMoreHabits, addHabit } = useUserStore()

  // Carregar hábitos do localStorage
  useEffect(() => {
    const loadHabits = () => {
      try {
        const stored = localStorage.getItem('levia_habits')
        if (stored) {
          setLocalHabits(JSON.parse(stored))
        }
      } catch (e) {
        console.error("[Routines] Error:", e)
      }
    }
    
    loadHabits()
    window.addEventListener('focus', loadHabits)
    window.addEventListener('habitsUpdated', loadHabits)
    return () => {
      window.removeEventListener('focus', loadHabits)
      window.removeEventListener('habitsUpdated', loadHabits)
    }
  }, [])

  const filteredHabits =
    selectedCategory === "all"
      ? localHabits
      : selectedCategory === "vitality"
        ? []
        : localHabits.filter((h) => h.category === selectedCategory || h.category === "anytime")

  const handleAddClick = () => {
    if (canAddMoreHabits()) {
      setShowCreateModal(true)
    } else {
      onShowPaywall()
    }
  }

  const handleToggle = (id: string) => {
    const today = new Date().toDateString()
    
    try {
      const stored = localStorage.getItem('levia_habits')
      if (!stored) return
      
      const allHabits = JSON.parse(stored)
      const updatedHabits = allHabits.map((h: any) => {
        if (h.id !== id) return h
        
        const isCompleted = h.completedDates?.includes(today)
        
        if (isCompleted) {
          return {
            ...h,
            completedDates: (h.completedDates || []).filter((d: string) => d !== today)
          }
        } else {
          const currentPearls = parseInt(localStorage.getItem('levia_total_pearls') || '0')
          localStorage.setItem('levia_total_pearls', (currentPearls + 5).toString())
          
          return {
            ...h,
            completedDates: [...(h.completedDates || []), today],
            streak: (h.streak || 0) + 1
          }
        }
      })
      
      localStorage.setItem('levia_habits', JSON.stringify(updatedHabits))
      setLocalHabits(updatedHabits)
      window.dispatchEvent(new CustomEvent('habitsUpdated'))
    } catch (e) {
      console.error("[Routines] Toggle error:", e)
    }
  }

  const handleAddSuggestedRoutine = (routine: { name: string; emoji: string; description: string; category: string }) => {
    if (localHabits.some((h) => h.name === routine.name)) return
    if (!canAddMoreHabits()) {
      onShowPaywall()
      return
    }

    addHabit({
      name: routine.name,
      emoji: routine.emoji,
      category: routine.category as any,
      frequency: "daily",
    })
    
    setTimeout(() => {
      const stored = localStorage.getItem('levia_habits')
      if (stored) setLocalHabits(JSON.parse(stored))
    }, 100)
  }

  const handleAddVitalityHabit = (habit: typeof vitalityHabits[0]) => {
    if (localHabits.some((h) => h.name === habit.name)) return
    if (!canAddMoreHabits()) {
      onShowPaywall()
      return
    }

    addHabit({
      name: habit.name,
      emoji: habit.emoji,
      category: "anytime",
      frequency: "daily",
    })
    
    setTimeout(() => {
      const stored = localStorage.getItem('levia_habits')
      if (stored) setLocalHabits(JSON.parse(stored))
    }, 100)
  }

  const habits = localHabits

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0612] via-[#0f0a15] to-[#150a1e]">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-900/40 via-transparent to-pink-900/30 px-4 pt-12 pb-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white">Meus Rituais</h1>
              <p className="text-purple-300/60">
                {habits.length} {habits.length === 1 ? "rotina" : "rotinas"} cadastradas
              </p>
            </div>
            <button
              onClick={handleAddClick}
              className="p-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30 active:scale-95 transition-transform"
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>

          {/* Category filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {categories.map((cat) => {
              const Icon = cat.icon
              const isActive = selectedCategory === cat.id

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all",
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/20"
                      : "bg-white/5 text-purple-200/70 border border-purple-500/20"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="px-4 py-6 max-w-lg mx-auto">
        {/* Free limit info */}
        {!user?.isPremium && (
          <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-2xl p-4 mb-6 border border-amber-500/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-amber-500/20">
                <Crown className="w-5 h-5 text-amber-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{habits.length}/3 rotinas no plano gratuito</p>
                <p className="text-xs text-amber-200/70">Atualize para Premium para rotinas ilimitadas</p>
              </div>
            </div>
            <div className="mt-3 h-2 bg-amber-900/50 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-300"
                style={{ width: `${(habits.length / 3) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Vitality category */}
        {selectedCategory === "vitality" && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-3">
                <Sparkles className="w-8 h-8 text-emerald-400" />
              </div>
              <h2 className="text-lg font-bold text-white">Rituais de Vitalidade</h2>
              <p className="text-white/50 text-sm">Cuide do seu corpo e energia</p>
            </div>

            <div className="space-y-3">
              {vitalityHabits.map((habit) => {
                const Icon = habit.icon
                const isAdded = localHabits.some((h) => h.name === habit.name)

                return (
                  <div
                    key={habit.id}
                    className={cn(
                      "p-4 rounded-2xl border transition-all",
                      isAdded
                        ? "bg-emerald-500/10 border-emerald-500/30"
                        : "bg-white/5 border-white/10"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        isAdded ? "bg-emerald-500/20" : "bg-white/5"
                      )}>
                        <Icon className={cn("w-6 h-6", isAdded ? "text-emerald-400" : "text-white/60")} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{habit.emoji}</span>
                          <h3 className="font-medium text-white">{habit.name}</h3>
                        </div>
                        <p className="text-white/50 text-sm">{habit.description}</p>
                      </div>
                      <button
                        onClick={() => handleAddVitalityHabit(habit)}
                        disabled={isAdded}
                        className={cn(
                          "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                          isAdded
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                        )}
                      >
                        {isAdded ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          "Adicionar"
                        )}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Habits list */}
        {selectedCategory !== "vitality" && filteredHabits.length > 0 && (
          <div className="space-y-3">
            {filteredHabits.map((habit) => (
              <HabitCardLite
                key={habit.id}
                habit={habit}
                onToggle={handleToggle}
              />
            ))}
          </div>
        )}

        {/* Suggested routines */}
        {selectedCategory !== "vitality" && selectedCategory !== "all" && (
          <div className="mt-8 space-y-4">
            <h3 className="text-lg font-semibold text-white">Rituais Sugeridos</h3>
            <div className="space-y-3">
              {(suggestedRoutines[selectedCategory as keyof typeof suggestedRoutines] || []).map((routine, index) => {
                const isAdded = localHabits.some((h) => h.name === routine.name)

                return (
                  <div
                    key={index}
                    className={cn(
                      "p-4 rounded-2xl border transition-all",
                      isAdded
                        ? "bg-emerald-900/50 border-emerald-500/50"
                        : "bg-slate-900 border-slate-600"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{routine.emoji}</span>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white">{routine.name}</h4>
                        <p className="text-slate-300 text-sm">{routine.description}</p>
                      </div>
                      <button
                        onClick={() => handleAddSuggestedRoutine(routine)}
                        disabled={isAdded}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                          isAdded
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-purple-600 text-white hover:bg-purple-500"
                        )}
                      >
                        {isAdded ? <Check className="w-4 h-4" /> : "Adicionar"}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Empty state */}
        {selectedCategory !== "vitality" && filteredHabits.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto rounded-full bg-slate-800 flex items-center justify-center mb-4">
              <Sparkles className="w-10 h-10 text-slate-500" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Nenhuma rotina ainda</h3>
            <p className="text-slate-400 text-sm mb-4">
              Comece criando sua primeira rotina
            </p>
            <button
              onClick={handleAddClick}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium"
            >
              Criar Rotina
            </button>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <CreateHabitModal 
          onClose={() => {
            setShowCreateModal(false)
            setTimeout(() => {
              const stored = localStorage.getItem('levia_habits')
              if (stored) setLocalHabits(JSON.parse(stored))
            }, 100)
          }} 
        />
      )}
    </div>
  )
}

export default RoutinesPage
