"use client"

// ═══════════════════════════════════════════════════════════════════════════
// 🎰 LÉVIA - SPIN DIÁRIO SIMPLIFICADO
// Só pérolas, sem bugs, leve e rápido
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Gift, Volume2, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"
import confetti from "canvas-confetti"

// ═══════════════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════════════

export interface SpinReward {
  id: string
  label: string
  emoji: string
  value: number
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary"
  probability: number
  color: string
}

// ═══════════════════════════════════════════════════════════════════════════
// 8 PRÊMIOS FIXOS - TODOS PÉROLAS
// ═══════════════════════════════════════════════════════════════════════════

const REWARDS: SpinReward[] = [
  { id: "p5",  label: "+5",  emoji: "💎", value: 5,  rarity: "common",    probability: 25, color: "#8b5cf6" },
  { id: "p8",  label: "+8",  emoji: "💎", value: 8,  rarity: "common",    probability: 22, color: "#6366f1" },
  { id: "p10", label: "+10", emoji: "💎", value: 10, rarity: "common",    probability: 18, color: "#ec4899" },
  { id: "p12", label: "+12", emoji: "✨", value: 12, rarity: "uncommon",  probability: 14, color: "#f472b6" },
  { id: "p15", label: "+15", emoji: "✨", value: 15, rarity: "uncommon",  probability: 10, color: "#f59e0b" },
  { id: "p20", label: "+20", emoji: "💰", value: 20, rarity: "rare",      probability: 6,  color: "#06b6d4" },
  { id: "p30", label: "+30", emoji: "👑", value: 30, rarity: "epic",      probability: 4,  color: "#10b981" },
  { id: "p50", label: "+50", emoji: "🔥", value: 50, rarity: "legendary", probability: 1,  color: "#ef4444" },
]

// Primeiro spin: garantido 10-15 pérolas
const FIRST_SPIN_REWARDS: SpinReward[] = [
  { id: "f10", label: "+10", emoji: "💎", value: 10, rarity: "common",   probability: 30, color: "#8b5cf6" },
  { id: "f12", label: "+12", emoji: "💎", value: 12, rarity: "uncommon", probability: 35, color: "#ec4899" },
  { id: "f15", label: "+15", emoji: "✨", value: 15, rarity: "uncommon", probability: 20, color: "#f59e0b" },
  { id: "f18", label: "+18", emoji: "✨", value: 18, rarity: "rare",     probability: 10, color: "#06b6d4" },
  { id: "f20", label: "+20", emoji: "💰", value: 20, rarity: "rare",     probability: 4,  color: "#10b981" },
  { id: "f25", label: "+25", emoji: "👑", value: 25, rarity: "epic",     probability: 1,  color: "#ef4444" },
]

// ═══════════════════════════════════════════════════════════════════════════
// STORAGE
// ═══════════════════════════════════════════════════════════════════════════

const SPIN_DATE_KEY = "levia_spin_date"
const FIRST_SPIN_KEY = "levia_first_spin_done"

function hasSpunToday(): boolean {
  if (typeof window === "undefined") return false
  return localStorage.getItem(SPIN_DATE_KEY) === new Date().toDateString()
}

function markSpinDone(): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(SPIN_DATE_KEY, new Date().toDateString())
    localStorage.setItem(FIRST_SPIN_KEY, "true")
  }
}

function isFirstSpin(): boolean {
  if (typeof window === "undefined") return true
  return localStorage.getItem(FIRST_SPIN_KEY) !== "true"
}

// ═══════════════════════════════════════════════════════════════════════════
// HOOKS EXPORTADOS
// ═══════════════════════════════════════════════════════════════════════════

export function useCanSpin(): boolean {
  const [canSpin, setCanSpin] = useState(false)
  
  useEffect(() => {
    setCanSpin(!hasSpunToday())
  }, [])
  
  return canSpin
}

export function useBonusSpin() {
  return { eligible: false, reason: "" }
}

export function incrementDaysUsed() {
  if (typeof window === "undefined") return
  const today = new Date().toDateString()
  if (localStorage.getItem("levia_days_date") !== today) {
    const current = parseInt(localStorage.getItem("levia_days_count") || "0")
    localStorage.setItem("levia_days_count", (current + 1).toString())
    localStorage.setItem("levia_days_date", today)
  }
}

// Funções de compatibilidade
export function getHabitsCompletedOnTime(): number {
  if (typeof window === "undefined") return 0
  const today = new Date().toDateString()
  const savedDate = localStorage.getItem("levia_habits_ontime_date")
  if (savedDate !== today) return 0
  return parseInt(localStorage.getItem("levia_habits_ontime_count") || "0")
}

export function registerHabitCompletedOnTime() {
  if (typeof window === "undefined") return
  const today = new Date().toDateString()
  const savedDate = localStorage.getItem("levia_habits_ontime_date")
  
  let count = 0
  if (savedDate === today) {
    count = parseInt(localStorage.getItem("levia_habits_ontime_count") || "0")
  } else {
    localStorage.setItem("levia_habits_ontime_date", today)
  }
  
  count++
  localStorage.setItem("levia_habits_ontime_count", count.toString())
}

// Hook para disponibilidade de spin (alias)
export function useSpinAvailability() {
  const canSpin = useCanSpin()
  return { canSpin, isFirstSpin: isFirstSpin() }
}

// ═══════════════════════════════════════════════════════════════════════════
// FUNÇÕES HELPER
// ═══════════════════════════════════════════════════════════════════════════

function selectReward(rewards: SpinReward[]): { reward: SpinReward; index: number } {
  const total = rewards.reduce((sum, r) => sum + r.probability, 0)
  let random = Math.random() * total
  
  for (let i = 0; i < rewards.length; i++) {
    random -= rewards[i].probability
    if (random <= 0) return { reward: rewards[i], index: i }
  }
  return { reward: rewards[0], index: 0 }
}

function getRarityLabel(rarity: string): string {
  const labels: Record<string, string> = {
    common: "COMUM", uncommon: "INCOMUM", rare: "RARO", epic: "ÉPICO", legendary: "LENDÁRIO"
  }
  return labels[rarity] || "COMUM"
}

function getRarityGradient(rarity: string): string {
  const gradients: Record<string, string> = {
    common: "from-gray-500 to-gray-600",
    uncommon: "from-emerald-500 to-emerald-600",
    rare: "from-cyan-500 to-cyan-600",
    epic: "from-purple-500 to-purple-600",
    legendary: "from-amber-500 to-orange-500"
  }
  return gradients[rarity] || gradients.common
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════

interface DailySpinProps {
  isOpen: boolean
  onClose: () => void
  isBonus?: boolean
}

export function DailySpinPremium({ isOpen, onClose, isBonus = false }: DailySpinProps) {
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState<SpinReward | null>(null)
  const [rotation, setRotation] = useState(0)
  const [soundOn, setSoundOn] = useState(true)
  const wheelRef = useRef<HTMLDivElement>(null)
  
  const firstSpin = isFirstSpin()
  const rewards = firstSpin ? FIRST_SPIN_REWARDS : REWARDS
  const segmentAngle = 360 / rewards.length
  
  // Reset ao abrir
  useEffect(() => {
    if (isOpen) {
      setResult(null)
    }
  }, [isOpen])
  
  // Som simples
  const playSound = useCallback((type: 'spin' | 'win') => {
    if (!soundOn || typeof window === "undefined") return
    try {
      const ctx = new AudioContext()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      
      if (type === 'spin') {
        osc.frequency.value = 300
        gain.gain.setValueAtTime(0.1, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)
        osc.start()
        osc.stop(ctx.currentTime + 0.1)
      } else {
        osc.frequency.value = 600
        gain.gain.setValueAtTime(0.15, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)
        osc.start()
        osc.stop(ctx.currentTime + 0.3)
      }
    } catch {}
  }, [soundOn])
  
  // Spin handler
  const handleSpin = useCallback(async () => {
    if (spinning || result) return
    
    setSpinning(true)
    playSound('spin')
    
    // Sortear prêmio
    const { reward, index } = selectReward(rewards)
    
    // Calcular rotação (ponteiro no topo = 0°)
    // Para parar no segmento N, precisamos girar (360 - N*segmentAngle - segmentAngle/2)
    const targetAngle = index * segmentAngle + segmentAngle / 2
    const spins = reward.rarity === "legendary" ? 6 : reward.rarity === "epic" ? 5 : 4
    const finalRotation = spins * 360 + (360 - targetAngle)
    
    // Animar
    const newRotation = rotation + finalRotation
    setRotation(newRotation)
    
    // Esperar animação
    await new Promise(r => setTimeout(r, 4000))
    
    setSpinning(false)
    setResult(reward)
    playSound('win')
    
    // Confetti baseado na raridade
    const particleCount = { common: 30, uncommon: 50, rare: 80, epic: 100, legendary: 150 }
    confetti({
      particleCount: particleCount[reward.rarity] || 30,
      spread: 70,
      origin: { y: 0.6 }
    })
    
    // Salvar pérolas
    if (typeof window !== "undefined") {
      const current = parseInt(localStorage.getItem("levia_pearls") || "0")
      localStorage.setItem("levia_pearls", (current + reward.value).toString())
      
      // Disparar evento para atualizar UI
      window.dispatchEvent(new CustomEvent("levia_pearls_updated", { 
        detail: { amount: reward.value, total: current + reward.value }
      }))
    }
    
    markSpinDone()
  }, [spinning, result, rewards, rotation, segmentAngle, playSound])
  
  // Resgatar e fechar
  const handleClaim = () => {
    setResult(null)
    onClose()
  }
  
  if (!isOpen) return null
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={() => !spinning && onClose()}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
        
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={e => e.stopPropagation()}
          className="relative w-full max-w-sm"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-500/20">
                <Gift className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Giro da Sorte</h2>
                {firstSpin && (
                  <p className="text-amber-400 text-xs">✨ Primeiro giro especial!</p>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSoundOn(!soundOn)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20"
              >
                {soundOn ? <Volume2 className="w-4 h-4 text-white/70" /> : <VolumeX className="w-4 h-4 text-white/70" />}
              </button>
              <button
                onClick={() => !spinning && onClose()}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20"
              >
                <X className="w-4 h-4 text-white/70" />
              </button>
            </div>
          </div>
          
          {/* Roda */}
          <div className="relative flex items-center justify-center mb-4">
            {/* Glow */}
            <div className="absolute w-64 h-64 rounded-full bg-purple-500/20 blur-3xl" />
            
            {/* Borda */}
            <div className="absolute w-[260px] h-[260px] rounded-full border-4 border-amber-500/50" />
            
            {/* Ponteiro */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
              <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-amber-400 drop-shadow-lg" />
            </div>
            
            {/* Roda SVG */}
            <motion.div
              ref={wheelRef}
              animate={{ rotate: rotation }}
              transition={{ duration: 4, ease: [0.2, 0.8, 0.3, 1] }}
              className="relative w-60 h-60"
            >
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {rewards.map((reward, i) => {
                  const startAngle = i * segmentAngle - 90
                  const endAngle = startAngle + segmentAngle
                  const startRad = (startAngle * Math.PI) / 180
                  const endRad = (endAngle * Math.PI) / 180
                  
                  const x1 = 100 + 95 * Math.cos(startRad)
                  const y1 = 100 + 95 * Math.sin(startRad)
                  const x2 = 100 + 95 * Math.cos(endRad)
                  const y2 = 100 + 95 * Math.sin(endRad)
                  
                  const largeArc = segmentAngle > 180 ? 1 : 0
                  
                  // Posição do texto
                  const midAngle = startAngle + segmentAngle / 2
                  const midRad = (midAngle * Math.PI) / 180
                  const textX = 100 + 60 * Math.cos(midRad)
                  const textY = 100 + 60 * Math.sin(midRad)
                  
                  return (
                    <g key={reward.id}>
                      <path
                        d={`M 100 100 L ${x1} ${y1} A 95 95 0 ${largeArc} 1 ${x2} ${y2} Z`}
                        fill={reward.color}
                        stroke="#1e1b4b"
                        strokeWidth="1"
                      />
                      <text
                        x={textX}
                        y={textY}
                        fill="white"
                        fontSize="14"
                        fontWeight="bold"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        style={{ transform: `rotate(${midAngle + 90}deg)`, transformOrigin: `${textX}px ${textY}px` }}
                      >
                        {reward.label}
                      </text>
                    </g>
                  )
                })}
                
                {/* Centro */}
                <circle cx="100" cy="100" r="25" fill="#1e1b4b" stroke="#fbbf24" strokeWidth="3" />
              </svg>
            </motion.div>
            
            {/* Botão de girar */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSpin}
              disabled={spinning || !!result}
              className={cn(
                "absolute w-16 h-16 rounded-full z-10",
                "bg-gradient-to-br from-amber-400 to-rose-500",
                "flex items-center justify-center",
                "shadow-lg shadow-rose-500/30",
                "disabled:opacity-70 disabled:cursor-not-allowed"
              )}
            >
              <span className="text-white font-bold text-xs">
                {spinning ? "..." : "GIRAR"}
              </span>
            </motion.button>
          </div>
          
          {/* Resultado */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="bg-slate-800/90 rounded-2xl p-5 border border-white/10"
              >
                {/* Raridade */}
                <div className="flex justify-center mb-3">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold",
                    `bg-gradient-to-r ${getRarityGradient(result.rarity)} text-white`
                  )}>
                    ✦ {getRarityLabel(result.rarity)}
                  </span>
                </div>
                
                {/* Prêmio */}
                <div className="text-center mb-4">
                  <span className="text-4xl mb-2 block">{result.emoji}</span>
                  <p className="text-2xl font-bold text-white">+{result.value}</p>
                  <p className="text-white/60 text-sm">
                    💎 {result.value} pérolas{firstSpin ? " - Bônus do primeiro giro!" : ""}
                  </p>
                </div>
                
                {/* Botão resgatar */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleClaim}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold"
                >
                  Resgatar Prêmio
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default DailySpinPremium
