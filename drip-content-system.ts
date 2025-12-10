/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 DRIP CONTENT SYSTEM - Sistema de Liberação Progressiva
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Baseado em Fabulous e Me+:
 * - Conteúdo é liberado aos poucos conforme dias de jornada
 * - Cria antecipação e engajamento
 * - Evita overwhelm de opções
 * - 1 ebook por dia (poucas páginas, alto valor)
 * - Frequências liberadas gradualmente
 * 
 * ESTRATÉGIA DE ESTEIRA:
 * Dia 1: Fundação (Rotina + Respiração básica)
 * Dia 2-3: Mindset (Afirmações + Autoestima)
 * Dia 4-7: Aprofundamento (Sono + Energia)
 * Dia 8-14: Expansão (Abundância + Manifestação)
 * Dia 15-21: Maestria (Conteúdos avançados)
 * Dia 21+: Tudo liberado
 */

import { getDaysSinceStart } from "./behavior-system"

// ═══════════════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════════════

export interface DripEbook {
  id: string
  title: string
  subtitle: string
  description: string
  unlockDay: number
  pages: number
  readingTime: string // "5 min"
  category: 'foundation' | 'mindset' | 'wellness' | 'abundance' | 'mastery'
  coverEmoji: string
  coverGradient: string
  // Supabase paths
  bucket: string
  folderPath: string
  // Benefício/resultado esperado
  benefit: string
  // Mensagem de desbloqueio
  unlockMessage: string
}

export interface DripFrequency {
  id: string
  title: string
  hz: string
  description: string
  unlockDay: number
  duration: number // minutos
  category: 'calm' | 'focus' | 'sleep' | 'energy' | 'healing' | 'abundance'
  icon: string
  gradient: string
  // Supabase paths
  bucket: string
  audioPath: string
  // Quando usar
  bestTime: string
  benefit: string
}

// ═══════════════════════════════════════════════════════════════════════════
// ESTEIRA DE EBOOKS - Ordem estratégica de liberação
// ═══════════════════════════════════════════════════════════════════════════

export const DRIP_EBOOKS: DripEbook[] = [
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 1: FUNDAÇÃO - O início da jornada
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "ritual-matinal",
    title: "Seu Ritual Matinal",
    subtitle: "Os primeiros 10 minutos",
    description: "Como começar o dia de forma intencional e criar uma base sólida para sua transformação.",
    unlockDay: 1,
    pages: 8,
    readingTime: "5 min",
    category: 'foundation',
    coverEmoji: "🌅",
    coverGradient: "from-amber-400 to-orange-500",
    bucket: "ebooks",
    folderPath: "dia1-ritual",
    benefit: "Mais clareza e energia pela manhã",
    unlockMessage: "Bem-vinda à sua jornada! Comece com o básico."
  },
  
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 2: RESPIRAÇÃO - Ferramenta de emergência
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "respire-fundo",
    title: "Respire Fundo",
    subtitle: "Seu kit de emergência",
    description: "3 técnicas de respiração para usar quando a ansiedade apertar.",
    unlockDay: 2,
    pages: 6,
    readingTime: "4 min",
    category: 'foundation',
    coverEmoji: "🌬️",
    coverGradient: "from-cyan-400 to-teal-500",
    bucket: "ebooks",
    folderPath: "dia2-respira",
    benefit: "Acalmar em 60 segundos",
    unlockMessage: "Dia 2! Hoje você ganha uma ferramenta poderosa."
  },
  
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 3: AUTOESTIMA - Começando a trabalhar o interno
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "espelho-alma",
    title: "O Espelho da Alma",
    subtitle: "Reconheça sua beleza interior",
    description: "Exercícios práticos para fortalecer sua autoestima e amor próprio.",
    unlockDay: 3,
    pages: 7,
    readingTime: "5 min",
    category: 'mindset',
    coverEmoji: "🪞",
    coverGradient: "from-pink-400 to-rose-500",
    bucket: "ebooks",
    folderPath: "dia3-espelho",
    benefit: "Mais confiança e amor próprio",
    unlockMessage: "Você está indo muito bem! Hora de olhar para dentro."
  },
  
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 4: AFIRMAÇÕES - Reprogramação mental
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "poder-palavras",
    title: "O Poder das Palavras",
    subtitle: "Afirmações que transformam",
    description: "21 afirmações poderosas para reprogramar sua mente e atrair o que deseja.",
    unlockDay: 4,
    pages: 10,
    readingTime: "6 min",
    category: 'mindset',
    coverEmoji: "✨",
    coverGradient: "from-violet-400 to-purple-500",
    bucket: "ebooks",
    folderPath: "dia4-afirmacoes",
    benefit: "Mentalidade mais positiva",
    unlockMessage: "4 dias! Suas palavras criam sua realidade."
  },
  
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 5: SONO - Pilar fundamental da saúde
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "sono-reparador",
    title: "Sono Reparador",
    subtitle: "O segredo da beleza e energia",
    description: "Ritual noturno para dormir melhor e acordar radiante.",
    unlockDay: 5,
    pages: 8,
    readingTime: "5 min",
    category: 'wellness',
    coverEmoji: "🌙",
    coverGradient: "from-indigo-400 to-blue-500",
    bucket: "ebooks",
    folderPath: "dia5-sono",
    benefit: "Sono mais profundo e reparador",
    unlockMessage: "Chegou a hora de cuidar das suas noites."
  },
  
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 6: ENERGIA - Aumentando a vitalidade
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "energia-vital",
    title: "Energia Vital",
    subtitle: "Desperte sua força interior",
    description: "Práticas simples para aumentar sua energia e disposição durante o dia.",
    unlockDay: 6,
    pages: 7,
    readingTime: "4 min",
    category: 'wellness',
    coverEmoji: "⚡",
    coverGradient: "from-yellow-400 to-amber-500",
    bucket: "ebooks",
    folderPath: "dia6-energia",
    benefit: "Mais disposição e vitalidade",
    unlockMessage: "6 dias de jornada! Vamos aumentar sua energia."
  },
  
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 7: CELEBRAÇÃO DA PRIMEIRA SEMANA
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "primeira-semana",
    title: "Celebre Sua Vitória",
    subtitle: "Uma semana de transformação",
    description: "Reflexões sobre sua primeira semana e preparação para a próxima fase.",
    unlockDay: 7,
    pages: 6,
    readingTime: "4 min",
    category: 'mindset',
    coverEmoji: "🏆",
    coverGradient: "from-emerald-400 to-teal-500",
    bucket: "ebooks",
    folderPath: "dia7-celebre",
    benefit: "Reconhecimento e motivação renovada",
    unlockMessage: "🎉 Uma semana completa! Isso é INCRÍVEL!"
  },
  
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 8-10: ALIMENTAÇÃO EMOCIONAL E CORPO
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "nutricao-alma",
    title: "Nutrição da Alma",
    subtitle: "Comer com consciência",
    description: "Como sua relação com comida reflete sua relação consigo mesma.",
    unlockDay: 8,
    pages: 9,
    readingTime: "6 min",
    category: 'wellness',
    coverEmoji: "🍃",
    coverGradient: "from-green-400 to-emerald-500",
    bucket: "ebooks",
    folderPath: "dia8-nutricao",
    benefit: "Relação mais saudável com alimentação",
    unlockMessage: "Semana 2! Vamos cuidar do seu corpo."
  },
  
  {
    id: "movimento-sagrado",
    title: "Movimento Sagrado",
    subtitle: "Seu corpo é templo",
    description: "Formas gentis de se movimentar que respeitam seu ritmo.",
    unlockDay: 10,
    pages: 7,
    readingTime: "5 min",
    category: 'wellness',
    coverEmoji: "🧘‍♀️",
    coverGradient: "from-rose-400 to-pink-500",
    bucket: "ebooks",
    folderPath: "dia10-movimento",
    benefit: "Corpo mais leve e flexível",
    unlockMessage: "10 dias! Seu corpo merece carinho."
  },
  
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 12-14: RELACIONAMENTOS E LIMITES
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "limites-saudaveis",
    title: "Limites Saudáveis",
    subtitle: "Dizer não é autocuidado",
    description: "Como estabelecer limites sem culpa e proteger sua energia.",
    unlockDay: 12,
    pages: 8,
    readingTime: "5 min",
    category: 'mindset',
    coverEmoji: "🛡️",
    coverGradient: "from-slate-400 to-zinc-500",
    bucket: "ebooks",
    folderPath: "dia12-limites",
    benefit: "Relacionamentos mais saudáveis",
    unlockMessage: "Proteja sua energia, ela é preciosa."
  },
  
  {
    id: "perdao-liberdade",
    title: "Perdão e Liberdade",
    subtitle: "Solte o que te prende",
    description: "O perdão como ferramenta de cura e libertação pessoal.",
    unlockDay: 14,
    pages: 9,
    readingTime: "6 min",
    category: 'mindset',
    coverEmoji: "🕊️",
    coverGradient: "from-sky-400 to-blue-500",
    bucket: "ebooks",
    folderPath: "dia14-perdao",
    benefit: "Leveza emocional e paz interior",
    unlockMessage: "2 semanas! É hora de soltar o que não serve mais."
  },
  
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 15-18: ABUNDÂNCIA E MANIFESTAÇÃO
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "mentalidade-abundancia",
    title: "Mentalidade de Abundância",
    subtitle: "Atraia o que merece",
    description: "Transforme sua relação com dinheiro e prosperidade.",
    unlockDay: 15,
    pages: 10,
    readingTime: "7 min",
    category: 'abundance',
    coverEmoji: "💎",
    coverGradient: "from-amber-400 to-yellow-500",
    bucket: "ebooks",
    folderPath: "dia15-abundancia",
    benefit: "Nova relação com prosperidade",
    unlockMessage: "Você está pronta para receber mais."
  },
  
  {
    id: "arte-manifestar",
    title: "A Arte de Manifestar",
    subtitle: "Crie sua realidade",
    description: "Técnicas práticas de manifestação e visualização criativa.",
    unlockDay: 17,
    pages: 11,
    readingTime: "7 min",
    category: 'abundance',
    coverEmoji: "🔮",
    coverGradient: "from-purple-400 to-violet-500",
    bucket: "ebooks",
    folderPath: "dia17-manifestar",
    benefit: "Clareza nos seus desejos",
    unlockMessage: "Seus pensamentos criam sua realidade."
  },
  
  // ═══════════════════════════════════════════════════════════════════════
  // DIA 19-21: MAESTRIA E PROPÓSITO
  // ═══════════════════════════════════════════════════════════════════════
  {
    id: "proposito-vida",
    title: "Seu Propósito de Vida",
    subtitle: "Descubra sua missão",
    description: "Reflexões profundas sobre seu propósito e contribuição única.",
    unlockDay: 19,
    pages: 12,
    readingTime: "8 min",
    category: 'mastery',
    coverEmoji: "🌟",
    coverGradient: "from-fuchsia-400 to-pink-500",
    bucket: "ebooks",
    folderPath: "dia19-proposito",
    benefit: "Clareza sobre sua missão de vida",
    unlockMessage: "Você está quase completando o ciclo!"
  },
  
  {
    id: "nova-mulher",
    title: "A Nova Você",
    subtitle: "21 dias de transformação",
    description: "Celebração da sua jornada e rituais para manter suas conquistas.",
    unlockDay: 21,
    pages: 10,
    readingTime: "6 min",
    category: 'mastery',
    coverEmoji: "👑",
    coverGradient: "from-amber-300 to-orange-400",
    bucket: "ebooks",
    folderPath: "dia21-nova",
    benefit: "Integração de tudo que aprendeu",
    unlockMessage: "🎉 21 DIAS! Você é uma nova mulher!"
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// ESTEIRA DE FREQUÊNCIAS - Liberação progressiva
// ═══════════════════════════════════════════════════════════════════════════

export const DRIP_FREQUENCIES: DripFrequency[] = [
  // DIA 1: Básicas
  {
    id: "528hz-amor",
    title: "528 Hz - Amor",
    hz: "528",
    description: "Frequência da transformação e reparação. Traz paz interior e amor próprio.",
    unlockDay: 1,
    duration: 25,
    category: 'healing',
    icon: "💜",
    gradient: "from-pink-500 to-rose-600",
    bucket: "ebooks",
    audioPath: "frequencia/ansiedade.mp3",
    bestTime: "Manhã ou quando precisar de calma",
    benefit: "Amor próprio e cura emocional"
  },
  {
    id: "963hz-despertar",
    title: "963 Hz - Despertar",
    hz: "963",
    description: "Ativação da glândula pineal e conexão espiritual profunda.",
    unlockDay: 1,
    duration: 30,
    category: 'focus',
    icon: "🌟",
    gradient: "from-violet-500 to-purple-600",
    bucket: "ebooks",
    audioPath: "frequencia/foco.mp3",
    bestTime: "Meditação matinal",
    benefit: "Clareza mental e intuição"
  },
  
  // DIA 3: Sono
  {
    id: "432hz-sono",
    title: "432 Hz - Sono Profundo",
    hz: "432",
    description: "Frequência natural que induz relaxamento profundo e sono reparador.",
    unlockDay: 3,
    duration: 60,
    category: 'sleep',
    icon: "🌙",
    gradient: "from-indigo-500 to-blue-600",
    bucket: "premium-content",
    audioPath: "frequencia/sono-profundo.mp3",
    bestTime: "À noite, antes de dormir",
    benefit: "Sono mais profundo e reparador"
  },
  
  // DIA 5: Energia
  {
    id: "417hz-mudanca",
    title: "417 Hz - Mudança",
    hz: "417",
    description: "Remove bloqueios energéticos e facilita mudanças positivas.",
    unlockDay: 5,
    duration: 20,
    category: 'energy',
    icon: "⚡",
    gradient: "from-amber-500 to-orange-600",
    bucket: "premium-content",
    audioPath: "frequencia/417hz.mp3",
    bestTime: "Quando sentir estagnada",
    benefit: "Desbloqueio e transformação"
  },
  
  // DIA 7: Recompensa da primeira semana
  {
    id: "777hz-abundancia",
    title: "777 Hz - Abundância",
    hz: "777",
    description: "Frequência da sorte e manifestação. Atrai prosperidade e oportunidades.",
    unlockDay: 7,
    duration: 20,
    category: 'abundance',
    icon: "💎",
    gradient: "from-amber-400 to-yellow-500",
    bucket: "premium-content",
    audioPath: "frequencia/528hz.mp3",
    bestTime: "Ao acordar ou antes de decisões importantes",
    benefit: "Atração de abundância"
  },
  
  // DIA 10: Foco e produtividade
  {
    id: "40hz-foco",
    title: "40 Hz - Foco Gamma",
    hz: "40",
    description: "Ondas gamma para concentração intensa e clareza mental.",
    unlockDay: 10,
    duration: 25,
    category: 'focus',
    icon: "🎯",
    gradient: "from-cyan-500 to-teal-600",
    bucket: "premium-content",
    audioPath: "frequencia/gamma.mp3",
    bestTime: "Durante trabalho ou estudo",
    benefit: "Foco e produtividade"
  },
  
  // DIA 14: Cura profunda
  {
    id: "174hz-cura",
    title: "174 Hz - Cura Profunda",
    hz: "174",
    description: "A frequência mais baixa do Solfeggio. Alivia dores e tensões.",
    unlockDay: 14,
    duration: 30,
    category: 'healing',
    icon: "💗",
    gradient: "from-rose-400 to-red-500",
    bucket: "premium-content",
    audioPath: "frequencia/174hz.mp3",
    bestTime: "Quando precisar de alívio físico ou emocional",
    benefit: "Alívio de dores e tensões"
  },
  
  // DIA 21: Maestria completa
  {
    id: "852hz-intuicao",
    title: "852 Hz - Intuição",
    hz: "852",
    description: "Desperta a intuição e conexão com o eu superior.",
    unlockDay: 21,
    duration: 25,
    category: 'healing',
    icon: "🔮",
    gradient: "from-purple-400 to-fuchsia-500",
    bucket: "premium-content",
    audioPath: "frequencia/852hz.mp3",
    bestTime: "Meditação profunda",
    benefit: "Intuição aguçada"
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// FUNÇÕES DE ACESSO
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Retorna o dia atual da jornada da usuária
 */
export function getJourneyDay(): number {
  return getDaysSinceStart()
}

/**
 * Verifica se um ebook está desbloqueado
 */
export function isEbookUnlocked(ebook: DripEbook, journeyDay?: number): boolean {
  const day = journeyDay ?? getJourneyDay()
  return day >= ebook.unlockDay
}

/**
 * Verifica se uma frequência está desbloqueada
 */
export function isFrequencyUnlocked(freq: DripFrequency, journeyDay?: number): boolean {
  const day = journeyDay ?? getJourneyDay()
  return day >= freq.unlockDay
}

/**
 * Retorna ebooks desbloqueados
 */
export function getUnlockedEbooks(journeyDay?: number): DripEbook[] {
  const day = journeyDay ?? getJourneyDay()
  return DRIP_EBOOKS.filter(e => e.unlockDay <= day)
}

/**
 * Retorna frequências desbloqueadas
 */
export function getUnlockedFrequencies(journeyDay?: number): DripFrequency[] {
  const day = journeyDay ?? getJourneyDay()
  return DRIP_FREQUENCIES.filter(f => f.unlockDay <= day)
}

/**
 * Retorna ebooks bloqueados (com preview)
 */
export function getLockedEbooks(journeyDay?: number): DripEbook[] {
  const day = journeyDay ?? getJourneyDay()
  return DRIP_EBOOKS.filter(e => e.unlockDay > day)
}

/**
 * Retorna próximo ebook a ser desbloqueado
 */
export function getNextEbookToUnlock(journeyDay?: number): DripEbook | null {
  const day = journeyDay ?? getJourneyDay()
  const locked = DRIP_EBOOKS.filter(e => e.unlockDay > day)
  return locked.length > 0 ? locked[0] : null
}

/**
 * Retorna próxima frequência a ser desbloqueada
 */
export function getNextFrequencyToUnlock(journeyDay?: number): DripFrequency | null {
  const day = journeyDay ?? getJourneyDay()
  const locked = DRIP_FREQUENCIES.filter(f => f.unlockDay > day)
  return locked.length > 0 ? locked[0] : null
}

/**
 * Retorna o ebook do dia (o mais recente desbloqueado que ainda não foi lido)
 */
export function getTodaysEbook(journeyDay?: number, readEbooks?: string[]): DripEbook | null {
  const day = journeyDay ?? getJourneyDay()
  const unlocked = getUnlockedEbooks(day)
  
  if (readEbooks && readEbooks.length > 0) {
    const unread = unlocked.filter(e => !readEbooks.includes(e.id))
    return unread.length > 0 ? unread[0] : null
  }
  
  // Retorna o mais recente desbloqueado
  return unlocked.length > 0 ? unlocked[unlocked.length - 1] : null
}

/**
 * Retorna dias até próximo desbloqueio
 */
export function getDaysUntilNextUnlock(journeyDay?: number): number {
  const day = journeyDay ?? getJourneyDay()
  const nextEbook = getNextEbookToUnlock(day)
  const nextFreq = getNextFrequencyToUnlock(day)
  
  const nextEbookDay = nextEbook?.unlockDay ?? Infinity
  const nextFreqDay = nextFreq?.unlockDay ?? Infinity
  
  const nextDay = Math.min(nextEbookDay, nextFreqDay)
  return nextDay === Infinity ? 0 : nextDay - day
}

/**
 * Verifica se há novo conteúdo desbloqueado hoje
 */
export function hasNewContentToday(journeyDay?: number): {
  hasNew: boolean
  newEbooks: DripEbook[]
  newFrequencies: DripFrequency[]
} {
  const day = journeyDay ?? getJourneyDay()
  
  const newEbooks = DRIP_EBOOKS.filter(e => e.unlockDay === day)
  const newFrequencies = DRIP_FREQUENCIES.filter(f => f.unlockDay === day)
  
  return {
    hasNew: newEbooks.length > 0 || newFrequencies.length > 0,
    newEbooks,
    newFrequencies
  }
}

/**
 * Salva ebook como lido
 */
export function markEbookAsRead(ebookId: string): void {
  if (typeof window === 'undefined') return
  
  const read = getReadEbooks()
  if (!read.includes(ebookId)) {
    read.push(ebookId)
    localStorage.setItem('levia_read_ebooks', JSON.stringify(read))
  }
}

/**
 * Retorna lista de ebooks lidos
 */
export function getReadEbooks(): string[] {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem('levia_read_ebooks')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

/**
 * Verifica se ebook foi lido
 */
export function isEbookRead(ebookId: string): boolean {
  return getReadEbooks().includes(ebookId)
}

// ═══════════════════════════════════════════════════════════════════════════
// MENSAGENS DE ENGAJAMENTO
// ═══════════════════════════════════════════════════════════════════════════

export const UNLOCK_CELEBRATIONS = {
  day1: "🎉 Bem-vinda! Seu primeiro conteúdo está disponível!",
  day3: "💪 3 dias! Você desbloqueou a frequência do sono!",
  day7: "🏆 UMA SEMANA! Você é incrível! Novo conteúdo especial liberado!",
  day14: "⭐ 2 semanas de dedicação! Conteúdos avançados desbloqueados!",
  day21: "👑 21 DIAS! Você completou o ciclo! TUDO desbloqueado!",
}

export function getUnlockCelebration(day: number): string | null {
  if (day === 1) return UNLOCK_CELEBRATIONS.day1
  if (day === 3) return UNLOCK_CELEBRATIONS.day3
  if (day === 7) return UNLOCK_CELEBRATIONS.day7
  if (day === 14) return UNLOCK_CELEBRATIONS.day14
  if (day === 21) return UNLOCK_CELEBRATIONS.day21
  return null
}

export default {
  DRIP_EBOOKS,
  DRIP_FREQUENCIES,
  getJourneyDay,
  isEbookUnlocked,
  isFrequencyUnlocked,
  getUnlockedEbooks,
  getUnlockedFrequencies,
  getLockedEbooks,
  getNextEbookToUnlock,
  getNextFrequencyToUnlock,
  getTodaysEbook,
  getDaysUntilNextUnlock,
  hasNewContentToday,
  markEbookAsRead,
  getReadEbooks,
  isEbookRead,
  getUnlockCelebration
}
