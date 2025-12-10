/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🌙 COSMIC SYSTEM - Lévia Cosmic
 * Sistema de ciclo menstrual, fases da lua e astrologia
 * ═══════════════════════════════════════════════════════════════════════════
 */

// ═══════════════════════════════════════════════════════════════════════════
// 🌙 FASES DA LUA
// ═══════════════════════════════════════════════════════════════════════════

export interface MoonPhase {
  phase: "new" | "waxing_crescent" | "first_quarter" | "waxing_gibbous" | "full" | "waning_gibbous" | "last_quarter" | "waning_crescent"
  name: string
  emoji: string
  illumination: number // 0-100
  description: string
  energy: string
  rituals: string[]
}

const MOON_PHASES: Record<MoonPhase["phase"], Omit<MoonPhase, "phase" | "illumination">> = {
  new: {
    name: "Lua Nova",
    emoji: "🌑",
    description: "Momento de novos começos e intenções",
    energy: "Introspecção e planejamento",
    rituals: ["Definir intenções", "Journaling de metas", "Meditação silenciosa"]
  },
  waxing_crescent: {
    name: "Lua Crescente",
    emoji: "🌒",
    description: "Energia de crescimento e ação",
    energy: "Motivação e determinação",
    rituals: ["Dar primeiro passo em projetos", "Afirmações positivas", "Visualização"]
  },
  first_quarter: {
    name: "Quarto Crescente",
    emoji: "🌓",
    description: "Momento de decisões e comprometimento",
    energy: "Foco e persistência",
    rituals: ["Avaliar progresso", "Tomar decisões importantes", "Superar obstáculos"]
  },
  waxing_gibbous: {
    name: "Gibosa Crescente",
    emoji: "🌔",
    description: "Refinar e ajustar seus planos",
    energy: "Refinamento e paciência",
    rituals: ["Ajustar estratégias", "Praticar gratidão", "Preparar para colheita"]
  },
  full: {
    name: "Lua Cheia",
    emoji: "🌕",
    description: "Pico de energia e manifestação",
    energy: "Abundância e celebração",
    rituals: ["Celebrar conquistas", "Liberar o que não serve", "Banho de lua"]
  },
  waning_gibbous: {
    name: "Gibosa Minguante",
    emoji: "🌖",
    description: "Tempo de gratidão e compartilhar",
    energy: "Generosidade e sabedoria",
    rituals: ["Agradecer", "Ensinar outros", "Compartilhar conhecimento"]
  },
  last_quarter: {
    name: "Quarto Minguante",
    emoji: "🌗",
    description: "Momento de liberar e perdoar",
    energy: "Desapego e perdão",
    rituals: ["Liberar ressentimentos", "Limpar espaços", "Perdoar a si mesma"]
  },
  waning_crescent: {
    name: "Lua Balsâmica",
    emoji: "🌘",
    description: "Descanso e preparação para o novo ciclo",
    energy: "Recolhimento e cura",
    rituals: ["Descansar", "Sonhar", "Meditar profundamente"]
  }
}

/**
 * Calcula a fase da lua para uma data específica
 * Baseado no algoritmo de John Conway
 */
export function getMoonPhase(date: Date = new Date()): MoonPhase {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()

  // Algoritmo simplificado de fase lunar
  let c = 0
  let e = 0

  if (month < 3) {
    c = year - 1
    e = month + 12
  } else {
    c = year
    e = month
  }

  const jd = Math.floor(365.25 * c) + Math.floor(30.6 * (e + 1)) + day - 694039.09
  const phase = jd / 29.53058867

  const dayOfCycle = (phase - Math.floor(phase)) * 29.53058867
  const illumination = Math.round((1 - Math.cos(2 * Math.PI * dayOfCycle / 29.53058867)) * 50)

  let phaseName: MoonPhase["phase"]
  
  if (dayOfCycle < 1.85) phaseName = "new"
  else if (dayOfCycle < 7.38) phaseName = "waxing_crescent"
  else if (dayOfCycle < 9.23) phaseName = "first_quarter"
  else if (dayOfCycle < 14.77) phaseName = "waxing_gibbous"
  else if (dayOfCycle < 16.61) phaseName = "full"
  else if (dayOfCycle < 22.15) phaseName = "waning_gibbous"
  else if (dayOfCycle < 23.99) phaseName = "last_quarter"
  else phaseName = "waning_crescent"

  return {
    phase: phaseName,
    illumination,
    ...MOON_PHASES[phaseName]
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🩸 CICLO MENSTRUAL
// ═══════════════════════════════════════════════════════════════════════════

export interface CyclePhase {
  phase: "menstrual" | "follicular" | "ovulation" | "luteal"
  name: string
  emoji: string
  dayRange: string
  description: string
  energy: string
  tips: string[]
  mood: string
  selfCare: string[]
}

const CYCLE_PHASES: Record<CyclePhase["phase"], Omit<CyclePhase, "phase" | "dayRange">> = {
  menstrual: {
    name: "Menstruação",
    emoji: "🌑",
    description: "Fase de renovação e descanso",
    energy: "Baixa - momento de recolhimento",
    mood: "Introspectiva, sensível",
    tips: [
      "Descanse mais que o normal",
      "Evite exercícios intensos",
      "Acolha suas emoções"
    ],
    selfCare: [
      "Banho quente relaxante",
      "Chás calmantes",
      "Sono extra"
    ]
  },
  follicular: {
    name: "Fase Folicular",
    emoji: "🌒",
    description: "Energia crescendo, criatividade em alta",
    energy: "Crescente - momento de planejar",
    mood: "Otimista, criativa",
    tips: [
      "Comece novos projetos",
      "Faça brainstorms",
      "Socialize mais"
    ],
    selfCare: [
      "Exercícios moderados",
      "Alimentação leve",
      "Journaling criativo"
    ]
  },
  ovulation: {
    name: "Ovulação",
    emoji: "🌕",
    description: "Pico de energia e comunicação",
    energy: "Máxima - momento de brilhar",
    mood: "Confiante, sociável",
    tips: [
      "Agende reuniões importantes",
      "Exercite-se com intensidade",
      "Conecte-se com pessoas"
    ],
    selfCare: [
      "Treinos intensos",
      "Encontros sociais",
      "Autoexpressão"
    ]
  },
  luteal: {
    name: "Fase Lútea",
    emoji: "🌘",
    description: "Energia diminuindo, foco interno",
    energy: "Decrescente - momento de concluir",
    mood: "Focada, às vezes irritável",
    tips: [
      "Finalize projetos pendentes",
      "Organize seu espaço",
      "Cuide da alimentação"
    ],
    selfCare: [
      "Evitar cafeína excessiva",
      "Magnésio e vitamina B6",
      "Exercícios leves como yoga"
    ]
  }
}

export interface CycleData {
  lastPeriodStart: string // ISO date
  cycleLength: number // dias (padrão 28)
  periodLength: number // dias (padrão 5)
}

export interface CycleStatus {
  currentPhase: CyclePhase
  dayOfCycle: number
  daysUntilPeriod: number
  daysUntilOvulation: number
  fertileWindow: { start: number; end: number }
  nextPeriodDate: Date
  isOnPeriod: boolean
}

/**
 * Calcula o status atual do ciclo
 */
export function getCycleStatus(cycleData: CycleData): CycleStatus {
  const lastPeriod = new Date(cycleData.lastPeriodStart)
  const today = new Date()
  const cycleLength = cycleData.cycleLength || 28
  const periodLength = cycleData.periodLength || 5

  // Dias desde a última menstruação
  const daysSinceLastPeriod = Math.floor((today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24))
  
  // Dia atual do ciclo (1-indexed)
  const dayOfCycle = (daysSinceLastPeriod % cycleLength) + 1
  
  // Próxima menstruação
  const daysUntilPeriod = cycleLength - dayOfCycle + 1
  const nextPeriodDate = new Date(today.getTime() + daysUntilPeriod * 24 * 60 * 60 * 1000)
  
  // Ovulação (geralmente dia 14 em ciclo de 28)
  const ovulationDay = Math.round(cycleLength / 2)
  const daysUntilOvulation = ovulationDay - dayOfCycle
  
  // Janela fértil (5 dias antes até 1 dia depois da ovulação)
  const fertileWindow = {
    start: ovulationDay - 5,
    end: ovulationDay + 1
  }
  
  // Está menstruada?
  const isOnPeriod = dayOfCycle <= periodLength
  
  // Determinar fase atual
  let phase: CyclePhase["phase"]
  let dayRange: string
  
  if (dayOfCycle <= periodLength) {
    phase = "menstrual"
    dayRange = `Dias 1-${periodLength}`
  } else if (dayOfCycle <= ovulationDay - 3) {
    phase = "follicular"
    dayRange = `Dias ${periodLength + 1}-${ovulationDay - 3}`
  } else if (dayOfCycle <= ovulationDay + 1) {
    phase = "ovulation"
    dayRange = `Dias ${ovulationDay - 2}-${ovulationDay + 1}`
  } else {
    phase = "luteal"
    dayRange = `Dias ${ovulationDay + 2}-${cycleLength}`
  }
  
  return {
    currentPhase: {
      phase,
      dayRange,
      ...CYCLE_PHASES[phase]
    },
    dayOfCycle,
    daysUntilPeriod: daysUntilPeriod > 0 ? daysUntilPeriod : cycleLength + daysUntilPeriod,
    daysUntilOvulation: daysUntilOvulation > 0 ? daysUntilOvulation : cycleLength + daysUntilOvulation,
    fertileWindow,
    nextPeriodDate,
    isOnPeriod
  }
}

/**
 * Gera calendário do ciclo para o mês
 */
export function getCycleCalendar(cycleData: CycleData, month: Date = new Date()): Array<{
  date: Date
  dayOfCycle: number
  phase: CyclePhase["phase"]
  isToday: boolean
  isPeriod: boolean
  isFertile: boolean
  isOvulation: boolean
}> {
  const calendar: ReturnType<typeof getCycleCalendar> = []
  const year = month.getFullYear()
  const monthNum = month.getMonth()
  const today = new Date()
  
  const firstDay = new Date(year, monthNum, 1)
  const lastDay = new Date(year, monthNum + 1, 0)
  
  const lastPeriod = new Date(cycleData.lastPeriodStart)
  const cycleLength = cycleData.cycleLength || 28
  const periodLength = cycleData.periodLength || 5
  const ovulationDay = Math.round(cycleLength / 2)
  
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, monthNum, d)
    const daysSinceLastPeriod = Math.floor((date.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24))
    const dayOfCycle = ((daysSinceLastPeriod % cycleLength) + cycleLength) % cycleLength + 1
    
    let phase: CyclePhase["phase"]
    if (dayOfCycle <= periodLength) phase = "menstrual"
    else if (dayOfCycle <= ovulationDay - 3) phase = "follicular"
    else if (dayOfCycle <= ovulationDay + 1) phase = "ovulation"
    else phase = "luteal"
    
    calendar.push({
      date,
      dayOfCycle,
      phase,
      isToday: date.toDateString() === today.toDateString(),
      isPeriod: dayOfCycle <= periodLength,
      isFertile: dayOfCycle >= ovulationDay - 5 && dayOfCycle <= ovulationDay + 1,
      isOvulation: dayOfCycle === ovulationDay
    })
  }
  
  return calendar
}

// ═══════════════════════════════════════════════════════════════════════════
// ♈ SIGNOS DO ZODÍACO
// ═══════════════════════════════════════════════════════════════════════════

export interface ZodiacSign {
  sign: string
  name: string
  emoji: string
  element: "fire" | "earth" | "air" | "water"
  elementName: string
  dateRange: string
  traits: string[]
  strengths: string[]
  challenges: string[]
}

const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    sign: "aries",
    name: "Áries",
    emoji: "♈",
    element: "fire",
    elementName: "Fogo",
    dateRange: "21/03 - 19/04",
    traits: ["Corajosa", "Determinada", "Independente"],
    strengths: ["Liderança", "Iniciativa", "Energia"],
    challenges: ["Impaciência", "Impulsividade"]
  },
  {
    sign: "taurus",
    name: "Touro",
    emoji: "♉",
    element: "earth",
    elementName: "Terra",
    dateRange: "20/04 - 20/05",
    traits: ["Estável", "Sensual", "Persistente"],
    strengths: ["Determinação", "Praticidade", "Lealdade"],
    challenges: ["Teimosia", "Resistência a mudanças"]
  },
  {
    sign: "gemini",
    name: "Gêmeos",
    emoji: "♊",
    element: "air",
    elementName: "Ar",
    dateRange: "21/05 - 20/06",
    traits: ["Comunicativa", "Versátil", "Curiosa"],
    strengths: ["Adaptabilidade", "Inteligência", "Sociabilidade"],
    challenges: ["Inconsistência", "Superficialidade"]
  },
  {
    sign: "cancer",
    name: "Câncer",
    emoji: "♋",
    element: "water",
    elementName: "Água",
    dateRange: "21/06 - 22/07",
    traits: ["Protetora", "Intuitiva", "Emocional"],
    strengths: ["Empatia", "Cuidado", "Memória"],
    challenges: ["Sensibilidade excessiva", "Apego ao passado"]
  },
  {
    sign: "leo",
    name: "Leão",
    emoji: "♌",
    element: "fire",
    elementName: "Fogo",
    dateRange: "23/07 - 22/08",
    traits: ["Carismática", "Generosa", "Criativa"],
    strengths: ["Liderança", "Confiança", "Calor humano"],
    challenges: ["Orgulho", "Necessidade de atenção"]
  },
  {
    sign: "virgo",
    name: "Virgem",
    emoji: "♍",
    element: "earth",
    elementName: "Terra",
    dateRange: "23/08 - 22/09",
    traits: ["Analítica", "Prática", "Detalhista"],
    strengths: ["Organização", "Dedicação", "Precisão"],
    challenges: ["Autocrítica", "Perfeccionismo"]
  },
  {
    sign: "libra",
    name: "Libra",
    emoji: "♎",
    element: "air",
    elementName: "Ar",
    dateRange: "23/09 - 22/10",
    traits: ["Diplomática", "Harmoniosa", "Justa"],
    strengths: ["Equilíbrio", "Charme", "Cooperação"],
    challenges: ["Indecisão", "Evitar conflitos"]
  },
  {
    sign: "scorpio",
    name: "Escorpião",
    emoji: "♏",
    element: "water",
    elementName: "Água",
    dateRange: "23/10 - 21/11",
    traits: ["Intensa", "Misteriosa", "Transformadora"],
    strengths: ["Profundidade", "Determinação", "Intuição"],
    challenges: ["Ciúme", "Intensidade excessiva"]
  },
  {
    sign: "sagittarius",
    name: "Sagitário",
    emoji: "♐",
    element: "fire",
    elementName: "Fogo",
    dateRange: "22/11 - 21/12",
    traits: ["Aventureira", "Otimista", "Filosófica"],
    strengths: ["Entusiasmo", "Honestidade", "Visão"],
    challenges: ["Inquietude", "Falta de tato"]
  },
  {
    sign: "capricorn",
    name: "Capricórnio",
    emoji: "♑",
    element: "earth",
    elementName: "Terra",
    dateRange: "22/12 - 19/01",
    traits: ["Ambiciosa", "Disciplinada", "Responsável"],
    strengths: ["Persistência", "Praticidade", "Maturidade"],
    challenges: ["Rigidez", "Workaholic"]
  },
  {
    sign: "aquarius",
    name: "Aquário",
    emoji: "♒",
    element: "air",
    elementName: "Ar",
    dateRange: "20/01 - 18/02",
    traits: ["Inovadora", "Independente", "Humanitária"],
    strengths: ["Originalidade", "Visão de futuro", "Amizade"],
    challenges: ["Distanciamento emocional", "Rebeldia"]
  },
  {
    sign: "pisces",
    name: "Peixes",
    emoji: "♓",
    element: "water",
    elementName: "Água",
    dateRange: "19/02 - 20/03",
    traits: ["Sonhadora", "Compassiva", "Artística"],
    strengths: ["Intuição", "Criatividade", "Empatia"],
    challenges: ["Escapismo", "Sensibilidade excessiva"]
  }
]

/**
 * Retorna o signo baseado na data de nascimento
 */
export function getZodiacSign(birthDate: Date): ZodiacSign {
  const month = birthDate.getMonth() + 1
  const day = birthDate.getDate()
  
  const dates = [
    { month: 3, day: 21, sign: "aries" },
    { month: 4, day: 20, sign: "taurus" },
    { month: 5, day: 21, sign: "gemini" },
    { month: 6, day: 21, sign: "cancer" },
    { month: 7, day: 23, sign: "leo" },
    { month: 8, day: 23, sign: "virgo" },
    { month: 9, day: 23, sign: "libra" },
    { month: 10, day: 23, sign: "scorpio" },
    { month: 11, day: 22, sign: "sagittarius" },
    { month: 12, day: 22, sign: "capricorn" },
    { month: 1, day: 20, sign: "aquarius" },
    { month: 2, day: 19, sign: "pisces" },
    { month: 3, day: 21, sign: "aries" } // Loop
  ]
  
  for (let i = 0; i < dates.length - 1; i++) {
    const current = dates[i]
    const next = dates[i + 1]
    
    if (
      (month === current.month && day >= current.day) ||
      (month === next.month && day < next.day) ||
      (current.month > next.month && (month === current.month && day >= current.day || month === next.month && day < next.day))
    ) {
      return ZODIAC_SIGNS.find(s => s.sign === current.sign)!
    }
  }
  
  // Fallback para Peixes se não encontrar
  return ZODIAC_SIGNS.find(s => s.sign === "pisces")!
}

/**
 * Busca horóscopo do dia via API
 */
export async function getDailyHoroscope(sign: string): Promise<{
  description: string
  mood: string
  lucky_number: string
  lucky_time: string
  compatibility: string
} | null> {
  try {
    // Usando Aztro API (grátis)
    const response = await fetch(`https://aztro.sameerkumar.website/?sign=${sign}&day=today`, {
      method: 'POST'
    })
    
    if (!response.ok) {
      throw new Error('API error')
    }
    
    return await response.json()
  } catch {
    // Fallback com horóscopo genérico
    return {
      description: "Hoje é um dia para se conectar com sua intuição. Confie nos seus instintos e permita-se fluir com as energias do universo.",
      mood: "Reflexivo",
      lucky_number: String(Math.floor(Math.random() * 100)),
      lucky_time: `${Math.floor(Math.random() * 12) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      compatibility: ZODIAC_SIGNS[Math.floor(Math.random() * 12)].name
    }
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🔮 COSMIC STORAGE
// ═══════════════════════════════════════════════════════════════════════════

export interface CosmicProfile {
  birthDate: string // ISO date
  cycleData?: CycleData
  preferences: {
    showHoroscope: boolean
    showMoonPhase: boolean
    showCycle: boolean
  }
  lastHoroscopeRead?: string // ISO date
}

export function saveCosmicProfile(profile: CosmicProfile) {
  if (typeof window === 'undefined') return
  localStorage.setItem('levia_cosmic_profile', JSON.stringify(profile))
}

export function loadCosmicProfile(): CosmicProfile | null {
  if (typeof window === 'undefined') return null
  const data = localStorage.getItem('levia_cosmic_profile')
  return data ? JSON.parse(data) : null
}

export function hasCosmicAccess(): boolean {
  if (typeof window === 'undefined') return false
  // Verifica se tem acesso ao Lévia Cosmic
  const userData = localStorage.getItem('levia_user_data')
  if (userData) {
    const parsed = JSON.parse(userData)
    return parsed.cosmicAccess === true || parsed.isPremium === true // Para testes, premium também tem acesso
  }
  return false
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌟 CONTEXTO PARA LEV.IA
// ═══════════════════════════════════════════════════════════════════════════

export function generateCosmicContext(): string {
  const profile = loadCosmicProfile()
  if (!profile) return ""
  
  const parts: string[] = []
  parts.push("\n\n## 🌙 CONTEXTO CÓSMICO DA USUÁRIA:")
  
  // Signo
  if (profile.birthDate) {
    const sign = getZodiacSign(new Date(profile.birthDate))
    parts.push(`**Signo**: ${sign.name} ${sign.emoji} (Elemento: ${sign.elementName})`)
  }
  
  // Fase da lua
  const moon = getMoonPhase()
  parts.push(`**Lua atual**: ${moon.name} ${moon.emoji} - ${moon.energy}`)
  
  // Ciclo menstrual
  if (profile.cycleData) {
    const cycle = getCycleStatus(profile.cycleData)
    parts.push(`**Ciclo menstrual**: ${cycle.currentPhase.name} (Dia ${cycle.dayOfCycle})`)
    parts.push(`- Energia: ${cycle.currentPhase.energy}`)
    parts.push(`- Humor esperado: ${cycle.currentPhase.mood}`)
    
    if (cycle.isOnPeriod) {
      parts.push(`⚠️ Ela está menstruada - seja especialmente acolhedora e sugira descanso`)
    }
    
    if (cycle.daysUntilPeriod <= 3 && cycle.daysUntilPeriod > 0) {
      parts.push(`⚠️ TPM provável - ${cycle.daysUntilPeriod} dias para menstruação`)
    }
  }
  
  parts.push("\nUse essas informações para personalizar seu tom e sugestões.")
  
  return parts.join("\n")
}

// Exportar signos para uso externo
export { ZODIAC_SIGNS }
