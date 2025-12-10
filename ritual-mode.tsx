"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 🌅 RITUAL MODE - Onboarding Diário Premium
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Uma experiência sensorial de "chegada" ao app.
 * Aparece 1x/dia antes da home, pedindo a intenção do dia.
 * 
 * PERFORMANCE:
 * - Zero dependências extras (CSS puro)
 * - Gradientes CSS ao invés de imagens
 * - Transições GPU-accelerated (transform, opacity)
 * - Lazy hydration friendly
 */

import { useState, useEffect, useCallback } from "react"
import { Sparkles, ArrowRight, Sun, Sunset, Moon } from "lucide-react"
import { cn } from "@/lib/utils"

// ═══════════════════════════════════════════════════════════════════════════════
// TIPOS E CONSTANTES
// ═══════════════════════════════════════════════════════════════════════════════

type TimeOfDay = "morning" | "afternoon" | "evening"

interface RitualModeProps {
  onComplete: (intention: string) => void
}

// Configurações visuais por período
const TIME_CONFIG: Record<TimeOfDay, {
  greeting: string
  question: string
  gradient: string
  accentColor: string
  icon: typeof Sun
  particleColor: string
}> = {
  morning: {
    greeting: "Bom dia",
    question: "Qual é sua intenção para hoje?",
    gradient: "from-amber-100 via-orange-50 to-rose-100",
    accentColor: "text-amber-700",
    icon: Sun,
    particleColor: "bg-amber-300/40"
  },
  afternoon: {
    greeting: "Boa tarde",
    question: "Como deseja conduzir o resto do dia?",
    gradient: "from-sky-100 via-indigo-50 to-purple-100",
    accentColor: "text-indigo-700",
    icon: Sunset,
    particleColor: "bg-indigo-300/40"
  },
  evening: {
    greeting: "Boa noite",
    question: "Qual gratidão você leva para o sono?",
    gradient: "from-slate-900 via-indigo-950 to-purple-950",
    accentColor: "text-purple-300",
    icon: Moon,
    particleColor: "bg-purple-400/30"
  }
}

// Sugestões de intenções por período
const INTENTION_SUGGESTIONS: Record<TimeOfDay, string[]> = {
  morning: [
    "Ser gentil comigo mesma",
    "Focar no que importa",
    "Manter a calma",
    "Celebrar pequenas vitórias"
  ],
  afternoon: [
    "Respirar antes de reagir",
    "Honrar meu ritmo",
    "Soltar o que não controlo",
    "Nutrir minha energia"
  ],
  evening: [
    "Descansar sem culpa",
    "Agradecer o dia",
    "Perdoar meus erros",
    "Confiar no processo"
  ]
}

// ═══════════════════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════════════════

function getTimeOfDay(): TimeOfDay {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 12) return "morning"
  if (hour >= 12 && hour < 18) return "afternoon"
  return "evening"
}

function getUserName(): string {
  if (typeof window === "undefined") return ""
  return localStorage.getItem("levia_user_name") || ""
}

// Verifica se já fez o ritual hoje
function hasCompletedRitualToday(): boolean {
  if (typeof window === "undefined") return true
  const lastRitual = localStorage.getItem("levia_ritual_date")
  const today = new Date().toDateString()
  return lastRitual === today
}

// Salva a intenção do dia
function saveIntention(intention: string): void {
  if (typeof window === "undefined") return
  const today = new Date().toDateString()
  localStorage.setItem("levia_ritual_date", today)
  localStorage.setItem("levia_daily_intention", intention)
  localStorage.setItem("levia_intention_timestamp", new Date().toISOString())
}

// Recupera a intenção do dia (para uso em outros componentes)
export function getDailyIntention(): string | null {
  if (typeof window === "undefined") return null
  const intentionDate = localStorage.getItem("levia_ritual_date")
  const today = new Date().toDateString()
  if (intentionDate !== today) return null
  return localStorage.getItem("levia_daily_intention")
}

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENTES INTERNOS
// ═══════════════════════════════════════════════════════════════════════════════

// Partículas flutuantes (CSS puro, sem JS animation loop)
function FloatingParticles({ color }: { color: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className={cn(
            "absolute rounded-full blur-sm",
            color,
            i % 3 === 0 ? "w-2 h-2" : i % 3 === 1 ? "w-3 h-3" : "w-1.5 h-1.5"
          )}
          style={{
            left: `${10 + (i * 7) % 80}%`,
            top: `${15 + (i * 11) % 70}%`,
            animation: `float ${8 + (i % 4) * 2}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
            opacity: 0.6 + (i % 3) * 0.2
          }}
        />
      ))}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-5px); }
          75% { transform: translateY(-25px) translateX(5px); }
        }
      `}</style>
    </div>
  )
}

// Chip de sugestão
function SuggestionChip({ 
  text, 
  onClick, 
  isEvening 
}: { 
  text: string
  onClick: () => void
  isEvening: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
        "hover:scale-105 active:scale-95",
        isEvening
          ? "bg-white/10 text-white/80 hover:bg-white/20 border border-white/10"
          : "bg-white/60 text-slate-700 hover:bg-white/80 border border-white/20 shadow-sm"
      )}
    >
      {text}
    </button>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════════

export function RitualMode({ onComplete }: RitualModeProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isExiting, setIsExiting] = useState(false)
  const [intention, setIntention] = useState("")
  const [userName, setUserName] = useState("")
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("morning")
  
  useEffect(() => {
    setTimeOfDay(getTimeOfDay())
    setUserName(getUserName())
  }, [])
  
  const config = TIME_CONFIG[timeOfDay]
  const suggestions = INTENTION_SUGGESTIONS[timeOfDay]
  const isEvening = timeOfDay === "evening"
  const Icon = config.icon
  
  const handleSubmit = useCallback(() => {
    if (!intention.trim()) return
    
    // Salvar intenção
    saveIntention(intention.trim())
    
    // Animação de saída
    setIsExiting(true)
    
    // Aguardar animação e chamar callback
    setTimeout(() => {
      setIsVisible(false)
      onComplete(intention.trim())
    }, 600)
  }, [intention, onComplete])
  
  const handleSuggestionClick = useCallback((text: string) => {
    setIntention(text)
  }, [])
  
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && intention.trim()) {
      e.preventDefault()
      handleSubmit()
    }
  }, [intention, handleSubmit])
  
  if (!isVisible) return null
  
  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center p-6",
        "transition-all duration-600 ease-out",
        isExiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
      )}
    >
      {/* Background Gradient */}
      <div 
        className={cn(
          "absolute inset-0 bg-gradient-to-br transition-opacity duration-1000",
          config.gradient
        )} 
      />
      
      {/* Partículas decorativas */}
      <FloatingParticles color={config.particleColor} />
      
      {/* Overlay sutil para profundidade */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-white/10" />
      
      {/* Conteúdo Principal */}
      <div 
        className={cn(
          "relative z-10 w-full max-w-md flex flex-col items-center text-center",
          "transition-all duration-500 ease-out",
          isExiting ? "translate-y-8 opacity-0" : "translate-y-0 opacity-100"
        )}
      >
        {/* Ícone do período */}
        <div 
          className={cn(
            "mb-6 p-4 rounded-full",
            isEvening ? "bg-white/10" : "bg-white/50 shadow-lg"
          )}
        >
          <Icon 
            className={cn(
              "w-10 h-10",
              isEvening ? "text-amber-300" : "text-amber-500"
            )} 
          />
        </div>
        
        {/* Saudação */}
        <h1 
          className={cn(
            "text-3xl font-serif font-medium mb-2 tracking-tight",
            isEvening ? "text-white" : "text-slate-800"
          )}
        >
          {config.greeting}{userName ? `, ${userName}` : ""} ✨
        </h1>
        
        {/* Pergunta */}
        <p 
          className={cn(
            "text-lg mb-8 font-light",
            isEvening ? "text-white/70" : "text-slate-600"
          )}
        >
          {config.question}
        </p>
        
        {/* Input de Intenção */}
        <div className="w-full mb-6">
          <div 
            className={cn(
              "relative rounded-2xl overflow-hidden",
              isEvening 
                ? "bg-white/10 border border-white/20" 
                : "bg-white/70 border border-white/50 shadow-lg"
            )}
          >
            <textarea
              value={intention}
              onChange={(e) => setIntention(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escreva sua intenção..."
              rows={3}
              className={cn(
                "w-full px-5 py-4 bg-transparent resize-none",
                "text-lg font-light placeholder:text-slate-400",
                "focus:outline-none focus:ring-0",
                isEvening 
                  ? "text-white placeholder:text-white/40" 
                  : "text-slate-700"
              )}
              autoFocus
            />
            
            {/* Botão de envio */}
            <button
              onClick={handleSubmit}
              disabled={!intention.trim()}
              className={cn(
                "absolute bottom-3 right-3 p-3 rounded-xl",
                "transition-all duration-200",
                "disabled:opacity-30 disabled:cursor-not-allowed",
                "hover:scale-105 active:scale-95",
                intention.trim()
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                  : isEvening 
                    ? "bg-white/10 text-white/50" 
                    : "bg-slate-200 text-slate-400"
              )}
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Sugestões */}
        <div className="w-full">
          <p 
            className={cn(
              "text-xs uppercase tracking-wider mb-3 font-medium",
              isEvening ? "text-white/40" : "text-slate-400"
            )}
          >
            ou escolha uma sugestão
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {suggestions.map((text) => (
              <SuggestionChip
                key={text}
                text={text}
                onClick={() => handleSuggestionClick(text)}
                isEvening={isEvening}
              />
            ))}
          </div>
        </div>
        
        {/* Indicador de Lévia */}
        <div 
          className={cn(
            "mt-8 flex items-center gap-2 text-sm",
            isEvening ? "text-white/40" : "text-slate-400"
          )}
        >
          <Sparkles className="w-4 h-4" />
          <span>A Lev.IA vai usar isso para te guiar hoje</span>
        </div>
        
        {/* Botão de Pular */}
        <button
          onClick={() => {
            // Salvar que pulou (para não mostrar de novo hoje)
            const today = new Date().toDateString()
            localStorage.setItem("levia_ritual_date", today)
            setIsExiting(true)
            setTimeout(() => {
              setIsVisible(false)
              onComplete("")
            }, 600)
          }}
          className={cn(
            "mt-6 text-sm font-medium transition-all duration-200",
            "hover:scale-105 active:scale-95",
            isEvening 
              ? "text-white/30 hover:text-white/50" 
              : "text-slate-400 hover:text-slate-600"
          )}
        >
          Pular por hoje
        </button>
      </div>
      
      {/* Safe area bottom padding */}
      <div className="h-safe-area-inset-bottom" />
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// WRAPPER COM VERIFICAÇÃO
// ═══════════════════════════════════════════════════════════════════════════════

interface RitualModeWrapperProps {
  children: React.ReactNode
}

export function RitualModeWrapper({ children }: RitualModeWrapperProps) {
  const [showRitual, setShowRitual] = useState(false)
  const [isReady, setIsReady] = useState(false)
  
  useEffect(() => {
    // Verificar se deve mostrar o ritual
    const shouldShow = !hasCompletedRitualToday()
    setShowRitual(shouldShow)
    setIsReady(true)
  }, [])
  
  const handleComplete = useCallback((intention: string) => {
    setShowRitual(false)
    // Disparar evento para outros componentes saberem
    window.dispatchEvent(new CustomEvent('levia_ritual_complete', { 
      detail: { intention } 
    }))
  }, [])
  
  // Aguardar hydration
  if (!isReady) {
    return <>{children}</>
  }
  
  return (
    <>
      {showRitual && <RitualMode onComplete={handleComplete} />}
      <div 
        className={cn(
          "transition-opacity duration-500",
          showRitual ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        {children}
      </div>
    </>
  )
}

export default RitualMode
