"use client"

/**
 * 🎨 GENERATIVE UI COMPONENTS
 * Componentes interativos que a Lev.IA pode renderizar no chat
 */

import { useState, useEffect, useRef } from "react"
import { 
  Play, Pause, Check, Heart, Sparkles, 
  Clock, Flame, Music, BookOpen, Wind, Plus, X,
  TrendingUp, Award, Zap, Volume2, VolumeX
} from "lucide-react"
import { cn } from "@/lib/utils"

// ═══════════════════════════════════════════════════════════════════════════
// 🎵 FREQUENCY PLAYER
// ═══════════════════════════════════════════════════════════════════════════

interface FrequencyPlayerProps {
  hz: number
  title: string
  duration: number
  onPlay?: () => void
}

export function FrequencyPlayer({ hz, title, duration, onPlay }: FrequencyPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorRef = useRef<OscillatorNode | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const getHzColor = () => {
    if (hz <= 432) return "from-purple-500 to-violet-600"
    if (hz <= 528) return "from-pink-500 to-rose-600"
    if (hz <= 639) return "from-rose-500 to-red-600"
    if (hz <= 777) return "from-amber-500 to-orange-600"
    return "from-orange-500 to-red-600"
  }

  const startFrequency = () => {
    try {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      const ctx = audioContextRef.current
      
      oscillatorRef.current = ctx.createOscillator()
      oscillatorRef.current.frequency.setValueAtTime(hz, ctx.currentTime)
      oscillatorRef.current.type = "sine"
      
      gainNodeRef.current = ctx.createGain()
      gainNodeRef.current.gain.setValueAtTime(0, ctx.currentTime)
      gainNodeRef.current.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 2)
      
      oscillatorRef.current.connect(gainNodeRef.current)
      gainNodeRef.current.connect(ctx.destination)
      oscillatorRef.current.start()
      
      setIsPlaying(true)
      onPlay?.()
      
      const totalSeconds = duration * 60
      let elapsed = 0
      intervalRef.current = setInterval(() => {
        elapsed++
        setProgress((elapsed / totalSeconds) * 100)
        if (elapsed >= totalSeconds) stopFrequency()
      }, 1000)
      
    } catch (e) {
      console.error("Erro:", e)
    }
  }

  const stopFrequency = () => {
    if (gainNodeRef.current && audioContextRef.current) {
      gainNodeRef.current.gain.linearRampToValueAtTime(0, audioContextRef.current.currentTime + 1)
    }
    setTimeout(() => {
      oscillatorRef.current?.stop()
      oscillatorRef.current?.disconnect()
      gainNodeRef.current?.disconnect()
    }, 1000)
    
    if (intervalRef.current) clearInterval(intervalRef.current)
    setIsPlaying(false)
  }

  useEffect(() => () => stopFrequency(), [])

  return (
    <div className="my-3 rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
      <div className={cn("p-4 bg-gradient-to-r", getHzColor())}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-white">{title}</h4>
              <p className="text-white/80 text-sm">{hz} Hz • {duration} min</p>
            </div>
          </div>
          <button
            onClick={isPlaying ? stopFrequency : startFrequency}
            className={cn(
              "w-14 h-14 rounded-full flex items-center justify-center transition-all",
              isPlaying ? "bg-white text-slate-900" : "bg-white/20 text-white hover:bg-white/30"
            )}
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
          </button>
        </div>
      </div>
      
      {isPlaying && (
        <div className="p-4">
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div 
              className={cn("h-full rounded-full bg-gradient-to-r transition-all", getHzColor())}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 📊 PROGRESS CARD
// ═══════════════════════════════════════════════════════════════════════════

interface ProgressCardProps {
  streak: number
  habitsToday: number
  habitsTotal: number
  pearls: number
  mood?: string
}

export function ProgressCard({ streak, habitsToday, habitsTotal, pearls, mood }: ProgressCardProps) {
  const percentage = habitsTotal > 0 ? Math.round((habitsToday / habitsTotal) * 100) : 0
  
  return (
    <div className="my-3 p-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-purple-400" />
        <h4 className="font-semibold text-white">Seu Progresso</h4>
      </div>
      
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center p-3 rounded-xl bg-white/5">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Flame className="w-5 h-5 text-orange-400" />
            <span className="text-2xl font-bold text-white">{streak}</span>
          </div>
          <p className="text-xs text-white/60">dias</p>
        </div>
        
        <div className="text-center p-3 rounded-xl bg-white/5">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Check className="w-5 h-5 text-emerald-400" />
            <span className="text-2xl font-bold text-white">{habitsToday}/{habitsTotal}</span>
          </div>
          <p className="text-xs text-white/60">hábitos</p>
        </div>
        
        <div className="text-center p-3 rounded-xl bg-white/5">
          <div className="flex items-center justify-center gap-1 mb-1">
            <span className="text-lg">💎</span>
            <span className="text-2xl font-bold text-white">{pearls}</span>
          </div>
          <p className="text-xs text-white/60">pérolas</p>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Progresso do dia</span>
          <span className="text-purple-400 font-medium">{percentage}%</span>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// ➕ QUICK HABIT
// ═══════════════════════════════════════════════════════════════════════════

interface QuickHabitProps {
  suggestions: Array<{ emoji: string; name: string; category: string }>
  onAdd: (habit: { emoji: string; name: string; category: string }) => void
}

export function QuickHabit({ suggestions, onAdd }: QuickHabitProps) {
  const [added, setAdded] = useState<string[]>([])

  const handleAdd = (habit: { emoji: string; name: string; category: string }) => {
    if (added.includes(habit.name)) return
    onAdd(habit)
    setAdded([...added, habit.name])
  }

  return (
    <div className="my-3 p-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30">
      <div className="flex items-center gap-2 mb-3">
        <Plus className="w-5 h-5 text-emerald-400" />
        <h4 className="font-semibold text-white">Adicionar Hábito</h4>
      </div>
      
      <div className="space-y-2">
        {suggestions.map((habit, i) => (
          <button
            key={i}
            onClick={() => handleAdd(habit)}
            disabled={added.includes(habit.name)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left",
              added.includes(habit.name)
                ? "bg-emerald-500/30 border border-emerald-500"
                : "bg-white/5 hover:bg-white/10 border border-transparent"
            )}
          >
            <span className="text-2xl">{habit.emoji}</span>
            <div className="flex-1">
              <p className="text-white font-medium">{habit.name}</p>
              <p className="text-white/50 text-xs capitalize">{habit.category}</p>
            </div>
            {added.includes(habit.name) ? (
              <Check className="w-5 h-5 text-emerald-400" />
            ) : (
              <Plus className="w-5 h-5 text-white/40" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌬️ BREATHING EXERCISE
// ═══════════════════════════════════════════════════════════════════════════

interface BreathingExerciseProps {
  type: "calm" | "energy" | "sleep"
  onComplete?: () => void
}

export function BreathingExercise({ type, onComplete }: BreathingExerciseProps) {
  const [isActive, setIsActive] = useState(false)
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const [cycles, setCycles] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  const configs = {
    calm: { inhale: 4, hold: 4, exhale: 6, totalCycles: 3, title: "Respiração Calmante", color: "from-blue-500 to-cyan-500" },
    energy: { inhale: 4, hold: 0, exhale: 4, totalCycles: 5, title: "Respiração Energizante", color: "from-amber-500 to-orange-500" },
    sleep: { inhale: 4, hold: 7, exhale: 8, totalCycles: 3, title: "Respiração para Dormir", color: "from-indigo-500 to-purple-500" }
  }

  const config = configs[type]

  useEffect(() => {
    if (!isActive) return

    const durations = { inhale: config.inhale * 1000, hold: config.hold * 1000, exhale: config.exhale * 1000 }

    const timer = setTimeout(() => {
      if (phase === "inhale") {
        if (config.hold > 0) setPhase("hold")
        else setPhase("exhale")
      } else if (phase === "hold") {
        setPhase("exhale")
      } else {
        const newCycles = cycles + 1
        setCycles(newCycles)
        if (newCycles >= config.totalCycles) {
          setIsActive(false)
          setIsComplete(true)
          onComplete?.()
        } else {
          setPhase("inhale")
        }
      }
    }, durations[phase])

    return () => clearTimeout(timer)
  }, [isActive, phase, cycles])

  const phaseLabels = { inhale: "Inspire...", hold: "Segure...", exhale: "Expire..." }

  if (isComplete) {
    return (
      <div className={cn("my-3 p-6 rounded-2xl bg-gradient-to-br text-center", config.color)}>
        <div className="text-4xl mb-3">✨</div>
        <h4 className="font-bold text-white text-lg">Você conseguiu!</h4>
        <p className="text-white/80">{config.totalCycles} ciclos completos</p>
      </div>
    )
  }

  return (
    <div className="my-3 rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
      <div className={cn("p-4 bg-gradient-to-r", config.color)}>
        <div className="flex items-center gap-3">
          <Wind className="w-6 h-6 text-white" />
          <div>
            <h4 className="font-bold text-white">{config.title}</h4>
            <p className="text-white/80 text-sm">{config.inhale}-{config.hold}-{config.exhale}</p>
          </div>
        </div>
      </div>
      
      <div className="p-6 flex flex-col items-center">
        {!isActive ? (
          <button
            onClick={() => { setIsActive(true); setPhase("inhale"); setCycles(0); }}
            className={cn("w-24 h-24 rounded-full bg-gradient-to-br flex items-center justify-center hover:scale-105 transition-transform", config.color)}
          >
            <Play className="w-10 h-10 text-white ml-1" />
          </button>
        ) : (
          <>
            <div
              className={cn("w-32 h-32 rounded-full bg-gradient-to-br flex items-center justify-center transition-transform duration-1000", config.color)}
              style={{ transform: `scale(${phase === "exhale" ? 1 : 1.2})` }}
            >
              <Heart className="w-12 h-12 text-white" fill="rgba(255,255,255,0.3)" />
            </div>
            <p className="mt-4 text-xl font-medium text-white">{phaseLabels[phase]}</p>
            <p className="text-white/50 text-sm mt-1">Ciclo {cycles + 1} de {config.totalCycles}</p>
          </>
        )}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// ✨ AFFIRMATION CARD
// ═══════════════════════════════════════════════════════════════════════════

interface AffirmationCardProps {
  text: string
  author?: string
}

export function AffirmationCard({ text, author }: AffirmationCardProps) {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    const affirmations = JSON.parse(localStorage.getItem('levia_saved_affirmations') || '[]')
    affirmations.push({ text, author, savedAt: new Date().toISOString() })
    localStorage.setItem('levia_saved_affirmations', JSON.stringify(affirmations))
  }

  return (
    <div className="my-3 p-6 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 text-center">
      <div className="text-3xl mb-4">✨</div>
      <p className="text-lg text-white font-medium italic leading-relaxed">"{text}"</p>
      {author && <p className="text-amber-400/80 text-sm mt-3">— {author}</p>}
      <button
        onClick={handleSave}
        disabled={saved}
        className={cn(
          "mt-4 px-4 py-2 rounded-full text-sm font-medium transition-all",
          saved ? "bg-amber-500 text-white" : "bg-white/10 text-white hover:bg-white/20"
        )}
      >
        {saved ? "💜 Salva!" : "💾 Guardar"}
      </button>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎯 QUICK ACTIONS
// ═══════════════════════════════════════════════════════════════════════════

interface QuickActionsProps {
  actions: Array<{ id: string; icon: string; label: string }>
  onAction: (actionId: string) => void
}

export function QuickActions({ actions, onAction }: QuickActionsProps) {
  return (
    <div className="my-3 flex flex-wrap gap-2">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={() => onAction(action.id)}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-105 active:scale-95"
        >
          <span>{action.icon}</span>
          <span>{action.label}</span>
        </button>
      ))}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 📚 EBOOK CARD
// ═══════════════════════════════════════════════════════════════════════════

interface EbookCardProps {
  title: string
  description: string
  readTime: string
  onRead: () => void
}

export function EbookCard({ title, description, readTime, onRead }: EbookCardProps) {
  return (
    <div className="my-3 rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
      <div className="p-4 bg-gradient-to-r from-amber-500/20 to-orange-500/20">
        <div className="flex items-start gap-4">
          <div className="w-16 h-20 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-white">{title}</h4>
            <p className="text-white/60 text-sm mt-1">{description}</p>
            <div className="flex items-center gap-2 mt-2 text-xs text-white/40">
              <Clock className="w-3 h-3" />
              <span>{readTime}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <button onClick={onRead} className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold hover:opacity-90 transition-opacity">
          📖 Ler agora
        </button>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 🏆 ACHIEVEMENT CARD
// ═══════════════════════════════════════════════════════════════════════════

interface AchievementCardProps {
  title: string
  description: string
  emoji: string
  pearls: number
}

export function AchievementCard({ title, description, emoji, pearls }: AchievementCardProps) {
  return (
    <div className="my-3 p-4 rounded-2xl bg-gradient-to-br from-yellow-500/30 to-amber-500/30 border-2 border-yellow-500/50 text-center">
      <div className="text-5xl mb-3 animate-bounce">{emoji}</div>
      <div className="flex items-center justify-center gap-2 mb-2">
        <Award className="w-5 h-5 text-yellow-400" />
        <span className="text-yellow-400 font-bold uppercase text-sm">Conquista!</span>
      </div>
      <h4 className="text-xl font-bold text-white">{title}</h4>
      <p className="text-white/70 text-sm mt-1">{description}</p>
      <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10">
        <span className="text-lg">💎</span>
        <span className="text-white font-bold">+{pearls} pérolas</span>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 😊 MOOD QUICK CHECK
// ═══════════════════════════════════════════════════════════════════════════

interface MoodQuickCheckProps {
  onSelect: (mood: string) => void
}

export function MoodQuickCheck({ onSelect }: MoodQuickCheckProps) {
  const [selected, setSelected] = useState<string | null>(null)
  
  const moods = [
    { emoji: "😊", label: "Ótima", value: "otima" },
    { emoji: "🙂", label: "Bem", value: "bem" },
    { emoji: "😐", label: "Normal", value: "neutra" },
    { emoji: "😔", label: "Triste", value: "mal" },
    { emoji: "😢", label: "Difícil", value: "pessima" },
  ]

  const handleSelect = (mood: typeof moods[0]) => {
    setSelected(mood.value)
    onSelect(mood.value)
  }

  return (
    <div className="my-3 p-4 rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/30">
      <p className="text-white/80 text-sm mb-3 text-center">Como você está?</p>
      <div className="flex justify-between">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => handleSelect(mood)}
            disabled={selected !== null}
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-xl transition-all",
              selected === mood.value ? "bg-white/20 scale-110" : selected === null ? "hover:bg-white/10" : "opacity-50"
            )}
          >
            <span className="text-2xl">{mood.emoji}</span>
            <span className="text-xs text-white/60">{mood.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
