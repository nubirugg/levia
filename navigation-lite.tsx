"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 🚀 NAVEGAÇÃO - Versão Emocional
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Nomenclatura transformada:
 * - Rotinas → Rituais
 * - Ajustes → Santuário
 * - S.O.S → Colo
 * - E-books → Biblioteca
 */

import { useState } from "react"
import { 
  Home, Sparkles, BarChart3, Crown, Plus, X,
  Book, MessageCircle, Heart, Moon
} from "lucide-react"
import { cn } from "@/lib/utils"

interface NavigationLiteProps {
  currentPage: string
  onNavigate: (page: string) => void
  onOpenSOS?: () => void
}

// FAB Actions - Menu flutuante simplificado
const fabActions = [
  { 
    id: "levia", 
    label: "Lev.IA", 
    desc: "Sua companheira",
    icon: MessageCircle, 
    color: "from-purple-500 to-pink-500", 
    navigateTo: "levia" 
  },
  { 
    id: "biblioteca", 
    label: "Biblioteca", 
    desc: "Sons & Livros",
    icon: Book, 
    color: "from-cyan-500 to-blue-500", 
    navigateTo: "biblioteca" 
  },
{ 
    id: "cosmic", 
    label: "Cosmic", 
    desc: "Mapa estelar",
    icon: Moon, 
    color: "from-purple-500 to-pink-500", 
    navigateTo: "cosmic" 
  },
  { 
    id: "colo", 
    label: "Colo", 
    desc: "Acolhimento",
    icon: Heart, 
    color: "from-rose-500 to-pink-500", 
    navigateTo: "colo" 
  },
]

// Bottom Nav Items - Navegação principal
const navItems = [
  { id: "home", label: "Hoje", icon: Home },
  { id: "routines", label: "Rituais", icon: Sparkles },
  { id: "fab", label: "", icon: null }, // Placeholder para FAB
  { id: "progress", label: "Evolução", icon: BarChart3 },
  { id: "settings", label: "Santuário", icon: Crown },
]

export function NavigationLite({ currentPage, onNavigate, onOpenSOS }: NavigationLiteProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleFabClick = () => setIsOpen(!isOpen)

  const handleActionClick = (action: typeof fabActions[0]) => {
    setIsOpen(false)
    if (action.navigateTo === "colo") {
      onOpenSOS?.()
    } else {
      onNavigate(action.navigateTo)
    }
  }

  return (
    <>
      {/* Backdrop - CSS only */}
      <div 
        className={cn(
          "fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-200",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* FAB Actions - Menu flutuante */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-3">
        {fabActions.map((action, index) => {
          const Icon = action.icon
          return (
            <button
              key={action.id}
              onClick={() => handleActionClick(action)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-900/95 border border-white/10 transition-all duration-200 shadow-xl",
                isOpen 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-4 pointer-events-none"
              )}
              style={{ 
                transitionDelay: isOpen ? `${index * 40}ms` : '0ms'
              }}
            >
              <div className={cn(
                "w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-lg",
                action.color
              )}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-[100px]">
                <span className="text-white font-medium text-sm block">{action.label}</span>
                <span className="text-white/50 text-xs">{action.desc}</span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-xl border-t border-white/5 safe-area-bottom">
        <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
          {navItems.map((item) => {
            if (item.id === "fab") {
              return (
                <button
                  key="fab"
                  onClick={handleFabClick}
                  className={cn(
                    "relative -mt-6 w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-200",
                    isOpen
                      ? "bg-white/10 rotate-45"
                      : "bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-500/30"
                  )}
                >
                  {isOpen ? (
                    <X className="w-7 h-7 text-white" />
                  ) : (
                    <Plus className="w-7 h-7 text-white" strokeWidth={2.5} />
                  )}
                </button>
              )
            }

            const Icon = item.icon!
            const isActive = currentPage === item.id

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="flex flex-col items-center justify-center gap-1 py-2 px-3 min-w-[60px] transition-colors"
              >
                <Icon className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-purple-400" : "text-white/40"
                )} />
                <span className={cn(
                  "text-[10px] font-medium transition-colors",
                  isActive ? "text-purple-400" : "text-white/40"
                )}>
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}

export default NavigationLite
