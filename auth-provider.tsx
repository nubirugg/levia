"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"
import { createClient } from "@/lib/supabase/client"
import { User, Session } from "@supabase/supabase-js"
import { UserProfile, DbUser, dbUserToProfile } from "@/lib/supabase/types"

// ═══════════════════════════════════════════════════════════════════════════
// 🔐 MODO ADMIN PARA TESTES
// Ativa automaticamente quando não há sessão do Supabase
// Permite testar todas as funcionalidades premium e admin
// ═══════════════════════════════════════════════════════════════════════════
const DEV_ADMIN_MODE = true // Mude para false em produção

const MOCK_ADMIN_USER: User = {
  id: "admin-test-001",
  email: "levia@admin.com",
  app_metadata: {},
  user_metadata: { name: "Admin Lévia", full_name: "Admin Lévia" },
  aud: "authenticated",
  created_at: new Date().toISOString(),
} as User

const MOCK_ADMIN_PROFILE: UserProfile = {
  id: "admin-test-001",
  email: "levia@admin.com",
  name: "Admin Lévia",
  role: "admin",
  is_premium: true,
  subscription_status: "premium",
  streak: 30,
  onboarding_completed: true,
  photo_url: null,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}

interface AuthContextType {
  user: User | null
  profile: UserProfile | null
  session: Session | null
  loading: boolean
  isPremium: boolean
  isAdmin: boolean
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  session: null,
  loading: true,
  isPremium: false,
  isAdmin: false,
  signOut: async () => {},
  refreshProfile: async () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  const supabase = createClient()

  // ============================================
  // Carregar perfil da tabela USERS
  // ============================================
  const loadProfile = async (authUser: User): Promise<UserProfile | null> => {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", authUser.id)
        .single()

      if (error) {
        if (error.code === "PGRST116") return null // Não encontrado
        console.error("Erro ao carregar perfil:", error)
        return null
      }

      // Converter DbUser para UserProfile
      return dbUserToProfile(
        data as DbUser,
        authUser.email || "",
        authUser.user_metadata?.avatar_url
      )
    } catch (err) {
      console.error("Erro ao carregar perfil:", err)
      return null
    }
  }

  // ============================================
  // Criar perfil na tabela USERS
  // ============================================
  const createProfile = async (authUser: User): Promise<UserProfile | null> => {
    try {
      const newUser = {
        id: authUser.id,
        name: authUser.user_metadata?.full_name || authUser.user_metadata?.name || null,
        streak: 0,
        subscription_status: "free" as const,
        role: "user" as const,
      }

      const { data, error } = await supabase
        .from("users")
        .upsert(newUser)
        .select()
        .single()

      if (error) {
        console.error("Erro ao criar perfil:", error)
        return null
      }

      return dbUserToProfile(
        data as DbUser,
        authUser.email || "",
        authUser.user_metadata?.avatar_url
      )
    } catch (err) {
      console.error("Erro ao criar perfil:", err)
      return null
    }
  }

  // ============================================
  // Inicialização do Auth
  // ============================================
  useEffect(() => {
    const initAuth = async () => {
      try {
        const { data: { session: currentSession }, error } = await supabase.auth.getSession()

        if (error) {
          console.error("Erro ao obter sessão:", error)
          if (DEV_ADMIN_MODE) {
            setUser(MOCK_ADMIN_USER)
            setProfile(MOCK_ADMIN_PROFILE)
            setSession(null)
            syncLocalStorage(MOCK_ADMIN_PROFILE)
          }
          setLoading(false)
          return
        }

        if (currentSession?.user) {
          setUser(currentSession.user)
          setSession(currentSession)

          let userProfile = await loadProfile(currentSession.user)
          if (!userProfile) {
            userProfile = await createProfile(currentSession.user)
          }
          setProfile(userProfile)
          if (userProfile) syncLocalStorage(userProfile)
        } else if (DEV_ADMIN_MODE) {
          setUser(MOCK_ADMIN_USER)
          setProfile(MOCK_ADMIN_PROFILE)
          setSession(null)
          syncLocalStorage(MOCK_ADMIN_PROFILE)
        }
        setLoading(false)
      } catch (err) {
        console.error("Erro na inicialização:", err)
        if (DEV_ADMIN_MODE) {
          setUser(MOCK_ADMIN_USER)
          setProfile(MOCK_ADMIN_PROFILE)
          syncLocalStorage(MOCK_ADMIN_PROFILE)
        }
        setLoading(false)
      }
    }

    initAuth()

    // Listener para mudanças de auth
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, newSession) => {

        if (event === "SIGNED_IN" && newSession?.user) {
          setUser(newSession.user)
          setSession(newSession)
          let userProfile = await loadProfile(newSession.user)
          if (!userProfile) {
            userProfile = await createProfile(newSession.user)
          }
          setProfile(userProfile)
          if (userProfile) syncLocalStorage(userProfile)
          setLoading(false)
        } else if (event === "SIGNED_OUT") {
          if (DEV_ADMIN_MODE) {
            setUser(MOCK_ADMIN_USER)
            setProfile(MOCK_ADMIN_PROFILE)
            syncLocalStorage(MOCK_ADMIN_PROFILE)
          } else {
            setUser(null)
            setProfile(null)
            clearLocalStorage()
          }
          setSession(null)
          setLoading(false)
        } else if (event === "TOKEN_REFRESHED" && newSession) {
          setSession(newSession)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  // ============================================
  // Sync com localStorage (para componentes que ainda usam)
  // ============================================
  const syncLocalStorage = (userProfile: UserProfile) => {
    if (typeof window === "undefined") return
    localStorage.setItem("levia_is_premium", userProfile.is_premium.toString())
    localStorage.setItem("levia_user_role", userProfile.role)
  }

  const clearLocalStorage = () => {
    if (typeof window === "undefined") return
    localStorage.removeItem("levia_is_premium")
    localStorage.removeItem("levia_user_role")
  }

  // ============================================
  // Sign Out
  // ============================================
  const signOut = async () => {
    await supabase.auth.signOut()
    if (typeof window !== "undefined") {
      // Limpar dados do usuário mas manter preferências visuais
      const themeId = localStorage.getItem("levia_active_theme")
      const darkMode = localStorage.getItem("levia_theme")

      const keysToRemove = [
        "levia_user",
        "levia_is_premium",
        "levia_user_role",
        "levia_total_pearls",
        "levia_habits",
        "levia_checkins",
        "levia_unlocked_ebooks",
        "levia_guided_onboarding_complete",
        "levia_welcome_pearls_received",
      ]
      keysToRemove.forEach(key => localStorage.removeItem(key))

      // Restaurar preferências visuais
      if (themeId) localStorage.setItem("levia_active_theme", themeId)
      if (darkMode) localStorage.setItem("levia_theme", darkMode)
    }
  }

  // ============================================
  // Refresh Profile
  // ============================================
  const refreshProfile = async () => {
    if (!user) return
    if (user.id === MOCK_ADMIN_USER.id) return
    const updatedProfile = await loadProfile(user)
    if (updatedProfile) {
      setProfile(updatedProfile)
      syncLocalStorage(updatedProfile)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        session,
        loading,
        isPremium: profile?.is_premium ?? false,
        isAdmin: profile?.role === "admin",
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  return useContext(AuthContext)
}
