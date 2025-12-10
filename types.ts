// Types para o banco de dados Supabase - Lévia App
// Alinhado com estrutura REAL do banco (baseado nos prints)

export interface Database {
  public: {
    Tables: {
      // Tabela USERS - dados principais do usuário
      users: {
        Row: {
          id: string // uuid, linked to auth.users.id
          name: string | null
          streak: number
          subscription_status: "free" | "premium" | "trial"
          created_at: string
          role: "user" | "admin"
        }
        Insert: {
          id: string
          name?: string | null
          streak?: number
          subscription_status?: "free" | "premium" | "trial"
          role?: "user" | "admin"
        }
        Update: {
          name?: string | null
          streak?: number
          subscription_status?: "free" | "premium" | "trial"
          role?: "user" | "admin"
        }
      }

      // Tabela PROFILES - perfil adicional (pode ser redundante com users)
      profiles: {
        Row: {
          id: string // uuid, linked to auth.users.id
          name: string | null
          role: "user" | "admin"
          created_at: string
        }
        Insert: {
          id: string
          name?: string | null
          role?: "user" | "admin"
        }
        Update: {
          name?: string | null
          role?: "user" | "admin"
        }
      }

      // Tabela EBOOKS
      ebooks: {
        Row: {
          id: string
          title: string
          description: string | null
          file_url: string
          access_type: "free" | "premium" | "streak"
          streak_required: number | null
          created_at: string
        }
        Insert: {
          title: string
          description?: string | null
          file_url: string
          access_type?: "free" | "premium" | "streak"
          streak_required?: number | null
        }
        Update: Partial<Database["public"]["Tables"]["ebooks"]["Insert"]>
      }

      // Tabela FREQUENCIES
      frequencies: {
        Row: {
          id: string
          title: string
          hertz: number
          file_url: string
          is_premium: boolean
          created_at: string
        }
        Insert: {
          title: string
          hertz: number
          file_url: string
          is_premium?: boolean
        }
        Update: Partial<Database["public"]["Tables"]["frequencies"]["Insert"]>
      }

      // Tabela USER_EBOOK_ACCESS - controle de acesso a ebooks
      user_ebook_access: {
        Row: {
          id: string
          user_id: string
          ebook_id: string
          created_at: string
        }
        Insert: {
          user_id: string
          ebook_id: string
        }
        Update: never
      }
    }
  }
}

// ============================================
// Helper Types - Exportados para uso no app
// ============================================

export type DbUser = Database["public"]["Tables"]["users"]["Row"]
export type DbProfile = Database["public"]["Tables"]["profiles"]["Row"]
export type DbEbook = Database["public"]["Tables"]["ebooks"]["Row"]
export type DbFrequency = Database["public"]["Tables"]["frequencies"]["Row"]
export type DbUserEbookAccess = Database["public"]["Tables"]["user_ebook_access"]["Row"]

// ============================================
// Types para o App (compatibilidade)
// ============================================

// UserProfile unificado (combina users + profiles + auth)
export interface UserProfile {
  id: string
  email: string
  name: string | null
  role: "user" | "admin"
  is_premium: boolean
  subscription_status: "free" | "premium" | "trial"
  streak: number
  photo_url: string | null
  onboarding_completed: boolean
  created_at: string
  updated_at: string
  // Propriedades opcionais adicionais
  premium_until?: string | null
  total_pearls?: number
  theme_id?: string | null
  avatar?: string | null
}

// Tipos para operações de usuário
export interface UserProfileUpdate {
  name?: string | null
  photo_url?: string | null
  onboarding_completed?: boolean
  premium_until?: string | null
  total_pearls?: number
  theme_id?: string | null
  current_streak?: number
  max_streak?: number
}

export interface UserProgress {
  habits_completed: number
  total_habits: number
  streak: number
  pearls: number
  current_streak?: number
  max_streak?: number
  last_activity_date?: string
  last_spin_date?: string
}

export interface PearlTransaction {
  id: string
  user_id: string
  amount: number
  type: 'earned' | 'spent' | 'reward'
  reason: string
  created_at: string
}

// Ebook para o app
export interface Ebook {
  id: string
  title: string
  author: string
  description: string | null
  cover_url: string
  is_premium: boolean
  total_pages: number
  folder_path: string
  created_at: string
  order_index: number
}

// Ebook com páginas carregadas
export interface EbookWithPages extends Ebook {
  pages: string[]
}

// Frequency para o app
export interface Frequency {
  id: string
  name: string
  description: string | null
  frequency_hz: string
  duration_seconds: number
  audio_url: string
  cover_url: string | null
  color: string
  benefits: string[]
  is_premium: boolean
  created_at: string
  order_index: number
}

// Frequency para o player
export interface FrequencyForPlayer {
  id: string
  name: string
  description: string | null
  frequency: string
  duration: number
  audioUrl: string
  coverImage?: string
  color: string
  benefits: string[]
  isPremium: boolean
}

// ============================================
// Conversores DB -> App
// ============================================

export function dbEbookToApp(dbEbook: DbEbook): Ebook {
  return {
    id: dbEbook.id,
    title: dbEbook.title,
    author: "Lévia",
    description: dbEbook.description,
    cover_url: dbEbook.file_url.replace(/\.pdf$/, "-cover.jpg"),
    is_premium: dbEbook.access_type === "premium",
    total_pages: 20, // default
    folder_path: dbEbook.file_url,
    created_at: dbEbook.created_at,
    order_index: 0,
  }
}

export function dbFrequencyToApp(dbFreq: DbFrequency): Frequency {
  return {
    id: dbFreq.id,
    name: dbFreq.title,
    description: `Frequência de ${dbFreq.hertz}Hz`,
    frequency_hz: `${dbFreq.hertz}Hz`,
    duration_seconds: 600, // 10 min default
    audio_url: dbFreq.file_url,
    cover_url: null,
    color: "from-purple-500 to-violet-500",
    benefits: ["Relaxamento", "Bem-estar"],
    is_premium: dbFreq.is_premium,
    created_at: dbFreq.created_at,
    order_index: 0,
  }
}

export function dbUserToProfile(
  dbUser: DbUser,
  authEmail: string,
  authPhotoUrl?: string | null
): UserProfile {
  return {
    id: dbUser.id,
    email: authEmail,
    name: dbUser.name,
    role: dbUser.role,
    is_premium: dbUser.subscription_status === "premium",
    subscription_status: dbUser.subscription_status,
    streak: dbUser.streak,
    photo_url: authPhotoUrl || null,
    onboarding_completed: true, // determinar por outro campo se necessário
    created_at: dbUser.created_at,
    updated_at: dbUser.created_at,
  }
}
