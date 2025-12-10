"use client"

/**
 * 🎯 HABIT CARD LITE - SEM FRAMER MOTION
 * Versão otimizada para performance
 */

import { useState } from "react"
import { Check, Trash2, Flame } from "lucide-react"
import { cn } from "@/lib/utils"
import { Habit } from "@/lib/store"
import confetti from "canvas-confetti"
import { playSound, getCelebrationMessage } from "@/lib/behavior-system"

interface HabitCardLiteProps {
  habit: Habit
  onToggle: (id: string) => void
  onDelete?: (id: string) => void
  showDelete?: boolean
}

export function HabitCardLite({ 
  habit, 
  onToggle, 
  onDelete,
  showDelete = false,
}: HabitCardLiteProps) {
  const [showReward, setShowReward] = useState(false)
  
  const today = new Date().toDateString()
  const isCompletedToday = habit.completedDates?.includes(today) ?? false
  
  // Calcular streak simples
  const habitStreak = habit.streak || 0

  const handleComplete = () => {
    if (isCompletedToday) {
      // Desmarcar
      playSound('uncheck')
      onToggle(habit.id)
      return
    }
    
    // Marcar como completo
    playSound('check')
    onToggle(habit.id)
    
    // Feedback visual
    setShowReward(true)
    setTimeout(() => setShowReward(false), 1500)
    
    // Mini confetti
    confetti({
      particleCount: 25,
      spread: 40,
      origin: { y: 0.7 },
      colors: ['#a855f7', '#ec4899', '#f59e0b']
    })
  }

  return (
    <div
      className={cn(
        "relative p-4 rounded-2xl border transition-all duration-200",
        isCompletedToday
          ? "bg-emerald-900/60 border-emerald-500/50"
          : "bg-slate-900 border-slate-600 hover:border-purple-500/50"
      )}
    >
      <div className="flex items-center gap-3">
        {/* Checkbox */}
        <button
          onClick={handleComplete}
          className={cn(
            "w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0",
            isCompletedToday
              ? "bg-emerald-500 text-white"
              : "border-2 border-slate-400 hover:border-purple-400"
          )}
        >
          {isCompletedToday && <Check className="w-4 h-4" />}
        </button>

        {/* Emoji */}
        <span className="text-2xl">{habit.emoji || "✨"}</span>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className={cn(
            "font-semibold truncate transition-colors",
            isCompletedToday ? "text-emerald-300" : "text-white"
          )}>
            {habit.name}
          </h3>
          
          {habitStreak > 0 && (
            <div className="flex items-center gap-1 mt-0.5">
              <Flame className="w-3 h-3 text-orange-400" />
              <span className="text-xs text-orange-400 font-medium">{habitStreak} dias</span>
            </div>
          )}
        </div>

        {/* Delete button */}
        {showDelete && onDelete && (
          <button
            onClick={() => onDelete(habit.id)}
            className="p-2 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Reward popup */}
      {showReward && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl">
          <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-medium text-sm">
            <span>+5</span>
            <span>💎</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default HabitCardLite
