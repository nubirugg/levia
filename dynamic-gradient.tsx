"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🌈 DYNAMIC GRADIENT - Background que muda com a hora do dia
 * ═══════════════════════════════════════════════════════════════════════════
 * Técnica: Priming Visual (Iceberg)
 * 
 * Cores diferentes para cada período do dia:
 * - Manhã: Amarelo/Dourado (energia, despertar)
 * - Tarde: Teal/Azul (foco, produtividade)
 * - Noite: Roxo/Índigo (relaxamento, introspecção)
 */

import { useState, useEffect, ReactNode } from "react"
import { motion } from "framer-motion"
import { getTimeOfDay, getCurrentPriming, type TimeOfDay } from "@/lib/behavior-system"
import { cn } from "@/lib/utils"

// ═══════════════════════════════════════════════════════════════════════════
// 🎨 CONFIGURAÇÕES DE COR POR PERÍODO
// ═══════════════════════════════════════════════════════════════════════════

interface TimeTheme {
  id: TimeOfDay
  name: string
  emoji: string
  // Cores para fundo
  bgGradient: string
  bgGradientDark: string
  // Cores para cards
  cardGradient: string
  // Cores para texto/accent
  accentColor: string
  accentGradient: string
  // Cores para botões
  buttonGradient: string
  // Sombras
  shadowColor: string
}

const TIME_THEMES: Record<TimeOfDay, TimeTheme> = {
  morning: {
    id: 'morning',
    name: 'Manhã',
    emoji: '🌅',
    bgGradient: 'from-amber-50 via-orange-50 to-rose-50',
    bgGradientDark: 'from-amber-950 via-orange-950 to-slate-950',
    cardGradient: 'from-amber-100/50 to-orange-100/50',
    accentColor: '#F59E0B',
    accentGradient: 'from-amber-500 to-orange-500',
    buttonGradient: 'from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600',
    shadowColor: 'shadow-amber-500/20',
  },
  afternoon: {
    id: 'afternoon',
    name: 'Tarde',
    emoji: '☀️',
    bgGradient: 'from-teal-50 via-cyan-50 to-blue-50',
    bgGradientDark: 'from-teal-950 via-cyan-950 to-slate-950',
    cardGradient: 'from-teal-100/50 to-cyan-100/50',
    accentColor: '#14B8A6',
    accentGradient: 'from-teal-500 to-cyan-500',
    buttonGradient: 'from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600',
    shadowColor: 'shadow-teal-500/20',
  },
  evening: {
    id: 'evening',
    name: 'Fim de Tarde',
    emoji: '🌆',
    bgGradient: 'from-violet-50 via-purple-50 to-pink-50',
    bgGradientDark: 'from-violet-950 via-purple-950 to-slate-950',
    cardGradient: 'from-violet-100/50 to-purple-100/50',
    accentColor: '#8B5CF6',
    accentGradient: 'from-violet-500 to-purple-500',
    buttonGradient: 'from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600',
    shadowColor: 'shadow-violet-500/20',
  },
  night: {
    id: 'night',
    name: 'Noite',
    emoji: '🌙',
    bgGradient: 'from-indigo-50 via-blue-50 to-slate-100',
    bgGradientDark: 'from-indigo-950 via-blue-950 to-slate-950',
    cardGradient: 'from-indigo-100/50 to-blue-100/50',
    accentColor: '#6366F1',
    accentGradient: 'from-indigo-500 to-blue-600',
    buttonGradient: 'from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700',
    shadowColor: 'shadow-indigo-500/20',
  },
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎭 HOOK PARA TEMA POR HORA
// ═══════════════════════════════════════════════════════════════════════════

export function useTimeTheme() {
  const [theme, setTheme] = useState<TimeTheme>(TIME_THEMES.morning)
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
    
    const updateTheme = () => {
      const timeOfDay = getTimeOfDay()
      setTheme(TIME_THEMES[timeOfDay])
    }
    
    updateTheme()
    
    // Atualizar a cada minuto
    const interval = setInterval(updateTheme, 60000)
    
    return () => clearInterval(interval)
  }, [])
  
  return {
    theme,
    timeOfDay: theme.id,
    mounted,
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🖼️ COMPONENTES
// ═══════════════════════════════════════════════════════════════════════════

interface DynamicBackgroundProps {
  children: ReactNode
  className?: string
  enableAnimation?: boolean
}

/**
 * Container com gradiente que muda conforme hora do dia
 */
export function DynamicBackground({ 
  children, 
  className,
  enableAnimation = true 
}: DynamicBackgroundProps) {
  const { theme, mounted } = useTimeTheme()
  
  if (!mounted) {
    return (
      <div className={cn(
        "min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950",
        className
      )}>
        {children}
      </div>
    )
  }
  
  return (
    <motion.div
      initial={enableAnimation ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "min-h-screen bg-gradient-to-br transition-colors duration-1000",
        theme.bgGradient,
        `dark:${theme.bgGradientDark}`,
        className
      )}
    >
      {children}
    </motion.div>
  )
}

interface TimeAwareCardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'accent' | 'subtle'
}

/**
 * Card com cores que se adaptam à hora do dia
 */
export function TimeAwareCard({ 
  children, 
  className,
  variant = 'default'
}: TimeAwareCardProps) {
  const { theme } = useTimeTheme()
  
  const variants = {
    default: "bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800",
    accent: cn(
      "bg-gradient-to-br",
      theme.cardGradient,
      "dark:from-slate-800/50 dark:to-slate-900/50",
      "border border-white/50 dark:border-slate-700/50"
    ),
    subtle: "bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-white/20 dark:border-slate-700/50",
  }
  
  return (
    <div className={cn(
      "rounded-2xl p-4 transition-colors duration-500",
      variants[variant],
      theme.shadowColor,
      className
    )}>
      {children}
    </div>
  )
}

interface TimeAwareButtonProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Botão com gradiente que muda conforme hora do dia
 */
export function TimeAwareButton({
  children,
  onClick,
  className,
  disabled = false,
  size = 'md'
}: TimeAwareButtonProps) {
  const { theme } = useTimeTheme()
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  }
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "rounded-xl font-semibold text-white transition-all duration-300",
        "bg-gradient-to-r",
        theme.buttonGradient,
        theme.shadowColor,
        "shadow-lg",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        sizes[size],
        className
      )}
    >
      {children}
    </button>
  )
}

interface TimeIndicatorProps {
  showEmoji?: boolean
  showName?: boolean
  className?: string
}

/**
 * Indicador visual do período do dia
 */
export function TimeIndicator({ 
  showEmoji = true, 
  showName = true,
  className 
}: TimeIndicatorProps) {
  const { theme, mounted } = useTimeTheme()
  const priming = mounted ? getCurrentPriming() : { greeting: 'Olá' }
  
  if (!mounted) return null
  
  return (
    <div className={cn(
      "flex items-center gap-2 px-3 py-1.5 rounded-full",
      "bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm",
      "border border-gray-200 dark:border-slate-700",
      className
    )}>
      {showEmoji && <span className="text-lg">{theme.emoji}</span>}
      {showName && (
        <span className="text-sm font-medium text-foreground">
          {priming.greeting}
        </span>
      )}
    </div>
  )
}

interface GradientTextProps {
  children: ReactNode
  className?: string
}

/**
 * Texto com gradiente que muda conforme hora do dia
 */
export function GradientText({ children, className }: GradientTextProps) {
  const { theme } = useTimeTheme()
  
  return (
    <span className={cn(
      "bg-gradient-to-r bg-clip-text text-transparent",
      theme.accentGradient,
      className
    )}>
      {children}
    </span>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎨 UTILITÁRIOS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Retorna a cor de accent atual baseada na hora
 */
export function useAccentColor() {
  const { theme } = useTimeTheme()
  return theme.accentColor
}

/**
 * Retorna classes de gradiente para uso customizado
 */
export function useGradientClasses() {
  const { theme } = useTimeTheme()
  
  return {
    bgGradient: theme.bgGradient,
    accentGradient: theme.accentGradient,
    buttonGradient: theme.buttonGradient,
    cardGradient: theme.cardGradient,
    shadowColor: theme.shadowColor,
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 📤 EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export {
  TIME_THEMES,
  type TimeTheme,
}

export default DynamicBackground
