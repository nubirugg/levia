/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🧠 BEHAVIOR SYSTEM - Sistema de Ciência Comportamental do Lévia
 * ═══════════════════════════════════════════════════════════════════════════
 * Baseado nas técnicas do iceberg + pesquisa Fabulous/Me+
 * 
 * Implementa:
 * - Baby Steps (Hyperbolic Discounting)
 * - Sons de Feedback (Dopamine Loops)
 * - Mensagens de Reengajamento (Ostracismo Positivo)
 * - Perdão de Streak (Loss Aversion)
 * - Priming por hora do dia
 */

// ═══════════════════════════════════════════════════════════════════════════
// 🍼 BABY STEPS - Limite progressivo de hábitos
// ═══════════════════════════════════════════════════════════════════════════

export interface BabyStepsConfig {
  day: number
  maxHabits: number
  message: string
  unlockMessage?: string
}

export const BABY_STEPS_SCHEDULE: BabyStepsConfig[] = [
  { 
    day: 1, 
    maxHabits: 1, 
    message: "Hoje, foque em apenas UMA coisa. Pequenos passos, grandes transformações. 🌱",
    unlockMessage: "Você desbloqueou seu primeiro hábito! Comece pequeno, sonhe grande. ✨"
  },
  { 
    day: 2, 
    maxHabits: 2, 
    message: "Parabéns por voltar! Agora você pode adicionar mais um hábito. 🌿",
    unlockMessage: "Novo slot de hábito desbloqueado! Você está construindo algo lindo. 💜"
  },
  { 
    day: 3, 
    maxHabits: 3, 
    message: "3 dias consecutivos? Você está criando um padrão! 🌸",
    unlockMessage: "Mais um hábito disponível! Sua consistência é inspiradora. 🦋"
  },
  { 
    day: 5, 
    maxHabits: 4, 
    message: "5 dias! Você está se tornando imparável. 💪",
    unlockMessage: "Quarto hábito desbloqueado! Você está voando! 🚀"
  },
  { 
    day: 7, 
    maxHabits: 5, 
    message: "UMA SEMANA COMPLETA! Você é incrível. 🎉",
    unlockMessage: "5 hábitos! Sua primeira semana está completa. Orgulho de você! 👑"
  },
  { 
    day: 14, 
    maxHabits: 7, 
    message: "2 semanas de dedicação. Você é uma guerreira! ⚔️",
    unlockMessage: "Mais slots liberados! 2 semanas de comprometimento. 🔥"
  },
  { 
    day: 21, 
    maxHabits: 10, 
    message: "21 dias! A ciência diz que um hábito está se formando. 🧠",
    unlockMessage: "Até 10 hábitos agora! Você está transformando sua vida. 🌟"
  },
  { 
    day: 30, 
    maxHabits: 999, 
    message: "30 DIAS! Você é uma Deusa da Consistência. Sem limites agora! 👑",
    unlockMessage: "ILIMITADO! Você conquistou a liberdade total. Rainha! 💎"
  },
]

/**
 * Calcula dias desde o início da jornada
 */
export function getDaysSinceStart(): number {
  if (typeof window === 'undefined') return 1
  
  const journeyStart = localStorage.getItem('levia_journey_start')
  
  if (!journeyStart) {
    // Primeira vez - iniciar jornada
    const now = new Date().toISOString()
    localStorage.setItem('levia_journey_start', now)
    return 1
  }
  
  const start = new Date(journeyStart)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  return Math.max(1, diffDays)
}

/**
 * Retorna configuração de Baby Steps para o dia atual
 */
export function getBabyStepsConfig(): BabyStepsConfig {
  const day = getDaysSinceStart()
  
  // Encontrar a configuração aplicável
  for (let i = BABY_STEPS_SCHEDULE.length - 1; i >= 0; i--) {
    if (day >= BABY_STEPS_SCHEDULE[i].day) {
      return BABY_STEPS_SCHEDULE[i]
    }
  }
  
  return BABY_STEPS_SCHEDULE[0]
}

/**
 * Verifica se pode adicionar mais hábitos
 */
export function canAddHabitBabySteps(currentHabitCount: number): { 
  canAdd: boolean
  maxHabits: number
  message: string
  daysToUnlock?: number
} {
  const config = getBabyStepsConfig()
  const day = getDaysSinceStart()
  
  if (currentHabitCount >= config.maxHabits) {
    // Encontrar próximo unlock
    const nextUnlock = BABY_STEPS_SCHEDULE.find(s => s.day > day)
    const daysToUnlock = nextUnlock ? nextUnlock.day - day : undefined
    
    return {
      canAdd: false,
      maxHabits: config.maxHabits,
      message: daysToUnlock 
        ? `Você pode adicionar mais hábitos em ${daysToUnlock} dia(s). Consistência primeiro! 💜`
        : config.message,
      daysToUnlock
    }
  }
  
  return {
    canAdd: true,
    maxHabits: config.maxHabits,
    message: config.message
  }
}

/**
 * Verifica se houve novo unlock de slot
 */
export function checkNewUnlock(): { hasNewUnlock: boolean; message: string } | null {
  if (typeof window === 'undefined') return null
  
  const lastCheckedDay = parseInt(localStorage.getItem('levia_last_unlock_check') || '0')
  const currentDay = getDaysSinceStart()
  
  if (currentDay <= lastCheckedDay) return null
  
  // Verificar se há unlock novo
  const newUnlock = BABY_STEPS_SCHEDULE.find(
    s => s.day > lastCheckedDay && s.day <= currentDay
  )
  
  // Atualizar último check
  localStorage.setItem('levia_last_unlock_check', currentDay.toString())
  
  if (newUnlock?.unlockMessage) {
    return {
      hasNewUnlock: true,
      message: newUnlock.unlockMessage
    }
  }
  
  return null
}


// ═══════════════════════════════════════════════════════════════════════════
// 🔔 SISTEMA DE SONS - Dopamine Loops
// ═══════════════════════════════════════════════════════════════════════════

export type SoundType = 
  | 'check'        // Completar hábito
  | 'uncheck'      // Desmarcar hábito
  | 'celebration'  // Completar todos os hábitos do dia
  | 'levelUp'      // Subir de nível/fase
  | 'unlock'       // Desbloquear algo
  | 'pearl'        // Ganhar pérolas
  | 'streak'       // Manter streak
  | 'welcome'      // Boas vindas
  | 'notification' // Notificação

// Sons em Base64 (muito curtos para não precisar de arquivos externos)
// Estes são placeholders - em produção, usar arquivos .mp3/.wav reais
const SOUND_FREQUENCIES: Record<SoundType, { freq: number; duration: number; type: OscillatorType }> = {
  check: { freq: 800, duration: 150, type: 'sine' },
  uncheck: { freq: 400, duration: 100, type: 'sine' },
  celebration: { freq: 600, duration: 300, type: 'triangle' },
  levelUp: { freq: 523, duration: 400, type: 'sine' },
  unlock: { freq: 700, duration: 200, type: 'sine' },
  pearl: { freq: 1000, duration: 100, type: 'sine' },
  streak: { freq: 880, duration: 250, type: 'triangle' },
  welcome: { freq: 440, duration: 300, type: 'sine' },
  notification: { freq: 660, duration: 150, type: 'sine' }
}

// Cache de AudioContext
let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    } catch {
      console.warn('Web Audio API não suportada')
      return null
    }
  }
  
  return audioContext
}

/**
 * Toca um som de feedback
 */
export function playSound(type: SoundType): void {
  if (typeof window === 'undefined') return
  
  // Verificar se sons estão habilitados
  const soundsEnabled = localStorage.getItem('levia_sounds_enabled') !== 'false'
  if (!soundsEnabled) return
  
  const ctx = getAudioContext()
  if (!ctx) return
  
  const config = SOUND_FREQUENCIES[type]
  
  try {
    // Criar oscilador
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)
    
    oscillator.frequency.value = config.freq
    oscillator.type = config.type
    
    // Envelope ADSR simples
    gainNode.gain.setValueAtTime(0, ctx.currentTime)
    gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.01)
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + config.duration / 1000)
    
    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + config.duration / 1000)
    
    // Para som de "check", tocar sequência melódica
    if (type === 'check') {
      setTimeout(() => {
        playTone(ctx, config.freq * 1.25, 100)
      }, 80)
    }
    
    // Para celebração, tocar sequência
    if (type === 'celebration') {
      const notes = [523, 659, 784, 1047] // C, E, G, C (oitava)
      notes.forEach((freq, i) => {
        setTimeout(() => playTone(ctx, freq, 200), i * 150)
      })
    }
    
    // Para level up, tocar fanfarra
    if (type === 'levelUp') {
      const notes = [392, 440, 494, 523, 587, 659, 784] // G major scale
      notes.forEach((freq, i) => {
        setTimeout(() => playTone(ctx, freq, 150), i * 100)
      })
    }
    
  } catch (err) {
    console.warn('Erro ao tocar som:', err)
  }
}

function playTone(ctx: AudioContext, freq: number, duration: number): void {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  
  osc.connect(gain)
  gain.connect(ctx.destination)
  
  osc.frequency.value = freq
  osc.type = 'sine'
  
  gain.gain.setValueAtTime(0.2, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration / 1000)
  
  osc.start(ctx.currentTime)
  osc.stop(ctx.currentTime + duration / 1000)
}

/**
 * Habilitar/desabilitar sons
 */
export function setSoundsEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('levia_sounds_enabled', enabled.toString())
}

export function areSoundsEnabled(): boolean {
  if (typeof window === 'undefined') return true
  return localStorage.getItem('levia_sounds_enabled') !== 'false'
}


// ═══════════════════════════════════════════════════════════════════════════
// 💬 MENSAGENS DE REENGAJAMENTO - Ostracismo Positivo
// ═══════════════════════════════════════════════════════════════════════════

export interface ReengagementMessage {
  type: 'gentle' | 'encouraging' | 'understanding' | 'celebratory'
  message: string
  emoji: string
}

// Mensagens para quando usuária volta após ausência
export const REENGAGEMENT_MESSAGES: Record<number, ReengagementMessage[]> = {
  // 1 dia de ausência
  1: [
    { type: 'gentle', message: "Seu ritual matinal sentiu sua falta... 💜", emoji: "🌅" },
    { type: 'understanding', message: "Ontem foi difícil? Está tudo bem. Hoje é um novo dia.", emoji: "🌱" },
    { type: 'encouraging', message: "Ei, que bom te ver! Pronta para recomeçar?", emoji: "✨" },
  ],
  // 2-3 dias
  2: [
    { type: 'gentle', message: "Lembrei de você esses dias. Como você está?", emoji: "💭" },
    { type: 'understanding', message: "A vida acontece, eu entendo. O importante é que você voltou.", emoji: "🤗" },
    { type: 'encouraging', message: "Você não precisa ser perfeita. Só precisa aparecer. 🌸", emoji: "🦋" },
  ],
  // 4-7 dias
  4: [
    { type: 'gentle', message: "Uma semana longe... senti sua falta por aqui.", emoji: "💜" },
    { type: 'understanding', message: "Sei que nem sempre é fácil. Que tal começar com algo pequeno hoje?", emoji: "🌿" },
    { type: 'encouraging', message: "Sua jornada não acabou, só pausou. Vamos juntas?", emoji: "🤝" },
  ],
  // 8+ dias
  8: [
    { type: 'gentle', message: "Ei, senti sua falta... Você está bem?", emoji: "💗" },
    { type: 'understanding', message: "Não importa quanto tempo passou. Estou aqui quando você precisar.", emoji: "🏠" },
    { type: 'encouraging', message: "Recomeçar é um ato de coragem. E você é corajosa.", emoji: "🦁" },
  ],
}

// Mensagens de celebração ao completar hábitos
export const CELEBRATION_MESSAGES = {
  // Completar 1 hábito
  first: [
    "EU SABIA que você conseguiria! 🎉",
    "Olha só você, cuidando de si mesma. Que orgulho! 💜",
    "O primeiro passo é sempre o mais difícil. Você deu! ✨",
    "Isso aí! Um de cada vez. 🌟",
  ],
  // Completar todos do dia
  allDone: [
    "TODOS OS HÁBITOS! Você é uma RAINHA! 👑",
    "Dia perfeito! Você está brilhando! ✨",
    "100% completo! Seu eu futuro está te agradecendo. 🙏",
    "Incrível! Você está construindo algo lindo. 🏗️💜",
  ],
  // Manter streak
  streak: [
    "🔥 dias consecutivos! Você é fogo!",
    "Sua chama está mais forte! 🔥 dias e contando!",
    "Consistência é tudo. 🔥 dias de dedicação!",
  ],
  // Perdão de streak
  forgiveness: [
    "Tudo bem falhar às vezes. O que importa é voltar. 💜",
    "Seu streak pausou, mas sua jornada não. Estou aqui.",
    "Um dia de pausa não apaga seu progresso. Continue. 🌱",
  ],
}

/**
 * Obtém mensagem de reengajamento baseado em dias de ausência
 */
export function getReengagementMessage(): ReengagementMessage | null {
  if (typeof window === 'undefined') return null
  
  const lastVisit = localStorage.getItem('levia_last_visit')
  if (!lastVisit) {
    // Primeira visita - não precisa de reengajamento
    localStorage.setItem('levia_last_visit', new Date().toISOString())
    return null
  }
  
  const lastDate = new Date(lastVisit)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))
  
  // Atualizar última visita
  localStorage.setItem('levia_last_visit', now.toISOString())
  
  if (diffDays <= 0) return null // Mesmo dia
  
  // Encontrar categoria de mensagens
  let messageCategory: ReengagementMessage[] | undefined
  
  if (diffDays >= 8) {
    messageCategory = REENGAGEMENT_MESSAGES[8]
  } else if (diffDays >= 4) {
    messageCategory = REENGAGEMENT_MESSAGES[4]
  } else if (diffDays >= 2) {
    messageCategory = REENGAGEMENT_MESSAGES[2]
  } else {
    messageCategory = REENGAGEMENT_MESSAGES[1]
  }
  
  // Retornar mensagem aleatória da categoria
  return messageCategory[Math.floor(Math.random() * messageCategory.length)]
}

/**
 * Obtém mensagem de celebração
 */
export function getCelebrationMessage(
  type: 'first' | 'allDone' | 'streak',
  streakDays?: number
): string {
  const messages = CELEBRATION_MESSAGES[type]
  let message = messages[Math.floor(Math.random() * messages.length)]
  
  if (type === 'streak' && streakDays) {
    message = message.replace('🔥', `${streakDays} 🔥`)
  }
  
  return message
}

/**
 * Verifica e retorna mensagem de perdão de streak
 */
export function checkStreakForgiveness(): { 
  shouldForgive: boolean
  message: string 
} | null {
  if (typeof window === 'undefined') return null
  
  const lastStreakDate = localStorage.getItem('levia_streak_date')
  const forgivenessUsed = localStorage.getItem('levia_forgiveness_this_week')
  
  if (!lastStreakDate) return null
  
  const lastDate = new Date(lastStreakDate)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))
  
  // Se perdeu mais de 1 dia e ainda não usou perdão essa semana
  if (diffDays > 1 && forgivenessUsed !== getWeekNumber().toString()) {
    return {
      shouldForgive: true,
      message: CELEBRATION_MESSAGES.forgiveness[
        Math.floor(Math.random() * CELEBRATION_MESSAGES.forgiveness.length)
      ]
    }
  }
  
  return null
}

/**
 * Usa o perdão de streak semanal
 */
export function useStreakForgiveness(): void {
  if (typeof window === 'undefined') return
  
  localStorage.setItem('levia_forgiveness_this_week', getWeekNumber().toString())
  
  // Restaurar streak
  const currentStreak = parseInt(localStorage.getItem('levia_current_streak') || '0')
  if (currentStreak > 0) {
    // Manter o streak, apenas atualizar a data
    localStorage.setItem('levia_streak_date', new Date().toDateString())
  }
}

function getWeekNumber(): number {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 1)
  const diff = now.getTime() - start.getTime()
  const oneWeek = 1000 * 60 * 60 * 24 * 7
  return Math.ceil(diff / oneWeek)
}


// ═══════════════════════════════════════════════════════════════════════════
// 🎨 PRIMING VISUAL - Cores por hora do dia
// ═══════════════════════════════════════════════════════════════════════════

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night'

export interface PrimingColors {
  primary: string
  secondary: string
  gradient: string
  bgGradient: string
  mood: string
  greeting: string
}

export const TIME_PRIMING: Record<TimeOfDay, PrimingColors> = {
  morning: {
    primary: '#FFD740',     // Amarelo dourado
    secondary: '#FFAB40',   // Laranja solar
    gradient: 'from-amber-400 to-orange-400',
    bgGradient: 'from-amber-50 via-orange-50 to-rose-50',
    mood: 'energético',
    greeting: 'Bom dia'
  },
  afternoon: {
    primary: '#00BFA5',     // Teal
    secondary: '#0091EA',   // Azul claro
    gradient: 'from-teal-400 to-cyan-400',
    bgGradient: 'from-teal-50 via-cyan-50 to-blue-50',
    mood: 'focado',
    greeting: 'Boa tarde'
  },
  evening: {
    primary: '#7C4DFF',     // Roxo
    secondary: '#6200EA',   // Roxo profundo
    gradient: 'from-violet-400 to-purple-500',
    bgGradient: 'from-violet-50 via-purple-50 to-pink-50',
    mood: 'tranquilo',
    greeting: 'Boa noite'
  },
  night: {
    primary: '#304FFE',     // Índigo
    secondary: '#1A237E',   // Azul escuro
    gradient: 'from-indigo-500 to-blue-600',
    bgGradient: 'from-slate-900 via-indigo-950 to-slate-900',
    mood: 'relaxante',
    greeting: 'Boa noite'
  }
}

/**
 * Retorna período do dia atual
 */
export function getTimeOfDay(): TimeOfDay {
  const hour = new Date().getHours()
  
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 18) return 'afternoon'
  if (hour >= 18 && hour < 22) return 'evening'
  return 'night'
}

/**
 * Retorna configuração de priming para o momento atual
 */
export function getCurrentPriming(): PrimingColors {
  return TIME_PRIMING[getTimeOfDay()]
}

/**
 * Retorna saudação personalizada
 */
export function getPersonalizedGreeting(name?: string): string {
  const priming = getCurrentPriming()
  const displayName = name || 'linda'
  
  const greetings = {
    morning: [
      `${priming.greeting}, ${displayName}! ☀️`,
      `Bom dia, ${displayName}! Pronta para brilhar? ✨`,
      `${displayName}, que lindo te ver logo cedo! 🌅`,
    ],
    afternoon: [
      `${priming.greeting}, ${displayName}! 💜`,
      `Boa tarde! Como está sendo seu dia, ${displayName}?`,
      `${displayName}, você está cuidando de si hoje? 🌿`,
    ],
    evening: [
      `${priming.greeting}, ${displayName}! 🌙`,
      `Oi ${displayName}! Hora de relaxar? 🌸`,
      `${displayName}, você merece esse momento de paz. 💜`,
    ],
    night: [
      `${priming.greeting}, ${displayName}! 🌙`,
      `${displayName}, hora de descansar a mente. 😴`,
      `Boa noite, ${displayName}. Durma bem! 💜`,
    ],
  }
  
  const timeGreetings = greetings[getTimeOfDay()]
  return timeGreetings[Math.floor(Math.random() * timeGreetings.length)]
}


// ═══════════════════════════════════════════════════════════════════════════
// 📝 CONTRATO DE COMPROMISSO - Consistência
// ═══════════════════════════════════════════════════════════════════════════

export interface CommitmentContract {
  signedAt: string
  name: string
  commitment: string
  dailyMinutes: number
  signature: string // Nome escrito como "assinatura"
}

/**
 * Salva o contrato de compromisso
 */
export function saveCommitmentContract(contract: CommitmentContract): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('levia_commitment_contract', JSON.stringify(contract))
}

/**
 * Obtém o contrato de compromisso
 */
export function getCommitmentContract(): CommitmentContract | null {
  if (typeof window === 'undefined') return null
  
  const stored = localStorage.getItem('levia_commitment_contract')
  if (!stored) return null
  
  try {
    return JSON.parse(stored)
  } catch {
    return null
  }
}

/**
 * Verifica se já assinou o contrato
 */
export function hasSignedContract(): boolean {
  return getCommitmentContract() !== null
}


// ═══════════════════════════════════════════════════════════════════════════
// 🎯 EXPORT PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════

export const BehaviorSystem = {
  // Baby Steps
  getDaysSinceStart,
  getBabyStepsConfig,
  canAddHabitBabySteps,
  checkNewUnlock,
  
  // Sons
  playSound,
  setSoundsEnabled,
  areSoundsEnabled,
  
  // Reengajamento
  getReengagementMessage,
  getCelebrationMessage,
  checkStreakForgiveness,
  useStreakForgiveness,
  
  // Priming
  getTimeOfDay,
  getCurrentPriming,
  getPersonalizedGreeting,
  
  // Contrato
  saveCommitmentContract,
  getCommitmentContract,
  hasSignedContract,
}


// ═══════════════════════════════════════════════════════════════════════════
// 🎭 ARQUÉTIPOS BARNUM - Diagnósticos que parecem personalizados
// ═══════════════════════════════════════════════════════════════════════════

export interface ArchetypeDefinition {
  id: string
  name: string
  emoji: string
  color: string
  gradient: string
  
  // Barnum statements - parecem específicos mas são universais
  description: string
  strengths: string[]
  challenges: string[]
  
  // Conselhos personalizados
  morningMessage: string
  eveningMessage: string
  motivationalQuote: string
  
  // Hábitos recomendados
  recommendedHabits: string[]
  
  // Frequências ideais
  idealFrequencies: string[]
}

export const ARCHETYPES: Record<string, ArchetypeDefinition> = {
  visionaria: {
    id: "visionaria",
    name: "A Visionária",
    emoji: "🔮",
    color: "#8B5CF6",
    gradient: "from-violet-500 to-purple-600",
    
    // Barnum Effect - frases que parecem específicas
    description: "Você enxerga possibilidades onde outros veem obstáculos. Sua mente está sempre alguns passos à frente, planejando, sonhando, criando. Às vezes, esse dom pode ser esmagador – tantas ideias, tão pouco tempo. Mas é exatamente essa capacidade de ver além que te torna especial.",
    
    strengths: [
      "Visão estratégica natural",
      "Capacidade de planejar a longo prazo", 
      "Intuição aguçada para oportunidades",
      "Mente criativa e inovadora"
    ],
    
    challenges: [
      "Dificuldade em focar no presente",
      "Perfeccionismo que paralisa",
      "Tendência a se sobrecarregar de projetos"
    ],
    
    morningMessage: "Hoje, escolha UMA visão para transformar em ação. O resto pode esperar.",
    eveningMessage: "Você plantou sementes importantes hoje. Descanse sabendo que elas estão crescendo.",
    motivationalQuote: "A visão sem ação é apenas um sonho. Ação sem visão é apenas passar o tempo. Visão com ação pode mudar o mundo.",
    
    recommendedHabits: ["visualização", "journaling", "meditação", "planejamento"],
    idealFrequencies: ["528hz", "963hz"]
  },
  
  guardia: {
    id: "guardia",
    name: "A Guardiã",
    emoji: "🛡️",
    color: "#10B981",
    gradient: "from-emerald-500 to-teal-600",
    
    description: "Você carrega o mundo nos ombros com uma graça que poucos percebem. Cuidar dos outros é sua segunda natureza – mas esse dom precioso às vezes te faz esquecer de quem mais precisa de cuidado: você mesma. Sua força está no amor que dá; agora é hora de direcionar parte dessa energia para dentro.",
    
    strengths: [
      "Empatia profunda e genuína",
      "Resiliência extraordinária",
      "Capacidade de criar segurança para outros",
      "Intuição emocional afiada"
    ],
    
    challenges: [
      "Dificuldade em pedir ajuda",
      "Tendência a negligenciar próprias necessidades",
      "Culpa ao priorizar a si mesma"
    ],
    
    morningMessage: "Hoje, cuide de você primeiro. Você não pode servir de um copo vazio.",
    eveningMessage: "Você fez o suficiente hoje. Permita-se descansar sem culpa.",
    motivationalQuote: "Você não pode derramar de um copo vazio. Cuide de si mesma primeiro.",
    
    recommendedHabits: ["autocuidado", "limites", "gratidão", "respiração"],
    idealFrequencies: ["432hz", "639hz"]
  },
  
  musa: {
    id: "musa",
    name: "A Musa",
    emoji: "✨",
    color: "#EC4899",
    gradient: "from-rose-500 to-pink-600",
    
    description: "Existe uma luz em você que inspira quem está ao redor – mesmo quando você não percebe. Sua autenticidade é magnética, sua presença transforma o comum em especial. O desafio? Às vezes você duvida dessa luz, se compara, se diminui. Mas o mundo precisa exatamente do que só você pode oferecer.",
    
    strengths: [
      "Criatividade natural e expressiva",
      "Presença magnética e inspiradora",
      "Capacidade de ver beleza no ordinário",
      "Autenticidade que conecta pessoas"
    ],
    
    challenges: [
      "Síndrome do impostor",
      "Sensibilidade às críticas",
      "Oscilações de autoestima"
    ],
    
    morningMessage: "O mundo precisa da sua luz hoje. Não a esconda.",
    eveningMessage: "Você inspirou mais pessoas do que imagina hoje. Durma com esse pensamento.",
    motivationalQuote: "Você nasceu original. Não morra uma cópia.",
    
    recommendedHabits: ["expressão criativa", "afirmações", "movimento", "conexão"],
    idealFrequencies: ["741hz", "852hz"]
  },
  
  fenix: {
    id: "fenix",
    name: "A Fênix",
    emoji: "🔥",
    color: "#F59E0B",
    gradient: "from-amber-500 to-orange-600",
    
    description: "Você já atravessou tempestades que teriam derrubado muitos – e está aqui, mais forte. Sua história não é de queda, é de renascimento. Cada cicatriz é um troféu de batalhas vencidas. Agora, é hora de usar essa força não para sobreviver, mas para florescer.",
    
    strengths: [
      "Resiliência comprovada em batalhas reais",
      "Sabedoria adquirida com experiência",
      "Capacidade de transformar dor em poder",
      "Determinação inabalável"
    ],
    
    challenges: [
      "Dificuldade em baixar a guarda",
      "Hipervigilância emocional",
      "Medo de vulnerabilidade"
    ],
    
    morningMessage: "Você já provou que consegue. Hoje, prove que merece florescer.",
    eveningMessage: "Mais um dia de vitória. Você é mais forte do que imagina.",
    motivationalQuote: "A Fênix não morre. Ela renasce das próprias cinzas, mais bela e mais forte.",
    
    recommendedHabits: ["journaling de gratidão", "movimento físico", "mindfulness", "celebração"],
    idealFrequencies: ["417hz", "528hz"]
  },
  
  sage: {
    id: "sabia",
    name: "A Sábia",
    emoji: "🦉",
    color: "#6366F1",
    gradient: "from-indigo-500 to-blue-600",
    
    description: "Você pensa profundamente sobre as coisas – talvez até demais. Sua mente analítica é um presente, mas às vezes se torna uma prisão de overthinking. O desafio é encontrar paz na incerteza, sabedoria na simplicidade. Nem tudo precisa ser entendido para ser vivido.",
    
    strengths: [
      "Pensamento analítico profundo",
      "Busca genuína por conhecimento",
      "Capacidade de ver múltiplas perspectivas",
      "Prudência nas decisões"
    ],
    
    challenges: [
      "Overthinking paralisante",
      "Dificuldade em agir sem certeza total",
      "Tendência ao perfeccionismo intelectual"
    ],
    
    morningMessage: "Hoje, confie mais na intuição e menos na análise. Você já sabe o suficiente.",
    eveningMessage: "Não é preciso entender tudo. Algumas coisas só precisam ser sentidas.",
    motivationalQuote: "A verdadeira sabedoria é saber que você não sabe tudo – e estar em paz com isso.",
    
    recommendedHabits: ["meditação", "leitura", "journaling", "silêncio"],
    idealFrequencies: ["963hz", "174hz"]
  },
  
  guerreira: {
    id: "guerreira",
    name: "A Guerreira",
    emoji: "⚔️",
    color: "#EF4444",
    gradient: "from-red-500 to-rose-600",
    
    description: "Você não nasceu para ser média. Há um fogo dentro de você que se recusa a apagar – você luta por seus sonhos, por quem ama, por justiça. Sua força move montanhas, mas às vezes te esgota. A batalha mais importante agora é aprender a descansar.",
    
    strengths: [
      "Determinação inabalável",
      "Coragem de enfrentar desafios",
      "Capacidade de inspirar outros",
      "Força sob pressão"
    ],
    
    challenges: [
      "Dificuldade em descansar",
      "Tendência a carregar tudo sozinha",
      "Culpa ao tirar tempo para si"
    ],
    
    morningMessage: "Hoje, lute por uma causa especial: você mesma.",
    eveningMessage: "Guerreiras também precisam baixar a espada. Descanse, você merece.",
    motivationalQuote: "A verdadeira força não está em nunca cair, mas em se levantar cada vez mais forte.",
    
    recommendedHabits: ["descanso intencional", "limites", "celebração", "movimento"],
    idealFrequencies: ["396hz", "417hz"]
  }
}

/**
 * Retorna o arquétipo da usuária
 */
export function getUserArchetype(): ArchetypeDefinition | null {
  if (typeof window === 'undefined') return null
  
  const archetypeId = localStorage.getItem('levia_archetype')
  if (!archetypeId) return null
  
  return ARCHETYPES[archetypeId] || null
}

/**
 * Retorna mensagem personalizada baseada no arquétipo e hora do dia
 */
export function getArchetypeMessage(): string {
  const archetype = getUserArchetype()
  if (!archetype) return getPersonalizedGreeting()
  
  const timeOfDay = getTimeOfDay()
  const userName = localStorage.getItem('levia_user_name') || 'linda'
  
  if (timeOfDay === 'morning' || timeOfDay === 'afternoon') {
    return `${userName}, ${archetype.morningMessage}`
  } else {
    return `${userName}, ${archetype.eveningMessage}`
  }
}

/**
 * Retorna diagnóstico completo do arquétipo (para exibir após quiz)
 */
export function getArchetypeDiagnosis(archetypeId: string): ArchetypeDefinition | null {
  return ARCHETYPES[archetypeId] || null
}


// ═══════════════════════════════════════════════════════════════════════════
// 🌈 GRADIENTES DINÂMICOS POR HORA
// ═══════════════════════════════════════════════════════════════════════════

export interface DynamicTheme {
  background: string
  card: string
  accent: string
  text: string
  textMuted: string
  border: string
  gradient: string
  glow: string
}

export const DYNAMIC_THEMES: Record<TimeOfDay, DynamicTheme> = {
  morning: {
    background: "bg-gradient-to-b from-amber-50 via-orange-50 to-rose-50 dark:from-slate-950 dark:via-amber-950/20 dark:to-slate-950",
    card: "bg-white/80 dark:bg-slate-900/80",
    accent: "text-amber-600 dark:text-amber-400",
    text: "text-slate-900 dark:text-white",
    textMuted: "text-slate-600 dark:text-slate-400",
    border: "border-amber-200 dark:border-amber-800",
    gradient: "from-amber-400 to-orange-500",
    glow: "shadow-amber-500/20"
  },
  afternoon: {
    background: "bg-gradient-to-b from-teal-50 via-cyan-50 to-blue-50 dark:from-slate-950 dark:via-teal-950/20 dark:to-slate-950",
    card: "bg-white/80 dark:bg-slate-900/80",
    accent: "text-teal-600 dark:text-teal-400",
    text: "text-slate-900 dark:text-white",
    textMuted: "text-slate-600 dark:text-slate-400",
    border: "border-teal-200 dark:border-teal-800",
    gradient: "from-teal-400 to-cyan-500",
    glow: "shadow-teal-500/20"
  },
  evening: {
    background: "bg-gradient-to-b from-violet-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-purple-950/20 dark:to-slate-950",
    card: "bg-white/80 dark:bg-slate-900/80",
    accent: "text-purple-600 dark:text-purple-400",
    text: "text-slate-900 dark:text-white",
    textMuted: "text-slate-600 dark:text-slate-400",
    border: "border-purple-200 dark:border-purple-800",
    gradient: "from-violet-400 to-purple-500",
    glow: "shadow-purple-500/20"
  },
  night: {
    background: "bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950",
    card: "bg-slate-800/80",
    accent: "text-indigo-400",
    text: "text-white",
    textMuted: "text-slate-400",
    border: "border-indigo-800",
    gradient: "from-indigo-500 to-blue-600",
    glow: "shadow-indigo-500/20"
  }
}

/**
 * Retorna tema dinâmico baseado na hora
 */
export function getDynamicTheme(): DynamicTheme {
  return DYNAMIC_THEMES[getTimeOfDay()]
}

/**
 * Retorna classes CSS para o background baseado na hora
 */
export function getDynamicBackground(): string {
  return getDynamicTheme().background
}

/**
 * Retorna gradiente baseado na hora
 */
export function getDynamicGradient(): string {
  return getDynamicTheme().gradient
}


export default BehaviorSystem
