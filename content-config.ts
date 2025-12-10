/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 📚 CONFIGURAÇÃO DE CONTEÚDO - LÉVIA
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Este arquivo centraliza todas as configurações de conteúdo da biblioteca.
 * Edite aqui para adicionar novos ebooks, frequências, ou alterar acessos.
 * 
 * ESTRUTURA DOS BUCKETS NO SUPABASE:
 * 
 * Bucket "ebooks" (conteúdo gratuito):
 *   frequencia/
 *     - ansiedade.mp3 ✅ Grátis
 *     - foco.mp3 ✅ Grátis
 *   respiro/
 *     - 1.png a 10.png (E-book "Respire Fundo") ✅ Grátis
 *     - download.pdf
 *   rotina/
 *     - 1.png a 9.png (E-book "Rotina Matinal") ✅ Grátis
 *     - download.pdf
 * 
 * Bucket "premium-content" (conteúdo pago/streak):
 *   frequencia/
 *     - 528hz.mp3 🔒 Premium
 *     - 963hz.mp3 🔒 Premium
 *     - sono-profundo.mp3 🔒 Premium
 *   pago/
 *     - 1.png a 29.png (E-book "Códigos da Prosperidade") 🔒 Premium
 *   pago-1/
 *     - 1.png a 29.png (E-book "Sono da Beleza") 🔒 Premium
 *   streak/
 *     - 1.png a 9.png (E-book "O Protocolo Glow Up 21 Dias") 🔥 Streak 7
 *   streak-1/
 *     - 1.png a 9.png (E-book "Disciplina Feminina") 🔒 Premium
 */

// ═══════════════════════════════════════════════════════════════════════════════
// CONFIGURAÇÃO DO SUPABASE
// ═══════════════════════════════════════════════════════════════════════════════

export const SUPABASE_CONFIG = {
  url: "https://ownfdojwikvjeyvoircn.supabase.co",
  buckets: {
    free: "ebooks",
    premium: "premium-content"
  }
}

export const getStorageUrl = (bucket: string, path: string) => 
  `${SUPABASE_CONFIG.url}/storage/v1/object/public/${bucket}/${path}`

// ═══════════════════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════════════════

export type AccessType = "free" | "premium" | "streak"

export interface FrequencyConfig {
  id: string
  title: string
  description: string
  hz: string
  duration: number // minutos
  tags: string[]
  bucket: "ebooks" | "premium-content"
  audioPath: string
  accessType: AccessType
  streakRequired?: number
  gradient: string
  icon: string
}

export interface EbookConfig {
  id: string
  title: string
  subtitle: string
  description: string
  bucket: "ebooks" | "premium-content"
  folderPath: string
  pages: number
  accessType: AccessType
  streakRequired?: number
  badge?: string
}

// ═══════════════════════════════════════════════════════════════════════════════
// FREQUÊNCIAS
// ═══════════════════════════════════════════════════════════════════════════════

export const FREQUENCIES: FrequencyConfig[] = [
  // GRÁTIS
  {
    id: "ansiedade",
    title: "528 Hz - Amor",
    description: "Frequência da transformação e reparação do DNA. Traz paz interior e amor próprio.",
    hz: "528",
    duration: 25,
    tags: ["Cura", "Amor próprio"],
    bucket: "ebooks",
    audioPath: "frequencia/ansiedade.mp3",
    accessType: "free",
    gradient: "from-pink-500 to-rose-600",
    icon: "💜"
  },
  {
    id: "foco",
    title: "963 Hz - Despertar",
    description: "Ativação da glândula pineal e conexão espiritual profunda.",
    hz: "963",
    duration: 30,
    tags: ["Espiritualidade", "Intuição"],
    bucket: "ebooks",
    audioPath: "frequencia/foco.mp3",
    accessType: "free",
    gradient: "from-violet-500 to-purple-600",
    icon: "🌟"
  },

  // PREMIUM
  {
    id: "sono-profundo",
    title: "432 Hz - Sono Profundo",
    description: "Frequência para induzir sono reparador e relaxamento profundo.",
    hz: "432",
    duration: 60,
    tags: ["Sono", "Relaxamento"],
    bucket: "premium-content",
    audioPath: "frequencia/sono-profundo.mp3",
    accessType: "premium",
    gradient: "from-indigo-500 to-blue-600",
    icon: "🌙"
  },

  // STREAK
  {
    id: "abundancia-streak",
    title: "777 Hz - Abundância",
    description: "Desbloqueie com 7 dias de streak. Frequência da manifestação e prosperidade.",
    hz: "777",
    duration: 20,
    tags: ["Manifestação", "Abundância"],
    bucket: "premium-content",
    audioPath: "frequencia/528hz.mp3",
    accessType: "streak",
    streakRequired: 7,
    gradient: "from-amber-500 to-orange-600",
    icon: "💫"
  }
]

// ═══════════════════════════════════════════════════════════════════════════════
// E-BOOKS
// ═══════════════════════════════════════════════════════════════════════════════

export const EBOOKS: EbookConfig[] = [
  // GRÁTIS
  {
    id: "rotina-matinal",
    title: "Rotina da Deusa Matinal",
    subtitle: "Transforme suas manhãs",
    description: "Um guia leve, prático e energizante para começar o dia com bem-estar.",
    bucket: "ebooks",
    folderPath: "rotina",
    pages: 9,
    accessType: "free",
    badge: "Grátis"
  },
  {
    id: "respire-fundo",
    title: "Respire Fundo",
    subtitle: "Seu Guia de Emergência",
    description: "Técnicas práticas de respiração para momentos de ansiedade.",
    bucket: "ebooks",
    folderPath: "respiro",
    pages: 10,
    accessType: "free",
    badge: "Grátis"
  },

  // PREMIUM
  {
    id: "codigos-prosperidade",
    title: "Códigos da Prosperidade",
    subtitle: "Reprograme sua mentalidade",
    description: "Mantras e afirmações para atrair abundância para sua vida.",
    bucket: "premium-content",
    folderPath: "pago",
    pages: 29,
    accessType: "premium"
  },
  {
    id: "sono-beleza",
    title: "Sono da Beleza",
    subtitle: "O segredo das mulheres radiantes",
    description: "Rituais noturnos para um sono reparador e pele radiante.",
    bucket: "premium-content",
    folderPath: "pago-1",
    pages: 29,
    accessType: "premium"
  },
  {
    id: "disciplina-feminina",
    title: "Disciplina Feminina",
    subtitle: "Fluidez com Foco",
    description: "Como construir disciplina sem perder sua essência feminina.",
    bucket: "premium-content",
    folderPath: "streak-1",
    pages: 9,
    accessType: "premium"
  },

  // STREAK
  {
    id: "glow-up-21",
    title: "O Protocolo Glow Up",
    subtitle: "21 Dias para uma Nova Você",
    description: "O passo a passo para elevar sua autoestima e brilhar de dentro para fora.",
    bucket: "premium-content",
    folderPath: "streak",
    pages: 9,
    accessType: "streak",
    streakRequired: 7,
    badge: "🔥 7 dias"
  }
]

// ═══════════════════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════════════════

export function getFrequencyAudioUrl(freq: FrequencyConfig): string {
  return getStorageUrl(freq.bucket, freq.audioPath)
}

export function getEbookCoverUrl(ebook: EbookConfig): string {
  return getStorageUrl(ebook.bucket, `${ebook.folderPath}/1.png`)
}

export function getEbookPageUrl(ebook: EbookConfig, page: number): string {
  return getStorageUrl(ebook.bucket, `${ebook.folderPath}/${page}.png`)
}

export function getEbookAllPages(ebook: EbookConfig): string[] {
  return Array.from({ length: ebook.pages }, (_, i) => 
    getStorageUrl(ebook.bucket, `${ebook.folderPath}/${i + 1}.png`)
  )
}

export function getEbookDownloadUrl(ebook: EbookConfig): string | undefined {
  // Apenas e-books gratuitos têm PDF para download
  if (ebook.accessType === "free") {
    return getStorageUrl(ebook.bucket, `${ebook.folderPath}/download.pdf`)
  }
  return undefined
}

export function hasAccess(
  item: { accessType: AccessType; streakRequired?: number },
  isPremium: boolean,
  currentStreak: number
): boolean {
  if (item.accessType === "free") return true
  if (isPremium) return true
  if (item.accessType === "streak" && item.streakRequired) {
    return currentStreak >= item.streakRequired
  }
  return false
}

// ═══════════════════════════════════════════════════════════════════════════════
// TIPOS E FUNÇÕES PARA COMPATIBILIDADE COM BIBLIOTECA-PAGE
// ═══════════════════════════════════════════════════════════════════════════════

export interface FrequencyContent {
  id: string
  title: string
  description: string
  hz: number
  duration: number
  tags: string[]
  emoji: string
  audioUrl: string
  accessType: "free" | "premium" | "streak"
  streakRequired?: number
  color: string
}

export interface EbookContent {
  id: string
  title: string
  description: string
  emoji: string
  coverUrl: string
  pages: string[]
  downloadUrl?: string
  pageCount: number
  accessType: "free" | "premium" | "streak"
  streakRequired?: number
  badge?: string
}

// Converte FrequencyConfig para FrequencyContent
export function frequencyConfigToContent(config: FrequencyConfig): FrequencyContent {
  return {
    id: config.id,
    title: config.title,
    description: config.description,
    hz: parseInt(config.hz),
    duration: config.duration,
    tags: config.tags,
    emoji: config.icon,
    audioUrl: getFrequencyAudioUrl(config),
    accessType: config.accessType,
    streakRequired: config.streakRequired,
    color: config.gradient
  }
}

// Converte EbookConfig para EbookContent
export function ebookConfigToContent(config: EbookConfig): EbookContent {
  return {
    id: config.id,
    title: config.title,
    description: config.description,
    emoji: config.id.includes("rotina") ? "🌅" : 
           config.id.includes("respir") ? "🌬️" :
           config.id.includes("codigo") ? "💎" :
           config.id.includes("sono") ? "😴" :
           config.id.includes("glow") ? "✨" :
           config.id.includes("disciplina") ? "🦋" : "📖",
    coverUrl: getEbookCoverUrl(config),
    pages: getEbookAllPages(config),
    downloadUrl: getEbookDownloadUrl(config),
    pageCount: config.pages,
    accessType: config.accessType,
    streakRequired: config.streakRequired,
    badge: config.badge
  }
}

// Função de verificação de acesso compatível
export function hasAccessToContent(
  content: { accessType: string; streakRequired?: number },
  isPremium: boolean,
  maxStreak: number
): boolean {
  return hasAccess(content as any, isPremium, maxStreak)
}

// Busca frequência por ID
export function getFrequencyById(id: string): FrequencyContent | undefined {
  const config = FREQUENCIES.find(f => f.id === id)
  return config ? frequencyConfigToContent(config) : undefined
}

// Busca e-book por ID
export function getEbookById(id: string): EbookContent | undefined {
  const config = EBOOKS.find(e => e.id === id)
  return config ? ebookConfigToContent(config) : undefined
}
