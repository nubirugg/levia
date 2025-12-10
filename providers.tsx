"use client"

import { ReactNode, useEffect, createContext, useContext, useState } from "react"
import { initializeTheme, getActiveTheme, applyTheme } from "@/lib/themes"
import { ThemeProvider } from "@/hooks/use-theme"
import { UpdatePrompt } from "@/components/update-prompt"

// Toast simples integrado
interface Toast {
  id: string
  message: string
  type?: 'success' | 'error' | 'info'
}

const ToastContext = createContext<{
  showToast: (message: string, type?: Toast['type']) => void
}>({ showToast: () => {} })

export const useToast = () => useContext(ToastContext)

function ToastContainer({ toasts }: { toasts: Toast[] }) {
  if (toasts.length === 0) return null
  
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] space-y-2">
      {toasts.map(toast => (
        <div 
          key={toast.id}
          className={`px-4 py-2 rounded-xl text-white text-sm font-medium shadow-lg animate-in fade-in slide-in-from-top-2 ${
            toast.type === 'error' ? 'bg-red-500' :
            toast.type === 'success' ? 'bg-emerald-500' :
            'bg-purple-500'
          }`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  )
}

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  const [toasts, setToasts] = useState<Toast[]>([])
  
  const showToast = (message: string, type: Toast['type'] = 'info') => {
    const id = Date.now().toString()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }
  
  // Inicializar tema ao carregar
  useEffect(() => {
    initializeTheme()
    
    setTimeout(() => {
      const currentTheme = getActiveTheme()
      applyTheme(currentTheme)
    }, 100)
    
    const handleThemeChange = () => {
      const newTheme = getActiveTheme()
      applyTheme(newTheme)
    }
    
    window.addEventListener('themeChanged', handleThemeChange)
    window.addEventListener('focus', handleThemeChange)
    
    return () => {
      window.removeEventListener('themeChanged', handleThemeChange)
      window.removeEventListener('focus', handleThemeChange)
    }
  }, [])
  
  return (
    <ThemeProvider>
      <ToastContext.Provider value={{ showToast }}>
        {children}
        <ToastContainer toasts={toasts} />
        <UpdatePrompt />
      </ToastContext.Provider>
    </ThemeProvider>
  )
}
