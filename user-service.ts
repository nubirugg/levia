import { createClient } from "@/lib/supabase/client"
import type { 
  UserProfile, 
  UserProfileUpdate, 
  UserProgress,
  PearlTransaction 
} from "@/lib/supabase/types"

// ============================================
// CLIENTE SUPABASE
// ============================================

function getSupabase() {
  return createClient()
}

// ============================================
// AUTENTICAÇÃO
// ============================================

// Login com email e senha
export async function signInWithEmail(email: string, password: string) {
  const supabase = getSupabase()
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  
  if (error) {
    console.error("Erro no login:", error)
    throw error
  }
  
  return data
}

// Cadastro com email e senha
export async function signUpWithEmail(email: string, password: string, name?: string) {
  const supabase = getSupabase()
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name: name || email.split('@')[0],
      },
    },
  })
  
  if (error) {
    console.error("Erro no cadastro:", error)
    throw error
  }
  
  return data
}

// Login com Google
export async function signInWithGoogle() {
  const supabase = getSupabase()
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/`,
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    },
  })
  
  if (error) {
    console.error("Erro no login com Google:", error)
    throw error
  }
  
  return data
}

// Login com Apple
export async function signInWithApple() {
  const supabase = getSupabase()
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'apple',
    options: {
      redirectTo: `${window.location.origin}/`,
    },
  })
  
  if (error) {
    console.error("Erro no login com Apple:", error)
    throw error
  }
  
  return data
}

// Magic link (login sem senha)
export async function signInWithMagicLink(email: string) {
  const supabase = getSupabase()
  
  const { data, error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${window.location.origin}/`,
    },
  })
  
  if (error) {
    console.error("Erro ao enviar magic link:", error)
    throw error
  }
  
  return data
}

// Logout
export async function signOut() {
  const supabase = getSupabase()
  
  const { error } = await supabase.auth.signOut()
  
  if (error) {
    console.error("Erro no logout:", error)
    throw error
  }
  
  // Limpar localStorage local
  if (typeof window !== 'undefined') {
    localStorage.removeItem('levia_total_pearls')
    localStorage.removeItem('levia_user_name')
    localStorage.removeItem('levia_is_premium')
    localStorage.removeItem('levia_user_role')
  }
}

// Obter sessão atual
export async function getSession() {
  const supabase = getSupabase()
  
  const { data: { session }, error } = await supabase.auth.getSession()
  
  if (error) {
    console.error("Erro ao obter sessão:", error)
    return null
  }
  
  return session
}

// Obter usuário atual
export async function getCurrentUser() {
  const supabase = getSupabase()
  
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error) {
    console.error("Erro ao obter usuário:", error)
    return null
  }
  
  return user
}

// Listener de mudanças de auth
export function onAuthStateChange(callback: (event: string, session: any) => void) {
  const supabase = getSupabase()
  
  return supabase.auth.onAuthStateChange(callback)
}

// ============================================
// PERFIL DO USUÁRIO
// ============================================

// Buscar perfil do usuário
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const supabase = getSupabase()
  
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single()
  
  if (error) {
    console.error("Erro ao buscar perfil:", error)
    return null
  }
  
  return data
}

// Buscar perfil do usuário atual
export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  const user = await getCurrentUser()
  
  if (!user) return null
  
  return getUserProfile(user.id)
}

// Atualizar perfil
export async function updateUserProfile(userId: string, updates: UserProfileUpdate): Promise<UserProfile | null> {
  const supabase = getSupabase()
  
  const { data, error } = await supabase
    .from('user_profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single()
  
  if (error) {
    console.error("Erro ao atualizar perfil:", error)
    return null
  }
  
  return data
}

// Verificar se usuário é admin
export async function isUserAdmin(userId: string): Promise<boolean> {
  const profile = await getUserProfile(userId)
  return profile?.role === 'admin'
}

// Verificar se usuário é premium
export async function isUserPremium(userId: string): Promise<boolean> {
  const profile = await getUserProfile(userId)
  
  if (!profile) return false
  if (!profile.is_premium) return false
  
  // Verificar se não expirou
  if (profile?.premium_until) {
    const expirationDate = new Date(profile?.premium_until)
    if (expirationDate < new Date()) {
      return false
    }
  }
  
  return true
}

// ============================================
// PÉROLAS
// ============================================

// Adicionar pérolas
export async function addPearls(
  userId: string, 
  amount: number, 
  type: PearlTransaction['type'], 
  description?: string
): Promise<number | null> {
  const supabase = getSupabase()
  
  // Usar a função do banco se existir
  const { data, error } = await supabase.rpc('add_pearls', {
    p_user_id: userId,
    p_amount: amount,
    p_type: type,
    p_description: description || null,
  })
  
  if (error) {
    // Fallback: atualizar manualmente
    console.warn("Função add_pearls não encontrada, usando fallback")
    
    const profile = await getUserProfile(userId)
    if (!profile) return null
    
    const newTotal = profile?.total_pearls ?? 0 + amount
    
    await updateUserProfile(userId, { total_pearls: newTotal })
    
    // Registrar transação
    await supabase.from('pearl_transactions').insert({
      user_id: userId,
      amount,
      type,
      description,
    })
    
    return newTotal
  }
  
  return data
}

// Gastar pérolas
export async function spendPearls(
  userId: string, 
  amount: number, 
  type: PearlTransaction['type'], 
  description?: string
): Promise<{ success: boolean; newTotal: number }> {
  const profile = await getUserProfile(userId)
  
  if (!profile) {
    return { success: false, newTotal: 0 }
  }
  
  if (profile?.total_pearls ?? 0 < amount) {
    return { success: false, newTotal: profile?.total_pearls ?? 0 }
  }
  
  const newTotal = await addPearls(userId, -amount, type, description)
  
  return { 
    success: true, 
    newTotal: newTotal ?? profile?.total_pearls ?? 0 - amount 
  }
}

// Obter histórico de pérolas
export async function getPearlHistory(userId: string, limit = 50): Promise<PearlTransaction[]> {
  const supabase = getSupabase()
  
  const { data, error } = await supabase
    .from('pearl_transactions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit)
  
  if (error) {
    console.error("Erro ao buscar histórico:", error)
    return []
  }
  
  return data || []
}

// ============================================
// PROGRESSO
// ============================================

// Buscar progresso do usuário
export async function getUserProgress(userId: string): Promise<UserProgress | null> {
  const supabase = getSupabase()
  
  const { data, error } = await supabase
    .from('user_progress')
    .select('*')
    .eq('user_id', userId)
    .single()
  
  if (error) {
    // Se não existe, criar
    if (error.code === 'PGRST116') {
      const { data: newProgress } = await supabase
        .from('user_progress')
        .insert({ user_id: userId })
        .select()
        .single()
      
      return newProgress
    }
    
    console.error("Erro ao buscar progresso:", error)
    return null
  }
  
  return data
}

// Atualizar streak
export async function updateStreak(userId: string): Promise<{ current: number; max: number }> {
  const supabase = getSupabase()
  const today = new Date().toISOString().split('T')[0]
  
  const progress = await getUserProgress(userId)
  
  if (!progress) {
    return { current: 0, max: 0 }
  }
  
  let newStreak = progress.current_streak ?? 0
  let maxStreak = progress.max_streak ?? 0
  
  // Se última atividade foi ontem, incrementar streak
  if (progress.last_activity_date) {
    const lastDate = new Date(progress.last_activity_date)
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    
    if (lastDate.toISOString().split('T')[0] === yesterday.toISOString().split('T')[0]) {
      newStreak += 1
    } else if (lastDate.toISOString().split('T')[0] !== today) {
      // Se não foi ontem nem hoje, resetar
      newStreak = 1
    }
  } else {
    newStreak = 1
  }
  
  maxStreak = Math.max(maxStreak, newStreak)
  
  // Atualizar no banco
  await supabase
    .from('user_progress')
    .update({
      current_streak: newStreak,
      max_streak: maxStreak,
      last_activity_date: today,
    })
    .eq('user_id', userId)
  
  // Também atualizar no perfil
  await updateUserProfile(userId, {
    current_streak: newStreak,
    max_streak: maxStreak,
  })
  
  return { current: newStreak, max: maxStreak }
}

// Registrar spin
export async function recordSpin(userId: string): Promise<boolean> {
  const supabase = getSupabase()
  const today = new Date().toISOString().split('T')[0]
  
  const { error } = await supabase
    .from('user_progress')
    .update({
      last_spin_date: today,
    })
    .eq('user_id', userId)
  
  if (error) {
    console.error("Erro ao registrar spin:", error)
    return false
  }
  
  return true
}

// Verificar se pode girar hoje
export async function canSpinToday(userId: string): Promise<boolean> {
  const progress = await getUserProgress(userId)
  
  if (!progress) return true
  if (!progress.last_spin_date) return true
  
  const today = new Date().toISOString().split('T')[0]
  return progress.last_spin_date !== today
}

// ============================================
// SINCRONIZAÇÃO LOCAL <-> SUPABASE
// ============================================

// Sincronizar dados locais com Supabase
export async function syncLocalToSupabase(userId: string): Promise<void> {
  if (typeof window === 'undefined') return
  
  const localPearls = parseInt(localStorage.getItem('levia_total_pearls') || '0')
  const localName = localStorage.getItem('levia_user_name')
  const localTheme = localStorage.getItem('levia_active_theme')
  
  const profile = await getUserProfile(userId)
  
  if (!profile) return
  
  const profilePearls = profile.total_pearls ?? 0
  
  // Se local tem mais pérolas, sincronizar para cima
  // (assumindo que local pode ter ganhos não sincronizados)
  if (localPearls > profilePearls) {
    const diff = localPearls - profilePearls
    await addPearls(userId, diff, 'reward', 'Sincronização de dados locais')
  }
  
  // Atualizar nome se diferente
  if (localName && localName !== profile.name) {
    await updateUserProfile(userId, { name: localName })
  }
  
  // Atualizar tema se diferente
  if (localTheme && localTheme !== profile.theme_id) {
    await updateUserProfile(userId, { theme_id: localTheme })
  }
}

// Sincronizar Supabase para local
export async function syncSupabaseToLocal(profile: UserProfile): Promise<void> {
  if (typeof window === 'undefined') return
  
  localStorage.setItem('levia_total_pearls', String(profile?.total_pearls ?? 0))
  localStorage.setItem('levia_is_premium', profile.is_premium.toString())
  localStorage.setItem('levia_user_role', profile.role)
  
  if (profile.name) {
    localStorage.setItem('levia_user_name', profile.name)
  }
  
  if (profile?.theme_id) {
    localStorage.setItem('levia_active_theme', profile?.theme_id)
  }
}

// ============================================
// EBOOKS DO USUÁRIO
// ============================================

// Verificar se usuário tem acesso ao ebook
export async function hasEbookAccess(userId: string, ebookId: string): Promise<boolean> {
  const supabase = getSupabase()
  
  // Verificar se é premium (tem acesso a tudo)
  const isPremium = await isUserPremium(userId)
  if (isPremium) return true
  
  // Verificar se desbloqueou especificamente
  const { data, error } = await supabase
    .from('user_ebook_access')
    .select('id')
    .eq('user_id', userId)
    .eq('ebook_id', ebookId)
    .single()
  
  if (error) return false
  
  return !!data
}

// Desbloquear ebook
export async function unlockEbook(
  userId: string, 
  ebookId: string, 
  method: 'pearls' | 'purchase' | 'gift' = 'pearls'
): Promise<boolean> {
  const supabase = getSupabase()
  
  // Verificar se já está desbloqueado
  const hasAccess = await hasEbookAccess(userId, ebookId)
  if (hasAccess) return true
  
  const { error } = await supabase
    .from('user_ebook_access')
    .insert({
      user_id: userId,
      ebook_id: ebookId,
      unlock_method: method,
    })
  
  if (error) {
    console.error("Erro ao desbloquear ebook:", error)
    return false
  }
  
  return true
}

// Listar ebooks desbloqueados
export async function getUnlockedEbooks(userId: string): Promise<string[]> {
  const supabase = getSupabase()
  
  const { data, error } = await supabase
    .from('user_ebook_access')
    .select('ebook_id')
    .eq('user_id', userId)
  
  if (error) {
    console.error("Erro ao buscar ebooks desbloqueados:", error)
    return []
  }
  
  return data?.map(d => d.ebook_id) || []
}
