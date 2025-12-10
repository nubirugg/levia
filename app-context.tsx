"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 🏛️ APP CONTEXT - Estado Global Robusto
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Context API para gerenciamento centralizado de:
 * - Navegação
 * - Estado do Chat
 * - Modais e Overlays
 * - Evita props drilling e erros de handlers undefined
 */

import { createContext, useContext, useState, useCallback, ReactNode } from "react"

// ═══════════════════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════════════════

export type PageType = 
  | "home" 
  | "routines" 
  | "progress" 
  | "settings" 
  | "levia" 
  | "explore" 
  | "biblioteca"
  | "marketplace" 
  | "cosmic"

interface ChatContext {
  mood?: string
  note?: string
}

interface AppState {
  // Navegação
  currentPage: PageType
  previousPage: PageType | null
  
  // Chat
  chatContext: ChatContext | null
  
  // Modais
  showSOS: boolean
  showLeviaIntro: boolean
  showDailySpin: boolean
  showPaywall: boolean
  showOnboarding: boolean
  showRitualMode: boolean
  showDevTools: boolean
  showReengagement: boolean
  showGuidedOnboarding: boolean
  showEngagementOnboarding: boolean
  showSOSTutorial: boolean
}

interface AppActions {
  // Navegação
  navigate: (page: PageType) => void
  goBack: () => void
  
  // Chat
  openChat: (context?: ChatContext) => void
  setChatContext: (context: ChatContext | null) => void
  
  // Modais
  openSOS: () => void
  closeSOS: () => void
  openLeviaIntro: () => void
  closeLeviaIntro: () => void
  openDailySpin: () => void
  closeDailySpin: () => void
  openPaywall: () => void
  closePaywall: () => void
  setShowOnboarding: (show: boolean) => void
  setShowRitualMode: (show: boolean) => void
  setShowDevTools: (show: boolean) => void
  setShowReengagement: (show: boolean) => void
  setShowGuidedOnboarding: (show: boolean) => void
  setShowEngagementOnboarding: (show: boolean) => void
  setShowSOSTutorial: (show: boolean) => void
}

type AppContextType = AppState & AppActions

// ═══════════════════════════════════════════════════════════════════════════════
// CONTEXT
// ═══════════════════════════════════════════════════════════════════════════════

const AppContext = createContext<AppContextType | null>(null)

// ═══════════════════════════════════════════════════════════════════════════════
// PROVIDER
// ═══════════════════════════════════════════════════════════════════════════════

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  // Estado de navegação
  const [currentPage, setCurrentPage] = useState<PageType>("home")
  const [previousPage, setPreviousPage] = useState<PageType | null>(null)
  
  // Estado do chat
  const [chatContext, setChatContextState] = useState<ChatContext | null>(null)
  
  // Estados dos modais
  const [showSOS, setShowSOS] = useState(false)
  const [showLeviaIntro, setShowLeviaIntro] = useState(false)
  const [showDailySpin, setShowDailySpin] = useState(false)
  const [showPaywall, setShowPaywall] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [showRitualMode, setShowRitualMode] = useState(false)
  const [showDevTools, setShowDevTools] = useState(false)
  const [showReengagement, setShowReengagement] = useState(false)
  const [showGuidedOnboarding, setShowGuidedOnboarding] = useState(false)
  const [showEngagementOnboarding, setShowEngagementOnboarding] = useState(false)
  const [showSOSTutorial, setShowSOSTutorial] = useState(false)

  // ═══════════════════════════════════════════════════════════════════════════
  // ACTIONS
  // ═══════════════════════════════════════════════════════════════════════════

  const navigate = useCallback((page: PageType) => {
    // Se for para Lev.IA, verificar intro
    if (page === "levia") {
      const hasSeenIntro = typeof window !== 'undefined' 
        ? localStorage.getItem("levia_intro_seen") === "true" 
        : true
      
      if (!hasSeenIntro) {
        setShowLeviaIntro(true)
        return
      }
      setChatContextState(null)
    }
    
    setPreviousPage(currentPage)
    setCurrentPage(page)
  }, [currentPage])

  const goBack = useCallback(() => {
    if (previousPage) {
      setCurrentPage(previousPage)
      setPreviousPage(null)
    } else {
      setCurrentPage("home")
    }
  }, [previousPage])

  const openChat = useCallback((context?: ChatContext) => {
    if (context) {
      setChatContextState(context)
    }
    
    const hasSeenIntro = typeof window !== 'undefined' 
      ? localStorage.getItem("levia_intro_seen") === "true" 
      : true
    
    if (!hasSeenIntro) {
      setShowLeviaIntro(true)
      return
    }
    
    setPreviousPage(currentPage)
    setCurrentPage("levia")
  }, [currentPage])

  const setChatContext = useCallback((context: ChatContext | null) => {
    setChatContextState(context)
  }, [])

  // Modal actions
  const openSOS = useCallback(() => setShowSOS(true), [])
  const closeSOS = useCallback(() => setShowSOS(false), [])
  const openLeviaIntro = useCallback(() => setShowLeviaIntro(true), [])
  const closeLeviaIntro = useCallback(() => setShowLeviaIntro(false), [])
  const openDailySpin = useCallback(() => setShowDailySpin(true), [])
  const closeDailySpin = useCallback(() => setShowDailySpin(false), [])
  const openPaywall = useCallback(() => setShowPaywall(true), [])
  const closePaywall = useCallback(() => setShowPaywall(false), [])

  // ═══════════════════════════════════════════════════════════════════════════
  // CONTEXT VALUE
  // ═══════════════════════════════════════════════════════════════════════════

  const value: AppContextType = {
    // Estado
    currentPage,
    previousPage,
    chatContext,
    showSOS,
    showLeviaIntro,
    showDailySpin,
    showPaywall,
    showOnboarding,
    showRitualMode,
    showDevTools,
    showReengagement,
    showGuidedOnboarding,
    showEngagementOnboarding,
    showSOSTutorial,
    
    // Ações
    navigate,
    goBack,
    openChat,
    setChatContext,
    openSOS,
    closeSOS,
    openLeviaIntro,
    closeLeviaIntro,
    openDailySpin,
    closeDailySpin,
    openPaywall,
    closePaywall,
    setShowOnboarding,
    setShowRitualMode,
    setShowDevTools,
    setShowReengagement,
    setShowGuidedOnboarding,
    setShowEngagementOnboarding,
    setShowSOSTutorial,
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// HOOK
// ═══════════════════════════════════════════════════════════════════════════════

export function useApp() {
  const context = useContext(AppContext)
  
  if (!context) {
    throw new Error("useApp deve ser usado dentro de um AppProvider")
  }
  
  return context
}

// Hook específico para navegação
export function useNavigation() {
  const { currentPage, navigate, goBack } = useApp()
  return { currentPage, navigate, goBack }
}

// Hook específico para chat
export function useChat() {
  const { chatContext, openChat, setChatContext } = useApp()
  return { chatContext, openChat, setChatContext }
}

export default AppContext
