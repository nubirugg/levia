"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 🛠️ DEV TOOLS - Ferramentas de Desenvolvimento/Teste
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Ativa com: ?dev=1 na URL ou tocando 5x no logo
 * Permite desbloquear premium, cosmic, resetar dados, etc.
 */

import { useState, useEffect, useCallback } from "react"
import { 
  X, Crown, Moon, RotateCcw, Trash2, Eye, 
  ChevronDown, ChevronUp, Sparkles, Zap, CheckCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

interface DevToolsProps {
  isOpen: boolean
  onClose: () => void
}

export function DevTools({ isOpen, onClose }: DevToolsProps) {
  const [isPremium, setIsPremium] = useState(false)
  const [hasCosmic, setHasCosmic] = useState(false)
  const [hasOnboarding, setHasOnboarding] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  
  // Carregar estado atual
  useEffect(() => {
    if (!isOpen) return
    
    // Premium
    const userData = localStorage.getItem("levia_user_data")
    if (userData) {
      const parsed = JSON.parse(userData)
      setIsPremium(parsed.isPremium === true)
      setHasCosmic(parsed.cosmicAccess === true)
    }
    
    // Onboarding
    const user = localStorage.getItem("levia_user")
    if (user) {
      const parsed = JSON.parse(user)
      setHasOnboarding(parsed.onboardingCompleted === true)
    }
  }, [isOpen])
  
  const showMessage = useCallback((msg: string) => {
    setMessage(msg)
    setTimeout(() => setMessage(null), 2000)
  }, [])
  
  const togglePremium = useCallback(() => {
    const newValue = !isPremium
    
    // Atualizar levia_user_data
    let userData = localStorage.getItem("levia_user_data")
    let data = userData ? JSON.parse(userData) : {}
    data.isPremium = newValue
    data.premiumUntil = newValue ? "2099-12-31" : null
    localStorage.setItem("levia_user_data", JSON.stringify(data))
    
    // Atualizar levia_user também
    let user = localStorage.getItem("levia_user")
    if (user) {
      let userParsed = JSON.parse(user)
      userParsed.isPremium = newValue
      userParsed.premiumUntil = newValue ? "2099-12-31" : null
      localStorage.setItem("levia_user", JSON.stringify(userParsed))
    }
    
    setIsPremium(newValue)
    showMessage(newValue ? "✅ Premium ativado!" : "❌ Premium desativado")
  }, [isPremium, showMessage])
  
  const toggleCosmic = useCallback(() => {
    const newValue = !hasCosmic
    
    let userData = localStorage.getItem("levia_user_data")
    let data = userData ? JSON.parse(userData) : {}
    data.cosmicAccess = newValue
    localStorage.setItem("levia_user_data", JSON.stringify(data))
    
    setHasCosmic(newValue)
    showMessage(newValue ? "🌙 Cosmic ativado!" : "❌ Cosmic desativado")
  }, [hasCosmic, showMessage])
  
  const unlockAll = useCallback(() => {
    // Desbloquear tudo de uma vez
    let userData = localStorage.getItem("levia_user_data") 
    let data = userData ? JSON.parse(userData) : {}
    data.isPremium = true
    data.premiumUntil = "2099-12-31"
    data.cosmicAccess = true
    data.pearls = 9999
    localStorage.setItem("levia_user_data", JSON.stringify(data))
    
    // Atualizar levia_user
    let user = localStorage.getItem("levia_user")
    if (user) {
      let userParsed = JSON.parse(user)
      userParsed.isPremium = true
      userParsed.premiumUntil = "2099-12-31"
      userParsed.onboardingCompleted = true
      localStorage.setItem("levia_user", JSON.stringify(userParsed))
    } else {
      // Criar usuário se não existir
      localStorage.setItem("levia_user", JSON.stringify({
        name: "Admin",
        createdAt: new Date().toISOString(),
        isPremium: true,
        premiumUntil: "2099-12-31",
        onboardingCompleted: true,
        leviaMessagesToday: 0
      }))
    }
    
    // Marcar onboarding como completo
    localStorage.setItem("levia_onboarding_complete", "true")
    
    setIsPremium(true)
    setHasCosmic(true)
    setHasOnboarding(true)
    
    showMessage("🚀 TUDO DESBLOQUEADO!")
  }, [showMessage])
  
  const skipOnboarding = useCallback(() => {
    let user = localStorage.getItem("levia_user")
    if (user) {
      let userParsed = JSON.parse(user)
      userParsed.onboardingCompleted = true
      localStorage.setItem("levia_user", JSON.stringify(userParsed))
    } else {
      localStorage.setItem("levia_user", JSON.stringify({
        name: "Visitante",
        createdAt: new Date().toISOString(),
        isPremium: false,
        onboardingCompleted: true,
        leviaMessagesToday: 0
      }))
    }
    localStorage.setItem("levia_onboarding_complete", "true")
    setHasOnboarding(true)
    showMessage("✅ Onboarding pulado!")
  }, [showMessage])
  
  const resetRitualMode = useCallback(() => {
    localStorage.removeItem("levia_ritual_date")
    localStorage.removeItem("levia_daily_ritual")
    localStorage.removeItem("levia_daily_intention")
    showMessage("🌅 Ritual Mode resetado!")
  }, [showMessage])
  
  const resetAllData = useCallback(() => {
    if (!confirm("⚠️ Isso vai apagar TODOS os dados do app. Continuar?")) return
    
    // Limpar tudo que começa com levia_
    const keysToRemove: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith("levia_")) {
        keysToRemove.push(key)
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key))
    
    showMessage("🗑️ Todos os dados apagados!")
    setTimeout(() => window.location.reload(), 1000)
  }, [showMessage])
  
  if (!isOpen) return null
  
  return (
    <div className="fixed inset-0 z-[200] flex items-end justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div 
        className="w-full max-w-md bg-slate-900 border border-white/10 rounded-t-3xl rounded-b-xl overflow-hidden animate-in slide-in-from-bottom duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-gradient-to-r from-purple-500/20 to-pink-500/20">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-white">Dev Tools</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10">
            <X className="w-5 h-5 text-white/60" />
          </button>
        </div>
        
        {/* Message Toast */}
        {message && (
          <div className="absolute top-16 left-4 right-4 bg-emerald-500 text-white py-2 px-4 rounded-xl text-center font-medium animate-in fade-in zoom-in duration-200">
            {message}
          </div>
        )}
        
        {/* Content */}
        <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
          {/* Quick Unlock */}
          <button
            onClick={unlockAll}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-amber-500/30 transition-all"
          >
            <Sparkles className="w-5 h-5" />
            DESBLOQUEAR TUDO
          </button>
          
          {/* Toggle Options */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={togglePremium}
              className={cn(
                "p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all",
                isPremium 
                  ? "bg-amber-500/20 border-amber-500/50 text-amber-400" 
                  : "bg-white/5 border-white/10 text-white/60"
              )}
            >
              <Crown className="w-6 h-6" />
              <span className="text-sm font-medium">Premium</span>
              <span className="text-xs opacity-60">{isPremium ? "Ativo" : "Inativo"}</span>
            </button>
            
            <button
              onClick={toggleCosmic}
              className={cn(
                "p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all",
                hasCosmic 
                  ? "bg-purple-500/20 border-purple-500/50 text-purple-400" 
                  : "bg-white/5 border-white/10 text-white/60"
              )}
            >
              <Moon className="w-6 h-6" />
              <span className="text-sm font-medium">Cosmic</span>
              <span className="text-xs opacity-60">{hasCosmic ? "Ativo" : "Inativo"}</span>
            </button>
          </div>
          
          {/* Skip Onboarding */}
          <button
            onClick={skipOnboarding}
            className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white/80 flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
          >
            <CheckCircle className="w-5 h-5" />
            Pular Onboarding
          </button>
          
          {/* Advanced Options */}
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="w-full py-2 text-white/40 text-sm flex items-center justify-center gap-1"
          >
            {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            Opções Avançadas
          </button>
          
          {showAdvanced && (
            <div className="space-y-2 pt-2 border-t border-white/10">
              <button
                onClick={resetRitualMode}
                className="w-full py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center gap-2 hover:bg-indigo-500/20 transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                Resetar Ritual Mode
              </button>
              
              <button
                onClick={resetAllData}
                className="w-full py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center justify-center gap-2 hover:bg-red-500/20 transition-all"
              >
                <Trash2 className="w-5 h-5" />
                Apagar TODOS os dados
              </button>
              
              {/* Current State */}
              <div className="mt-4 p-3 rounded-xl bg-white/5 text-xs text-white/50 font-mono">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4" />
                  <span className="font-medium text-white/70">Estado Atual:</span>
                </div>
                <div className="space-y-1">
                  <p>Premium: {isPremium ? "✅" : "❌"}</p>
                  <p>Cosmic: {hasCosmic ? "✅" : "❌"}</p>
                  <p>Onboarding: {hasOnboarding ? "✅" : "❌"}</p>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-white/10 text-center">
          <p className="text-xs text-white/30">
            Ative com <code className="bg-white/10 px-1 rounded">?dev=1</code> na URL
          </p>
        </div>
      </div>
    </div>
  )
}

/**
 * Hook para controlar DevTools
 */
export function useDevTools() {
  const [isOpen, setIsOpen] = useState(false)
  const [tapCount, setTapCount] = useState(0)
  
  // Detectar ?dev=1 na URL
  useEffect(() => {
    if (typeof window === "undefined") return
    const params = new URLSearchParams(window.location.search)
    if (params.get("dev") === "1") {
      setIsOpen(true)
    }
  }, [])
  
  // Detectar toques no logo (5 toques = abre DevTools)
  const handleLogoTap = useCallback(() => {
    setTapCount(prev => {
      const newCount = prev + 1
      if (newCount >= 5) {
        setIsOpen(true)
        return 0
      }
      // Reset após 2 segundos
      setTimeout(() => setTapCount(0), 2000)
      return newCount
    })
  }, [])
  
  return {
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    handleLogoTap
  }
}

export default DevTools
