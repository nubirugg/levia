"use client"

import { useState, useEffect } from "react"
import { RefreshCw } from "lucide-react"

/**
 * 🔄 LÉVIA UPDATE SYSTEM - SIMPLIFICADO
 * Versão minimalista para evitar loops
 */

export const APP_VERSION = "37.6.0"

export function UpdatePrompt() {
  // Componente vazio - apenas registra SW silenciosamente
  useEffect(() => {
    if (typeof window === "undefined") return
    
    // Registrar Service Worker uma vez
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { 
        updateViaCache: "none"
      }).catch(err => {
        console.log("[Lévia] SW error:", err)
      })
    }
  }, [])
  
  return null
}

// Hook para obter versão atual
export function useAppVersion() {
  return APP_VERSION
}

// Componente para exibir versão
export function VersionDisplay({ className }: { className?: string }) {
  return (
    <span className={className}>v{APP_VERSION}</span>
  )
}

// Componente de botão para forçar atualização
export function ForceUpdateButton() {
  const [loading, setLoading] = useState(false)
  
  const handleForceUpdate = async () => {
    setLoading(true)
    
    try {
      // 1. Desregistrar todos os SWs
      if ("serviceWorker" in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations()
        for (const registration of registrations) {
          await registration.unregister()
        }
      }
      
      // 2. Limpar caches
      if ("caches" in window) {
        const names = await caches.keys()
        for (const name of names) {
          await caches.delete(name)
        }
      }
      
      // 3. Hard reload
      window.location.href = window.location.origin + "?v=" + Date.now()
    } catch (e) {
      window.location.reload()
    }
  }
  
  return (
    <button
      onClick={handleForceUpdate}
      disabled={loading}
      className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-white text-sm flex items-center justify-center gap-2 hover:bg-white/10 transition-colors disabled:opacity-50"
    >
      <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
      {loading ? "Atualizando..." : "Verificar atualizações"}
    </button>
  )
}

export default UpdatePrompt
