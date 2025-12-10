"use client"

/**
 * ➕ CREATE HABIT MODAL - CSS PURO
 * Sem Framer Motion para melhor performance
 * + Baby Steps (Ciência Comportamental)
 */

import { useState, useEffect } from "react"
import { useUserStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Clock, Lock } from "lucide-react"
import { cn } from "@/lib/utils"
import { canAddHabitBabySteps, getDaysSinceStart, getBabyStepsConfig, playSound } from "@/lib/behavior-system"

interface CreateHabitModalProps {
  onClose: () => void
}

const emojiOptions = ["💧", "🧘", "📚", "🏃", "🥗", "😴", "🧹", "💊", "🎨", "✍️", "🌸", "☀️"]

const categoryOptions = [
  { id: "morning", label: "Manhã", emoji: "🌅" },
  { id: "afternoon", label: "Tarde", emoji: "☀️" },
  { id: "evening", label: "Noite", emoji: "🌙" },
  { id: "anytime", label: "Qualquer hora", emoji: "⏰" },
]

const frequencyOptions = [
  { id: "daily", label: "Todos os dias", emoji: "📅" },
  { id: "weekdays", label: "Dias úteis", emoji: "💼" },
  { id: "weekends", label: "Fim de semana", emoji: "🎉" },
]

const dayOptions = [
  { id: "monday", label: "Segunda" },
  { id: "tuesday", label: "Terça" },
  { id: "wednesday", label: "Quarta" },
  { id: "thursday", label: "Quinta" },
  { id: "friday", label: "Sexta" },
  { id: "saturday", label: "Sábado" },
  { id: "sunday", label: "Domingo" },
]

export function CreateHabitModal({ onClose }: CreateHabitModalProps) {
  const [name, setName] = useState("")
  const [emoji, setEmoji] = useState("💧")
  const [category, setCategory] = useState<"morning" | "afternoon" | "evening" | "anytime">("anytime")
  const [frequency, setFrequency] = useState<string>("daily")
  const [showDayPicker, setShowDayPicker] = useState(false)
  const [time, setTime] = useState("")
  const [isVisible, setIsVisible] = useState(false)
  const { addHabit, habits } = useUserStore()
  
  // Baby Steps - verificar se pode adicionar mais hábitos
  const babyStepsCheck = canAddHabitBabySteps(habits.length)
  const journeyDay = getDaysSinceStart()
  const babyStepsConfig = getBabyStepsConfig()

  // Animação de entrada
  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true))
  }, [])

  const handleSubmit = () => {
    if (!name.trim()) return
    
    // Verificar Baby Steps
    if (!babyStepsCheck.canAdd) {
      playSound('notification')
      return
    }

    playSound('unlock')
    addHabit({
      name: name.trim(),
      emoji,
      category,
      frequency: frequency as any,
      time: time || undefined,
    })

    onClose()
  }

  const handleFrequencyChange = (freq: string) => {
    if (freq === "specific") {
      setShowDayPicker(true)
    } else {
      setShowDayPicker(false)
      setFrequency(freq)
    }
  }

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(onClose, 200)
  }

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity duration-200",
        isVisible ? "opacity-100" : "opacity-0"
      )}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div
        className={cn(
          "w-full sm:max-w-md bg-card rounded-t-3xl sm:rounded-3xl shadow-2xl border border-border relative max-h-[85vh] flex flex-col transition-transform duration-300 ease-out",
          isVisible ? "translate-y-0" : "translate-y-full"
        )}
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-rose-400 to-purple-400 rounded-t-3xl" />
        
        {/* Conteúdo scrollável */}
        <div className="flex-1 overflow-y-auto p-6 pb-4">

          <button 
            onClick={handleClose} 
            aria-label="Fechar" 
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>

          <h2 className="text-xl font-bold text-foreground mb-4">Nova Rotina</h2>
          
          {/* Baby Steps Info */}
          <div className={cn(
            "mb-6 p-3 rounded-xl border text-sm",
            babyStepsCheck.canAdd 
              ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800"
              : "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800"
          )}>
            <div className="flex items-center gap-2 mb-1">
              {babyStepsCheck.canAdd ? (
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                  🌱 Dia {journeyDay} da Jornada
                </span>
              ) : (
                <span className="text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1">
                  <Lock className="w-4 h-4" /> Limite atingido
                </span>
              )}
            </div>
            <p className="text-muted-foreground text-xs">
              {babyStepsCheck.canAdd 
                ? `${habits.length}/${babyStepsConfig.maxHabits} hábitos • ${babyStepsConfig.message}`
                : babyStepsCheck.message
              }
            </p>
          </div>

          {/* Emoji picker */}
          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-3 block">Escolha um ícone</label>
            <div className="flex flex-wrap gap-2">
              {emojiOptions.map((e) => (
                <button
                  key={e}
                  onClick={() => setEmoji(e)}
                  className={cn(
                    "w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95",
                    emoji === e 
                      ? "bg-gradient-to-br from-amber-400 to-rose-400 shadow-lg" 
                      : "bg-muted hover:bg-muted/80"
                  )}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Name input */}
          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-3 block">Nome da rotina</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Beber água, Meditar, Ler..."
              className="rounded-xl py-6"
            />
          </div>

          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-3 block">Horário (opcional)</label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="rounded-xl py-6 pl-10"
              />
            </div>
          </div>

          {/* Category picker */}
          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-3 block">Quando fazer?</label>
            <div className="grid grid-cols-2 gap-2">
              {categoryOptions.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id as typeof category)}
                  className={cn(
                    "p-3 rounded-xl flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]",
                    category === cat.id
                      ? "bg-gradient-to-br from-amber-100 to-rose-100 dark:from-amber-900/40 dark:to-rose-900/40 border-2 border-amber-400"
                      : "bg-muted hover:bg-muted/80 border-2 border-transparent"
                  )}
                >
                  <span className="text-xl">{cat.emoji}</span>
                  <span className="font-medium text-foreground">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-3 block">Frequência</label>
            <div className="space-y-2">
              {frequencyOptions.map((freq) => (
                <button
                  key={freq.id}
                  onClick={() => handleFrequencyChange(freq.id)}
                  className={cn(
                    "w-full p-3 rounded-xl flex items-center gap-3 transition-all hover:scale-[1.01] active:scale-[0.99]",
                    frequency === freq.id && !showDayPicker
                      ? "bg-gradient-to-br from-amber-100 to-rose-100 dark:from-amber-900/40 dark:to-rose-900/40 border-2 border-amber-400"
                      : "bg-muted hover:bg-muted/80 border-2 border-transparent"
                  )}
                >
                  <span className="text-xl">{freq.emoji}</span>
                  <span className="font-medium text-foreground">{freq.label}</span>
                </button>
              ))}

              {/* Specific day option */}
              <button
                onClick={() => handleFrequencyChange("specific")}
                className={cn(
                  "w-full p-3 rounded-xl flex items-center gap-3 transition-all hover:scale-[1.01] active:scale-[0.99]",
                  showDayPicker
                    ? "bg-gradient-to-br from-amber-100 to-rose-100 dark:from-amber-900/40 dark:to-rose-900/40 border-2 border-amber-400"
                    : "bg-muted hover:bg-muted/80 border-2 border-transparent"
                )}
              >
                <span className="text-xl">📌</span>
                <span className="font-medium text-foreground">Dia específico</span>
              </button>
            </div>

            {/* Day picker */}
            {showDayPicker && (
              <div className="mt-3 flex flex-wrap gap-2 anim-fade-in">
                {dayOptions.map((day) => (
                  <button
                    key={day.id}
                    onClick={() => setFrequency(day.id)}
                    className={cn(
                      "px-3 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 active:scale-95",
                      frequency === day.id
                        ? "bg-gradient-to-br from-amber-400 to-rose-400 text-white"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    )}
                  >
                    {day.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {/* Botão fixo no bottom */}
        <div className="p-4 pt-2 pb-24 sm:pb-4 border-t border-border bg-card rounded-b-3xl safe-area-inset-bottom">
          <Button
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="w-full bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white rounded-xl py-6 font-medium disabled:opacity-50"
          >
            Criar rotina
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CreateHabitModal
