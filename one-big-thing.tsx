"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🎯 ONE BIG THING - Sua Prioridade do Dia
 * ═══════════════════════════════════════════════════════════════════════════
 * Técnica: Foco (Fabulous)
 * 
 * Usuárias com TDAH/ansiedade se sentem sobrecarregadas por listas longas.
 * Escolher UMA prioridade reduz paralisia e aumenta conclusão.
 */

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Target, Check, Sparkles, ChevronRight, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Habit } from "@/lib/store"
import { playSound } from "@/lib/behavior-system"
import confetti from "canvas-confetti"

interface OneBigThingProps {
  habits: Habit[]
  onComplete: (habitId: string) => void
  className?: string
}

/**
 * Obtém a prioridade do dia salva
 */
export function getTodaysPriority(): string | null {
  if (typeof window === 'undefined') return null
  
  const saved = localStorage.getItem('levia_one_big_thing')
  if (!saved) return null
  
  try {
    const { habitId, date } = JSON.parse(saved)
    const today = new Date().toDateString()
    
    // Verificar se é do dia atual
    if (date === today) {
      return habitId
    }
    return null
  } catch {
    return null
  }
}

/**
 * Salva a prioridade do dia
 */
export function saveTodaysPriority(habitId: string): void {
  if (typeof window === 'undefined') return
  
  localStorage.setItem('levia_one_big_thing', JSON.stringify({
    habitId,
    date: new Date().toDateString()
  }))
}

/**
 * Remove a prioridade do dia
 */
export function clearTodaysPriority(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem('levia_one_big_thing')
}

export function OneBigThing({ habits, onComplete, className }: OneBigThingProps) {
  const [priorityId, setPriorityId] = useState<string | null>(null)
  const [showPicker, setShowPicker] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  
  const today = new Date().toDateString()
  
  // Carregar prioridade salva
  useEffect(() => {
    const saved = getTodaysPriority()
    setPriorityId(saved)
  }, [])
  
  // Encontrar o hábito prioritário
  const priorityHabit = habits.find(h => h.id === priorityId)
  
  // Verificar se está completo
  useEffect(() => {
    if (priorityHabit) {
      setIsCompleted(priorityHabit.completedDates?.includes(today) ?? false)
    }
  }, [priorityHabit, today])
  
  // Hábitos disponíveis para hoje (não completados)
  const availableHabits = habits.filter(h => !h.completedDates?.includes(today))
  
  const handleSelectPriority = (habitId: string) => {
    setPriorityId(habitId)
    saveTodaysPriority(habitId)
    setShowPicker(false)
    playSound('unlock')
  }
  
  const handleComplete = () => {
    if (!priorityId) return
    
    onComplete(priorityId)
    setIsCompleted(true)
    playSound('celebration')
    
    // Confetti especial para One Big Thing
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#EC4899', '#8B5CF6', '#10B981']
    })
  }
  
  const handleClear = () => {
    clearTodaysPriority()
    setPriorityId(null)
    setIsCompleted(false)
  }
  
  // Se já completou a prioridade do dia
  if (isCompleted && priorityHabit) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30",
          className
        )}
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg">
            <Check className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-emerald-400 font-medium uppercase tracking-wider mb-1">
              ✨ Prioridade Concluída!
            </p>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              {priorityHabit.emoji} {priorityHabit.name}
            </h3>
            <p className="text-emerald-300/70 text-sm mt-1">
              Você arrasou hoje! 🎉
            </p>
          </div>
        </div>
        
        {/* Decorative sparkles */}
        <div className="absolute top-2 right-2 text-2xl animate-pulse">✨</div>
      </motion.div>
    )
  }
  
  // Se já tem prioridade selecionada
  if (priorityHabit) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30",
          className
        )}
      >
        {/* Clear button */}
        <button
          onClick={handleClear}
          className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4 text-white/50" />
        </button>
        
        <div className="flex items-center gap-4">
          <button
            onClick={handleComplete}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg hover:scale-105 transition-transform active:scale-95"
          >
            <Target className="w-7 h-7 text-white" />
          </button>
          <div className="flex-1">
            <p className="text-xs text-amber-400 font-medium uppercase tracking-wider mb-1">
              🎯 Sua Prioridade Hoje
            </p>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              {priorityHabit.emoji} {priorityHabit.name}
            </h3>
            <p className="text-amber-200/70 text-sm mt-1">
              Foque nisso primeiro. O resto é bônus.
            </p>
          </div>
        </div>
        
        {/* Complete button */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleComplete}
          className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg"
        >
          <Check className="w-5 h-5" />
          Completar Prioridade
        </motion.button>
      </motion.div>
    )
  }
  
  // Se não tem prioridade - mostrar seletor
  return (
    <>
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowPicker(true)}
        className={cn(
          "w-full relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-left",
          className
        )}
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-lg">
            <Target className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-purple-400 font-medium uppercase tracking-wider mb-1">
              🎯 One Big Thing
            </p>
            <h3 className="text-lg font-bold text-white">
              Qual sua prioridade hoje?
            </h3>
            <p className="text-purple-200/70 text-sm mt-1">
              Escolha UMA coisa para focar
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-purple-400" />
        </div>
      </motion.button>
      
      {/* Picker Modal */}
      <AnimatePresence>
        {showPicker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowPicker(false)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-slate-900 rounded-t-3xl sm:rounded-3xl p-6 border border-white/10"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">🎯 Escolha sua Prioridade</h2>
                  <p className="text-white/60 text-sm">O que é mais importante hoje?</p>
                </div>
                <button
                  onClick={() => setShowPicker(false)}
                  className="p-2 rounded-full hover:bg-white/10"
                >
                  <X className="w-5 h-5 text-white/50" />
                </button>
              </div>
              
              <div className="space-y-2 max-h-[50vh] overflow-y-auto">
                {availableHabits.length > 0 ? (
                  availableHabits.map((habit) => (
                    <motion.button
                      key={habit.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelectPriority(habit.id)}
                      className="w-full p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-3 transition-colors"
                    >
                      <span className="text-2xl">{habit.emoji}</span>
                      <span className="text-white font-medium flex-1 text-left">{habit.name}</span>
                      <ChevronRight className="w-5 h-5 text-white/30" />
                    </motion.button>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Sparkles className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                    <p className="text-white font-medium">Todos os hábitos completos!</p>
                    <p className="text-white/60 text-sm">Você já arrasou hoje 🎉</p>
                  </div>
                )}
              </div>
              
              <p className="text-center text-white/40 text-xs mt-4">
                Dica: Escolha o que mais vai impactar seu dia
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/**
 * Versão compacta para a home
 */
interface OneBigThingCompactProps {
  habits: Habit[]
  onComplete: (habitId: string) => void
  onSelect: () => void
}

export function OneBigThingCompact({ habits, onComplete, onSelect }: OneBigThingCompactProps) {
  const [priorityId, setPriorityId] = useState<string | null>(null)
  const [isCompleted, setIsCompleted] = useState(false)
  
  const today = new Date().toDateString()
  
  useEffect(() => {
    setPriorityId(getTodaysPriority())
  }, [])
  
  const priorityHabit = habits.find(h => h.id === priorityId)
  
  useEffect(() => {
    if (priorityHabit) {
      setIsCompleted(priorityHabit.completedDates?.includes(today) ?? false)
    }
  }, [priorityHabit, today])
  
  if (isCompleted && priorityHabit) {
    return (
      <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
        <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
          <Check className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-xs text-emerald-400">Prioridade ✓</p>
          <p className="text-white font-medium text-sm">{priorityHabit.emoji} {priorityHabit.name}</p>
        </div>
      </div>
    )
  }
  
  if (priorityHabit) {
    return (
      <button
        onClick={() => onComplete(priorityId!)}
        className="w-full flex items-center gap-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
          <Target className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 text-left">
          <p className="text-xs text-amber-400">🎯 Prioridade</p>
          <p className="text-white font-medium text-sm">{priorityHabit.emoji} {priorityHabit.name}</p>
        </div>
        <Check className="w-5 h-5 text-amber-400" />
      </button>
    )
  }
  
  return (
    <button
      onClick={onSelect}
      className="w-full flex items-center gap-3 p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 transition-colors"
    >
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
        <Target className="w-5 h-5 text-white" />
      </div>
      <div className="flex-1 text-left">
        <p className="text-xs text-purple-400">🎯 One Big Thing</p>
        <p className="text-white font-medium text-sm">Definir prioridade do dia</p>
      </div>
      <ChevronRight className="w-5 h-5 text-purple-400" />
    </button>
  )
}

export default OneBigThing
