"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🗺️ JOURNEY PATH - Trilha Visual da Jornada
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Visualização do progresso na jornada de 21 dias.
 * Mostra as 3 fases lunares com dias como "estrelas".
 */

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Sparkles, Moon, Sprout, Lock, Check, Star,
  ChevronRight, Gift, Crown
} from "lucide-react"
import { cn } from "@/lib/utils"
import { 
  LUNAR_PHASES, 
  DAILY_MISSIONS,
  getDailyMission,
  isMissionCompleted,
  LunarPhase 
} from "@/lib/lunar-journey-system"

interface JourneyPathProps {
  currentDay: number
  currentPhase: LunarPhase
  onDayClick?: (day: number) => void
  compact?: boolean
}

export function JourneyPath({ 
  currentDay, 
  currentPhase, 
  onDayClick,
  compact = false 
}: JourneyPathProps) {
  const [selectedPhase, setSelectedPhase] = useState(currentPhase.id)
  
  // Atualizar fase selecionada quando currentPhase muda
  useEffect(() => {
    setSelectedPhase(currentPhase.id)
  }, [currentPhase])

  const getPhaseIcon = (phaseId: number) => {
    switch (phaseId) {
      case 1: return Sprout
      case 2: return Moon
      case 3: return Sparkles
      default: return Star
    }
  }

  const getDayStatus = (day: number): 'completed' | 'current' | 'locked' => {
    if (day < currentDay) return 'completed'
    if (day === currentDay) return 'current'
    return 'locked'
  }

  const phase = LUNAR_PHASES.find(p => p.id === selectedPhase) || currentPhase

  if (compact) {
    return (
      <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
        {/* Mini Progress Bar */}
        <div className="flex items-center gap-3 mb-3">
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br",
            phase.gradient
          )}>
            <span className="text-xl">{phase.emoji}</span>
          </div>
          <div className="flex-1">
            <p className="text-white font-medium text-sm">{phase.name}</p>
            <p className="text-white/50 text-xs">Dia {currentDay} de 21</p>
          </div>
          <div className="text-right">
            <p className="text-white font-bold">{Math.round((currentDay / 21) * 100)}%</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(currentDay / 21) * 100}%` }}
            className={cn("h-full rounded-full bg-gradient-to-r", phase.gradient)}
          />
        </div>
        
        {/* Phase Indicators */}
        <div className="flex justify-between mt-2">
          {LUNAR_PHASES.map((p) => {
            const Icon = getPhaseIcon(p.id)
            const isActive = currentDay >= p.daysRange[0]
            const isCurrent = p.id === currentPhase.id
            
            return (
              <div 
                key={p.id}
                className={cn(
                  "flex items-center gap-1 text-xs",
                  isActive ? "text-white/80" : "text-white/30"
                )}
              >
                <Icon className={cn(
                  "w-3 h-3",
                  isCurrent && "text-amber-400"
                )} />
                <span className="hidden sm:inline">{p.name}</span>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Phase Tabs */}
      <div className="flex gap-2">
        {LUNAR_PHASES.map((p) => {
          const Icon = getPhaseIcon(p.id)
          const isUnlocked = currentDay >= p.daysRange[0]
          const isCurrent = p.id === currentPhase.id
          
          return (
            <button
              key={p.id}
              onClick={() => isUnlocked && setSelectedPhase(p.id)}
              disabled={!isUnlocked}
              className={cn(
                "flex-1 p-3 rounded-xl flex flex-col items-center gap-1 transition-all",
                selectedPhase === p.id
                  ? `bg-gradient-to-br ${p.gradient} text-white`
                  : isUnlocked
                    ? "bg-white/5 text-white/80 hover:bg-white/10"
                    : "bg-white/5 text-white/30 cursor-not-allowed"
              )}
            >
              {isUnlocked ? (
                <Icon className={cn(
                  "w-5 h-5",
                  isCurrent && selectedPhase !== p.id && "text-amber-400"
                )} />
              ) : (
                <Lock className="w-5 h-5" />
              )}
              <span className="text-xs font-medium">{p.name}</span>
              <span className="text-[10px] opacity-70">
                {isUnlocked 
                  ? `Dias ${p.daysRange[0]}-${p.daysRange[1]}`
                  : `Dia ${p.daysRange[0]}`
                }
              </span>
            </button>
          )
        })}
      </div>

      {/* Phase Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedPhase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-white/5 rounded-2xl p-4 border border-white/10"
        >
          {/* Phase Header */}
          <div className="flex items-start gap-3 mb-4">
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br",
              phase.gradient
            )}>
              <span className="text-2xl">{phase.emoji}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold">{phase.name}</h3>
              <p className="text-white/50 text-sm">{phase.subtitle}</p>
            </div>
          </div>
          
          {/* Description */}
          <p className="text-white/70 text-sm mb-4">{phase.description}</p>
          
          {/* Focus Areas */}
          <div className="flex flex-wrap gap-2 mb-4">
            {phase.focus.map((f, i) => (
              <span 
                key={i}
                className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/80"
              >
                {f}
              </span>
            ))}
          </div>
          
          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-2">
            {Array.from(
              { length: phase.daysRange[1] - phase.daysRange[0] + 1 },
              (_, i) => phase.daysRange[0] + i
            ).map((day) => {
              const status = getDayStatus(day)
              const mission = getDailyMission(day)
              const hasSpecialReward = mission?.reward.badge || (mission?.reward.pearls || 0) >= 30
              
              return (
                <button
                  key={day}
                  onClick={() => status !== 'locked' && onDayClick?.(day)}
                  disabled={status === 'locked'}
                  className={cn(
                    "aspect-square rounded-lg flex flex-col items-center justify-center transition-all relative",
                    status === 'completed' && "bg-emerald-500/20 text-emerald-400",
                    status === 'current' && `bg-gradient-to-br ${phase.gradient} text-white`,
                    status === 'locked' && "bg-white/5 text-white/30"
                  )}
                >
                  {status === 'completed' ? (
                    <Check className="w-4 h-4" />
                  ) : status === 'locked' ? (
                    <Star className="w-3 h-3 opacity-30" />
                  ) : (
                    <span className="font-bold">{day}</span>
                  )}
                  
                  {/* Special Day Indicator */}
                  {hasSpecialReward && status !== 'locked' && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full flex items-center justify-center">
                      <Gift className="w-2 h-2 text-amber-900" />
                    </div>
                  )}
                  
                  {/* Current Day Pulse */}
                  {status === 'current' && (
                    <motion.div
                      className="absolute inset-0 rounded-lg border-2 border-white/50"
                      animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </button>
              )
            })}
          </div>
          
          {/* Phase Rewards */}
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-white/50 text-xs mb-2">Desbloqueios desta fase:</p>
            <div className="flex flex-wrap gap-1">
              {phase.unlocks.slice(0, 4).map((unlock, i) => (
                <span 
                  key={i}
                  className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-white/60"
                >
                  {unlock.replace('ebook-', '📚 ').replace('freq-', '🎵 ')}
                </span>
              ))}
              {phase.unlocks.length > 4 && (
                <span className="px-2 py-0.5 text-[10px] text-white/40">
                  +{phase.unlocks.length - 4} mais
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌟 MINI JOURNEY INDICATOR (para header)
// ═══════════════════════════════════════════════════════════════════════════

interface MiniJourneyIndicatorProps {
  currentDay: number
  currentPhase: LunarPhase
  onClick?: () => void
}

export function MiniJourneyIndicator({ 
  currentDay, 
  currentPhase,
  onClick 
}: MiniJourneyIndicatorProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-full transition-all",
        "bg-gradient-to-r",
        currentPhase.gradient,
        "hover:opacity-90"
      )}
    >
      <span className="text-sm">{currentPhase.emoji}</span>
      <span className="text-white text-xs font-medium">
        Dia {currentDay}
      </span>
      <div className="w-12 h-1.5 bg-white/30 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(currentDay / 21) * 100}%` }}
          className="h-full bg-white rounded-full"
        />
      </div>
    </button>
  )
}

export default JourneyPath
