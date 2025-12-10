"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🌅🌤️🌙 RITUAL BLOCKS - Agrupa Hábitos por Período do Dia
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Técnica: Blocos de Ritual (Fabulous)
 * 
 * Agrupar tarefas em sequências (manhã, tarde, noite) cria:
 * - Fluxo natural ao longo do dia
 * - Menos decisões (já sabe o que fazer em cada período)
 * - Sensação de ritual vs. lista de tarefas
 */

import { useState, useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Sunrise, Sun, Moon, Check, ChevronDown, ChevronUp,
  Sparkles, Play, Lock
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Habit } from "@/lib/store"
import { playSound } from "@/lib/behavior-system"
import { getDetailedTimeOfDay } from "@/lib/yellow-priority-system"

// ═══════════════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════════════

type RitualPeriod = 'morning' | 'afternoon' | 'evening' | 'anytime'

interface RitualBlock {
  id: RitualPeriod
  name: string
  emoji: string
  icon: typeof Sunrise
  timeRange: string
  gradient: string
  borderColor: string
  isActive: boolean
  habits: Habit[]
  completedCount: number
}

interface RitualBlocksProps {
  habits: Habit[]
  onComplete: (habitId: string) => void
  className?: string
}

// ═══════════════════════════════════════════════════════════════════════════
// CONFIGURAÇÕES DOS BLOCOS
// ═══════════════════════════════════════════════════════════════════════════

const BLOCK_CONFIG: Record<RitualPeriod, Omit<RitualBlock, 'habits' | 'completedCount' | 'isActive'>> = {
  morning: {
    id: 'morning',
    name: 'Ritual da Manhã',
    emoji: '🌅',
    icon: Sunrise,
    timeRange: '5h - 12h',
    gradient: 'from-amber-500/20 to-orange-500/20',
    borderColor: 'border-amber-500/30',
  },
  afternoon: {
    id: 'afternoon',
    name: 'Ritual da Tarde',
    emoji: '☀️',
    icon: Sun,
    timeRange: '12h - 18h',
    gradient: 'from-teal-500/20 to-cyan-500/20',
    borderColor: 'border-teal-500/30',
  },
  evening: {
    id: 'evening',
    name: 'Ritual da Noite',
    emoji: '🌙',
    icon: Moon,
    timeRange: '18h - 23h',
    gradient: 'from-violet-500/20 to-purple-500/20',
    borderColor: 'border-violet-500/30',
  },
  anytime: {
    id: 'anytime',
    name: 'A Qualquer Hora',
    emoji: '✨',
    icon: Sparkles,
    timeRange: 'Flexível',
    gradient: 'from-pink-500/20 to-rose-500/20',
    borderColor: 'border-pink-500/30',
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// FUNÇÕES AUXILIARES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Determina o período de um hábito baseado no nome/descrição
 */
function getHabitPeriod(habit: Habit): RitualPeriod {
  const name = habit.name.toLowerCase()
  const desc = (habit.description || '').toLowerCase()
  const combined = `${name} ${desc}`
  
  // Keywords para cada período
  const morningKeywords = ['manhã', 'acordar', 'despertar', 'café', 'amanhecer', 'morning', 'matinal', 'cedo']
  const afternoonKeywords = ['tarde', 'almoço', 'trabalho', 'foco', 'produtiv', 'afternoon']
  const eveningKeywords = ['noite', 'dormir', 'descanso', 'relaxar', 'sonho', 'evening', 'night', 'cama', 'deitar']
  
  if (morningKeywords.some(k => combined.includes(k))) return 'morning'
  if (afternoonKeywords.some(k => combined.includes(k))) return 'afternoon'
  if (eveningKeywords.some(k => combined.includes(k))) return 'evening'
  
  return 'anytime'
}

/**
 * Retorna o período ativo atual
 */
function getCurrentPeriod(): RitualPeriod {
  const timeOfDay = getDetailedTimeOfDay()
  
  switch (timeOfDay) {
    case 'dawn':
    case 'morning':
      return 'morning'
    case 'afternoon':
      return 'afternoon'
    case 'evening':
    case 'night':
      return 'evening'
    default:
      return 'anytime'
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENTES
// ═══════════════════════════════════════════════════════════════════════════

interface BlockHeaderProps {
  block: RitualBlock
  isExpanded: boolean
  onToggle: () => void
}

function BlockHeader({ block, isExpanded, onToggle }: BlockHeaderProps) {
  const Icon = block.icon
  const isComplete = block.habits.length > 0 && block.completedCount === block.habits.length
  
  return (
    <button
      onClick={onToggle}
      className={cn(
        "w-full flex items-center gap-3 p-4 rounded-2xl transition-all",
        "bg-gradient-to-r",
        block.gradient,
        block.borderColor,
        "border",
        block.isActive && "ring-2 ring-white/20",
        isComplete && "opacity-80"
      )}
    >
      {/* Icon */}
      <div className={cn(
        "w-12 h-12 rounded-xl flex items-center justify-center",
        isComplete 
          ? "bg-emerald-500/30" 
          : block.isActive 
            ? "bg-white/20" 
            : "bg-white/10"
      )}>
        {isComplete ? (
          <Check className="w-6 h-6 text-emerald-400" />
        ) : (
          <Icon className={cn(
            "w-6 h-6",
            block.isActive ? "text-white" : "text-white/70"
          )} />
        )}
      </div>
      
      {/* Info */}
      <div className="flex-1 text-left">
        <div className="flex items-center gap-2">
          <span className="text-lg">{block.emoji}</span>
          <span className={cn(
            "font-semibold",
            block.isActive ? "text-white" : "text-white/80"
          )}>
            {block.name}
          </span>
          {block.isActive && (
            <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-xs font-medium">
              Agora
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-white/50 text-xs">{block.timeRange}</span>
          <span className="text-white/30">•</span>
          <span className={cn(
            "text-xs",
            isComplete ? "text-emerald-400" : "text-white/50"
          )}>
            {block.completedCount}/{block.habits.length} completos
          </span>
        </div>
      </div>
      
      {/* Expand/Collapse */}
      {block.habits.length > 0 && (
        <div className="p-2 rounded-full bg-white/10">
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-white/70" />
          ) : (
            <ChevronDown className="w-4 h-4 text-white/70" />
          )}
        </div>
      )}
    </button>
  )
}

interface HabitItemProps {
  habit: Habit
  isCompleted: boolean
  onComplete: () => void
  isLocked?: boolean
}

function HabitItem({ habit, isCompleted, onComplete, isLocked }: HabitItemProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={isLocked ? undefined : onComplete}
      disabled={isLocked}
      className={cn(
        "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
        isCompleted 
          ? "bg-emerald-500/10 border border-emerald-500/20" 
          : isLocked
            ? "bg-white/5 border border-white/5 opacity-50 cursor-not-allowed"
            : "bg-white/5 border border-white/10 hover:bg-white/10 active:scale-[0.98]"
      )}
    >
      {/* Checkbox */}
      <div className={cn(
        "w-6 h-6 rounded-full flex items-center justify-center transition-colors",
        isCompleted 
          ? "bg-emerald-500 text-white" 
          : isLocked
            ? "border-2 border-white/20"
            : "border-2 border-white/30"
      )}>
        {isCompleted && <Check className="w-4 h-4" />}
        {isLocked && <Lock className="w-3 h-3 text-white/30" />}
      </div>
      
      {/* Emoji & Name */}
      <span className="text-xl">{habit.emoji || "✨"}</span>
      <span className={cn(
        "flex-1 text-left font-medium text-sm",
        isCompleted ? "text-emerald-400 line-through" : "text-white"
      )}>
        {habit.name}
      </span>
      
      {/* Duration badge */}
      {habit.duration && (
        <span className="text-xs text-white/40 bg-white/5 px-2 py-1 rounded-full">
          {habit.duration}min
        </span>
      )}
    </motion.button>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════

export function RitualBlocks({ habits, onComplete, className }: RitualBlocksProps) {
  const [expandedBlocks, setExpandedBlocks] = useState<Set<RitualPeriod>>(new Set(['morning']))
  const [mounted, setMounted] = useState(false)
  
  const today = new Date().toDateString()
  const currentPeriod = getCurrentPeriod()
  
  useEffect(() => {
    setMounted(true)
    // Expandir o bloco do período atual
    setExpandedBlocks(new Set([currentPeriod]))
  }, [currentPeriod])
  
  // Organizar hábitos em blocos
  const blocks = useMemo(() => {
    const periodHabits: Record<RitualPeriod, Habit[]> = {
      morning: [],
      afternoon: [],
      evening: [],
      anytime: []
    }
    
    habits.forEach(habit => {
      const period = getHabitPeriod(habit)
      periodHabits[period].push(habit)
    })
    
    // Criar blocos apenas para períodos com hábitos
    const result: RitualBlock[] = []
    
    const orderedPeriods: RitualPeriod[] = ['morning', 'afternoon', 'evening', 'anytime']
    
    orderedPeriods.forEach(period => {
      const periodHabitList = periodHabits[period]
      if (periodHabitList.length === 0) return
      
      const completedCount = periodHabitList.filter(
        h => h.completedDates?.includes(today)
      ).length
      
      result.push({
        ...BLOCK_CONFIG[period],
        habits: periodHabitList,
        completedCount,
        isActive: period === currentPeriod || period === 'anytime'
      })
    })
    
    return result
  }, [habits, today, currentPeriod])
  
  const toggleBlock = (blockId: RitualPeriod) => {
    setExpandedBlocks(prev => {
      const next = new Set(prev)
      if (next.has(blockId)) {
        next.delete(blockId)
      } else {
        next.add(blockId)
      }
      return next
    })
  }
  
  const handleComplete = (habitId: string) => {
    onComplete(habitId)
    playSound('check')
  }
  
  if (!mounted || blocks.length === 0) return null
  
  // Se só tem um bloco ou poucos hábitos, não mostrar blocos
  if (blocks.length === 1 && blocks[0].habits.length <= 3) {
    return null // Deixar a lista simples
  }
  
  return (
    <div className={cn("space-y-3", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-white/60">Seus Rituais por Período</h3>
        <button 
          onClick={() => {
            // Toggle all
            if (expandedBlocks.size === blocks.length) {
              setExpandedBlocks(new Set())
            } else {
              setExpandedBlocks(new Set(blocks.map(b => b.id)))
            }
          }}
          className="text-xs text-purple-400 hover:text-purple-300"
        >
          {expandedBlocks.size === blocks.length ? 'Recolher' : 'Expandir'} tudo
        </button>
      </div>
      
      {/* Blocks */}
      <div className="space-y-2">
        {blocks.map((block) => {
          const isExpanded = expandedBlocks.has(block.id)
          
          return (
            <div key={block.id}>
              <BlockHeader 
                block={block} 
                isExpanded={isExpanded} 
                onToggle={() => toggleBlock(block.id)} 
              />
              
              <AnimatePresence>
                {isExpanded && block.habits.length > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-2 pl-4 space-y-1.5">
                      {block.habits.map(habit => {
                        const isCompleted = habit.completedDates?.includes(today) ?? false
                        // Bloquear hábitos de períodos futuros (opcional)
                        const isLocked = false // block.id !== 'anytime' && !block.isActive && !isCompleted
                        
                        return (
                          <HabitItem
                            key={habit.id}
                            habit={habit}
                            isCompleted={isCompleted}
                            onComplete={() => handleComplete(habit.id)}
                            isLocked={isLocked}
                          />
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
      
      {/* Progress Summary */}
      {blocks.length > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          {blocks.map(block => {
            const isComplete = block.habits.length > 0 && block.completedCount === block.habits.length
            return (
              <div 
                key={block.id}
                className={cn(
                  "flex items-center gap-1 px-2 py-1 rounded-full text-xs",
                  isComplete 
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-white/5 text-white/50"
                )}
              >
                <span>{block.emoji}</span>
                <span>{block.completedCount}/{block.habits.length}</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

/**
 * Mini versão para a home - mostra apenas o bloco ativo
 */
interface RitualBlockMiniProps {
  habits: Habit[]
  onComplete: (habitId: string) => void
  onExpand: () => void
}

export function RitualBlockMini({ habits, onComplete, onExpand }: RitualBlockMiniProps) {
  const today = new Date().toDateString()
  const currentPeriod = getCurrentPeriod()
  const config = BLOCK_CONFIG[currentPeriod]
  
  // Filtrar hábitos do período atual
  const periodHabits = habits.filter(h => {
    const period = getHabitPeriod(h)
    return period === currentPeriod || period === 'anytime'
  })
  
  const completedCount = periodHabits.filter(h => h.completedDates?.includes(today)).length
  const isAllComplete = periodHabits.length > 0 && completedCount === periodHabits.length
  
  if (periodHabits.length === 0) return null
  
  return (
    <button
      onClick={onExpand}
      className={cn(
        "w-full flex items-center gap-3 p-4 rounded-2xl transition-all",
        "bg-gradient-to-r",
        config.gradient,
        config.borderColor,
        "border",
        isAllComplete && "ring-2 ring-emerald-500/30"
      )}
    >
      <div className={cn(
        "w-10 h-10 rounded-xl flex items-center justify-center",
        isAllComplete ? "bg-emerald-500/30" : "bg-white/20"
      )}>
        {isAllComplete ? (
          <Check className="w-5 h-5 text-emerald-400" />
        ) : (
          <Play className="w-5 h-5 text-white" />
        )}
      </div>
      
      <div className="flex-1 text-left">
        <div className="flex items-center gap-2">
          <span>{config.emoji}</span>
          <span className="text-white font-medium text-sm">{config.name}</span>
        </div>
        <p className="text-white/50 text-xs mt-0.5">
          {isAllComplete 
            ? "Completo! 🎉" 
            : `${completedCount}/${periodHabits.length} - Toque para começar`
          }
        </p>
      </div>
    </button>
  )
}

export default RitualBlocks
