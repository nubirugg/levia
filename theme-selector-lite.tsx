"use client"

/**
 * 🎨 THEME SELECTOR LITE - CSS PURO
 * Sem Framer Motion, mais rápido e sem travamentos
 */

import { useState, useEffect, useCallback } from "react"
import { Check, Lock, Sparkles, X, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { 
  THEMES, 
  Theme, 
  getActiveTheme, 
  setActiveTheme, 
  isThemeUnlocked,
  purchaseTheme,
  applyTheme
} from "@/lib/themes"

interface ThemeSelectorLiteProps {
  isOpen: boolean
  onClose: () => void
  userPearls: number
  onPurchase: (themeId: string, price: number) => boolean
}

// Card de tema simplificado
const ThemeCard = ({ 
  theme, 
  isActive, 
  isSelected, 
  isUnlocked, 
  onSelect 
}: { 
  theme: Theme
  isActive: boolean
  isSelected: boolean
  isUnlocked: boolean
  onSelect: () => void
}) => (
  <button
    onClick={onSelect}
    className={cn(
      "relative rounded-2xl overflow-hidden text-left transition-all duration-200 h-36",
      "hover:scale-[1.02] active:scale-[0.98]",
      isSelected
        ? "ring-2 ring-offset-2 ring-offset-slate-950"
        : "ring-1 ring-white/10",
      !isUnlocked && "opacity-80"
    )}
    style={{
      background: `linear-gradient(180deg, ${theme.colors.backgroundGradientFrom} 0%, ${theme.colors.backgroundGradientTo} 100%)`,
      borderColor: isSelected ? theme.colors.primary : undefined,
    }}
  >
    {/* Orbs decorativos */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-40"
        style={{ background: theme.colors.primary }}
      />
      <div 
        className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full blur-2xl opacity-30"
        style={{ background: theme.colors.secondary }}
      />
    </div>

    {/* Conteúdo */}
    <div className="relative p-3 h-full flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <span className="text-2xl">{theme.emoji}</span>
        {!isUnlocked && <Lock className="w-4 h-4 text-white/50" />}
        {isActive && isUnlocked && (
          <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
            <Check className="w-3 h-3 text-slate-900" />
          </div>
        )}
      </div>
      
      <div>
        <h3 className="font-semibold text-white text-sm">{theme.name}</h3>
        {theme.isPremium && !isUnlocked && theme.pearlPrice && (
          <p className="text-xs text-white/60 flex items-center gap-1 mt-1">
            💎 {theme.pearlPrice}
          </p>
        )}
      </div>
    </div>
  </button>
)

export function ThemeSelectorLite({ isOpen, onClose, userPearls, onPurchase }: ThemeSelectorLiteProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null)
  const [showDetail, setShowDetail] = useState(false)
  const [activeTheme, setActiveThemeState] = useState<Theme>(THEMES[0])
  const [originalThemeId, setOriginalThemeId] = useState<string>("")

  // Animação de entrada
  useEffect(() => {
    if (isOpen) {
      const current = getActiveTheme()
      setActiveThemeState(current)
      setOriginalThemeId(current.id)
      setSelectedTheme(null)
      setShowDetail(false)
      requestAnimationFrame(() => setIsVisible(true))
    } else {
      setIsVisible(false)
    }
  }, [isOpen])

  const handleSelectTheme = (theme: Theme) => {
    setSelectedTheme(theme)
    setShowDetail(true)
    // Preview ao selecionar
    applyTheme(theme)
  }

  const handleBack = () => {
    setShowDetail(false)
    // Restaurar tema original no preview
    const original = THEMES.find(t => t.id === originalThemeId) || THEMES[0]
    applyTheme(original)
  }

  const handleApplyTheme = useCallback(() => {
    if (!selectedTheme) return
    
    // Salvar e aplicar
    localStorage.setItem('levia_active_theme', selectedTheme.id)
    applyTheme(selectedTheme)
    setActiveThemeState(selectedTheme)
    
    // Disparar evento
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: selectedTheme }))
    
    // Fechar imediatamente
    setIsVisible(false)
    setTimeout(onClose, 150)
  }, [selectedTheme, onClose])

  const handlePurchaseTheme = useCallback(() => {
    if (!selectedTheme || !selectedTheme.pearlPrice) return
    
    const success = onPurchase(selectedTheme.id, selectedTheme.pearlPrice)
    if (success) {
      purchaseTheme(selectedTheme.id)
      localStorage.setItem('levia_active_theme', selectedTheme.id)
      applyTheme(selectedTheme)
      setActiveThemeState(selectedTheme)
      window.dispatchEvent(new CustomEvent('themeChanged', { detail: selectedTheme }))
      
      setIsVisible(false)
      setTimeout(onClose, 150)
    }
  }, [selectedTheme, onPurchase, onClose])

  const handleClose = useCallback(() => {
    // Restaurar tema original
    const original = THEMES.find(t => t.id === originalThemeId) || THEMES[0]
    applyTheme(original)
    
    setIsVisible(false)
    setTimeout(onClose, 150)
  }, [originalThemeId, onClose])

  if (!isOpen) return null

  return (
    <div className={cn(
      "fixed inset-0 z-50 flex items-end sm:items-center justify-center transition-opacity duration-200",
      isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
    )}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div 
        className={cn(
          "relative w-full max-w-lg bg-slate-950 rounded-t-3xl sm:rounded-3xl overflow-hidden transition-transform duration-300",
          isVisible ? "translate-y-0" : "translate-y-full"
        )}
        style={{ maxHeight: "90vh" }}
      >
        {showDetail && selectedTheme ? (
          // Detalhe do tema
          <div className="anim-fade-in">
            {/* Preview do tema */}
            <div 
              className="h-48 relative overflow-hidden"
              style={{
                background: `linear-gradient(180deg, ${selectedTheme.colors.backgroundGradientFrom} 0%, ${selectedTheme.colors.backgroundGradientTo} 100%)`
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl">{selectedTheme.emoji}</span>
              </div>
              <div 
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-40"
                style={{ background: selectedTheme.colors.primary }}
              />
              <div 
                className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full blur-3xl opacity-30"
                style={{ background: selectedTheme.colors.secondary }}
              />
            </div>
            
            {/* Info */}
            <div className="p-4">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 text-white/60 hover:text-white mb-4 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Voltar
              </button>
              
              <h2 className="text-2xl font-bold text-white mb-2">{selectedTheme.name}</h2>
              <p className="text-white/60 mb-6">{selectedTheme.description}</p>
              
              {isThemeUnlocked(selectedTheme.id) ? (
                <button
                  onClick={handleApplyTheme}
                  className="w-full py-4 rounded-2xl font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{ background: `linear-gradient(135deg, ${selectedTheme.colors.primary}, ${selectedTheme.colors.secondary})` }}
                >
                  ✨ Aplicar Tema
                </button>
              ) : (
                <div className="space-y-3">
                  <button
                    onClick={handlePurchaseTheme}
                    disabled={userPearls < (selectedTheme.pearlPrice || 0)}
                    className={cn(
                      "w-full py-4 rounded-2xl font-semibold text-white transition-all",
                      userPearls >= (selectedTheme.pearlPrice || 0)
                        ? "hover:scale-[1.02] active:scale-[0.98]"
                        : "opacity-50 cursor-not-allowed"
                    )}
                    style={{ background: `linear-gradient(135deg, ${selectedTheme.colors.primary}, ${selectedTheme.colors.secondary})` }}
                  >
                    💎 Desbloquear por {selectedTheme.pearlPrice} pérolas
                  </button>
                  <p className="text-center text-white/40 text-sm">
                    Você tem {userPearls} pérolas
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          // Lista de temas
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="p-4 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    Escolha seu Tema
                  </h2>
                  <p className="text-slate-400 text-sm">
                    Toque para ver o preview
                  </p>
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5 text-white/70" />
                </button>
              </div>
            </div>
            
            {/* Grid de temas */}
            <div 
              className="flex-1 overflow-y-auto p-4"
              style={{ maxHeight: "calc(90vh - 80px)" }}
            >
              <div className="grid grid-cols-2 gap-3">
                {THEMES.map((theme) => (
                  <ThemeCard
                    key={theme.id}
                    theme={theme}
                    isActive={activeTheme.id === theme.id}
                    isSelected={selectedTheme?.id === theme.id}
                    isUnlocked={isThemeUnlocked(theme.id)}
                    onSelect={() => handleSelectTheme(theme)}
                  />
                ))}
              </div>
              
              <p className="text-center text-slate-500 text-xs mt-4 pb-4">
                💎 Ganhe pérolas completando hábitos para desbloquear temas premium
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ThemeSelectorLite
