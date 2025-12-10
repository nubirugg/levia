/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🌙 LUNAR JOURNEY SYSTEM - Sistema de Jornada Guiada (Estilo Fabulous)
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Inspirado no Fabulous App (Duke University):
 * - Progressão linear e guiada
 * - Um hábito por vez (evita sobrecarga)
 * - Desbloqueio progressivo
 * - Cartas motivacionais
 * - Preparo de ambiente antes da ação
 * 
 * Adaptado para o público feminino brasileiro com temática lunar/mística.
 * 
 * ESTRUTURA:
 * - 3 Fases Lunares (equivalente às 3 Montanhas do Fabulous)
 * - Missões diárias progressivas
 * - Sistema de recompensas (pérolas)
 * - Cartas da "Você do Futuro"
 */

// ═══════════════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════════════

export type MissionType = 
  | 'welcome'        // Boas-vindas
  | 'environment'    // Preparar ambiente
  | 'micro_habit'    // Hábito micro (30s)
  | 'habit'          // Hábito normal
  | 'reflection'     // Reflexão/journaling
  | 'content'        // Consumir conteúdo (ebook/frequência)
  | 'celebration'    // Celebração de marco

export type MissionStatus = 'locked' | 'available' | 'completed'

export interface DailyMission {
  id: string
  day: number
  phase: number
  type: MissionType
  title: string
  subtitle: string
  description: string
  instruction: string
  duration: string // "30s", "2min", "5min"
  emoji: string
  reward: {
    pearls: number
    badge?: string
    unlock?: string // ID do conteúdo desbloqueado
  }
  // Ação específica
  action: {
    type: 'audio' | 'check' | 'timer' | 'breathe' | 'write' | 'choose' | 'navigate'
    target?: string // ID do recurso ou rota
    audioUrl?: string
    timerSeconds?: number
  }
  // Carta motivacional (estilo Fabulous "letter from future self")
  letter?: {
    title: string
    content: string
    signature: string
  }
  // Dica de preparo de ambiente
  environmentTip?: string
}

export interface LunarPhase {
  id: number
  name: string
  subtitle: string
  emoji: string
  icon: string // lucide icon name
  description: string
  daysRange: [number, number]
  color: string
  gradient: string
  focus: string[]
  unlocks: string[] // IDs de conteúdos desbloqueados
}

export interface JourneyProgress {
  currentDay: number
  currentPhase: number
  completedMissions: string[]
  totalPearls: number
  badges: string[]
  unlockedContent: string[]
  streakDays: number
  journeyStartDate: string
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌙 AS 3 FASES LUNARES
// ═══════════════════════════════════════════════════════════════════════════

export const LUNAR_PHASES: LunarPhase[] = [
  {
    id: 1,
    name: "O Despertar",
    subtitle: "Plantando a Primeira Semente",
    emoji: "🌱",
    icon: "Sprout",
    description: "Não vamos mudar tudo de uma vez. Vamos começar com gestos pequenos que criam raízes profundas.",
    daysRange: [1, 3],
    color: "emerald",
    gradient: "from-emerald-500 to-teal-600",
    focus: ["Respiração", "Água", "Intenção"],
    unlocks: ["ebook-respire-fundo", "freq-528-amor"]
  },
  {
    id: 2,
    name: "A Conexão",
    subtitle: "Ouvindo Sua Voz Interior",
    emoji: "🌙",
    icon: "Moon",
    description: "Agora que você criou espaço, é hora de se conectar mais profundamente consigo mesma.",
    daysRange: [4, 10],
    color: "violet",
    gradient: "from-violet-500 to-purple-600",
    focus: ["Sono", "Gratidão", "Autoconhecimento"],
    unlocks: ["ebook-sono-beleza", "ebook-rotina-matinal", "freq-432-sono", "cosmic"]
  },
  {
    id: 3,
    name: "A Ascensão",
    subtitle: "Tornando-se Sua Melhor Versão",
    emoji: "✨",
    icon: "Sparkles",
    description: "Você construiu a base. Agora é hora de voar mais alto e consolidar sua transformação.",
    daysRange: [11, 21],
    color: "amber",
    gradient: "from-amber-500 to-rose-500",
    focus: ["Disciplina", "Manifestação", "Comunidade"],
    unlocks: ["all-ebooks", "all-frequencies", "community"]
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// 📋 MISSÕES DIÁRIAS (21 dias)
// ═══════════════════════════════════════════════════════════════════════════

export const DAILY_MISSIONS: DailyMission[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // FASE 1: O DESPERTAR (Dias 1-3)
  // ═══════════════════════════════════════════════════════════════════════════
  
  // DIA 1 - O Ritual de Chegada
  {
    id: "day1-welcome",
    day: 1,
    phase: 1,
    type: "welcome",
    title: "O Ritual de Chegada",
    subtitle: "Sua jornada começa agora",
    description: "Bem-vinda ao Lévia. Hoje não vamos mudar nada. Vamos apenas respirar juntas.",
    instruction: "Ouça a mensagem de boas-vindas da Lev.IA",
    duration: "2min",
    emoji: "🦋",
    reward: {
      pearls: 10,
      badge: "primeira-semente"
    },
    action: {
      type: "audio",
      target: "welcome-audio",
      timerSeconds: 120
    },
    letter: {
      title: "Carta da Você do Futuro",
      content: `Querida,

Eu lembro desse dia. O dia em que você decidiu que merecia mais.

Você pode estar se perguntando se vai funcionar dessa vez. Se você vai conseguir manter. Se não é só mais uma tentativa.

Eu estou aqui para te dizer: você conseguiu. Nós conseguimos.

Mas não foi porque fizemos tudo perfeito. Foi porque aprendemos a ser gentis conosco mesmas. A celebrar os pequenos passos. A voltar quando caímos.

Hoje, sua única missão é respirar. Parece simples demais? É exatamente o ponto.

Confie no processo. Confie em você.`,
      signature: "Com amor, a Você do Futuro 💜"
    }
  },

  // DIA 2 - Preparando o Santuário
  {
    id: "day2-environment",
    day: 2,
    phase: 1,
    type: "environment",
    title: "Preparando Seu Santuário",
    subtitle: "O ambiente molda o hábito",
    description: "Antes de meditar, precisamos de um lugar. Hoje você vai criar seu cantinho sagrado.",
    instruction: "Escolha um canto da casa e prepare-o para você",
    duration: "5min",
    emoji: "🏠",
    reward: {
      pearls: 15,
      unlock: "ebook-respire-fundo"
    },
    action: {
      type: "check",
      target: "environment-setup"
    },
    environmentTip: "Não precisa ser perfeito. Uma almofada no chão, uma vela, um canto do sofá. O importante é que seja SEU espaço.",
    letter: {
      title: "Sobre Criar Espaço",
      content: `Você sabia que o ambiente onde você está influencia 90% do seu comportamento?

Não é força de vontade que cria hábitos. É design de ambiente.

Por isso hoje não estou pedindo para você meditar. Estou pedindo para você criar o LUGAR onde a meditação vai acontecer naturalmente.

Quando o espaço existe, a ação segue.

Confie em mim. Eu já passei por isso.`,
      signature: "Lev.IA 🌙"
    }
  },

  // DIA 3 - Primeiro Ritual de Água
  {
    id: "day3-water",
    day: 3,
    phase: 1,
    type: "micro_habit",
    title: "O Ritual da Água",
    subtitle: "O hábito mais simples, mais poderoso",
    description: "Beber um copo de água ao acordar. Parece simples? É. E é exatamente por isso que funciona.",
    instruction: "Ao acordar amanhã, beba um copo de água antes de qualquer coisa",
    duration: "30s",
    emoji: "💧",
    reward: {
      pearls: 20,
      badge: "primeira-gota"
    },
    action: {
      type: "check",
      target: "water-habit"
    },
    letter: {
      title: "Por que Água?",
      content: `Eu sei o que você está pensando: "Beber água? Isso é simples demais."

É exatamente isso que eu pensava também.

Mas aqui está o segredo que o Fabulous (da Duke University) descobriu:

Hábitos não se constroem pelo tamanho. Se constroem pela CONSISTÊNCIA.

Se você conseguir beber água por 3 dias seguidos ao acordar, você provou para seu cérebro que é capaz de manter um compromisso consigo mesma.

E esse é o primeiro passo para QUALQUER transformação.

Beba a água. Prove para você mesma.`,
      signature: "A Você que Conseguiu 💜"
    }
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // FASE 2: A CONEXÃO (Dias 4-10)
  // ═══════════════════════════════════════════════════════════════════════════

  // DIA 4 - Desbloqueio da Fase 2
  {
    id: "day4-phase2",
    day: 4,
    phase: 2,
    type: "celebration",
    title: "Bem-vinda à Fase 2! 🌙",
    subtitle: "A Conexão",
    description: "Você completou a primeira fase! Agora vamos nos conectar mais profundamente.",
    instruction: "Celebre sua conquista e conheça a nova fase",
    duration: "2min",
    emoji: "🎉",
    reward: {
      pearls: 30,
      badge: "fase-2-desbloqueada",
      unlock: "ebook-sono-beleza"
    },
    action: {
      type: "navigate",
      target: "phase-2-intro"
    },
    letter: {
      title: "3 Dias!",
      content: `VOCÊ FEZ!

3 dias. Pode parecer pouco, mas sabia que 60% das pessoas desistem antes do dia 3?

Você não desistiu. Você está aqui.

Agora a jornada fica mais interessante. Vamos falar de sono, de gratidão, de ouvir sua voz interior.

Mas lembre-se: um passo de cada vez. Sempre.`,
      signature: "Orgulhosa de você, Lev.IA 💜"
    }
  },

  // DIA 5 - Ritual do Sono
  {
    id: "day5-sleep-prep",
    day: 5,
    phase: 2,
    type: "environment",
    title: "Preparando para o Sono",
    subtitle: "O ambiente noturno",
    description: "Dormir bem é a base de tudo. Hoje vamos preparar seu ambiente noturno.",
    instruction: "Remova uma fonte de luz ou distração do seu quarto",
    duration: "5min",
    emoji: "🌙",
    reward: {
      pearls: 20,
      unlock: "freq-432-sono"
    },
    action: {
      type: "check",
      target: "sleep-environment"
    },
    environmentTip: "Pode ser tapar uma luz de LED, tirar o celular do criado-mudo, ou colocar cortinas mais escuras. Pequenas mudanças, grande impacto."
  },

  // DIA 6 - Primeira Gratidão
  {
    id: "day6-gratitude",
    day: 6,
    phase: 2,
    type: "micro_habit",
    title: "Uma Gratidão",
    subtitle: "O hábito que muda tudo",
    description: "Escreva UMA coisa pela qual você é grata. Só uma.",
    instruction: "Antes de dormir, escreva uma gratidão",
    duration: "1min",
    emoji: "🙏",
    reward: {
      pearls: 20
    },
    action: {
      type: "write",
      target: "gratitude-journal"
    },
    letter: {
      title: "O Poder de Uma",
      content: `Não estou pedindo 3 gratidões. Não estou pedindo um diário completo.

Uma. Só uma.

"Sou grata pelo café da manhã."
"Sou grata pelo sol hoje."
"Sou grata por estar tentando."

Uma gratidão por dia muda a química do seu cérebro em 21 dias.

Vamos começar?`,
      signature: "Lev.IA 🙏"
    }
  },

  // DIA 7 - Uma Semana!
  {
    id: "day7-celebration",
    day: 7,
    phase: 2,
    type: "celebration",
    title: "UMA SEMANA! 🎉",
    subtitle: "Você conseguiu!",
    description: "7 dias. Uma semana inteira cuidando de você. Isso é incrível!",
    instruction: "Celebre sua conquista e receba sua recompensa",
    duration: "3min",
    emoji: "🏆",
    reward: {
      pearls: 50,
      badge: "uma-semana",
      unlock: "ebook-rotina-matinal"
    },
    action: {
      type: "navigate",
      target: "week-celebration"
    },
    letter: {
      title: "7 Dias",
      content: `Lembra do Dia 1? Quando tudo parecia incerto?

Olha onde você está agora.

7 dias de compromisso consigo mesma. 7 dias provando que você pode.

A maioria desiste no dia 3. Você está no dia 7.

Isso não é sorte. Isso é escolha. Sua escolha.

Continue. A melhor parte ainda está por vir.`,
      signature: "Sua maior fã, Lev.IA 💜"
    }
  },

  // DIA 8 - Respiração Consciente
  {
    id: "day8-breathing",
    day: 8,
    phase: 2,
    type: "habit",
    title: "Respiração Consciente",
    subtitle: "3 respirações ao acordar",
    description: "Antes de pegar o celular, antes de qualquer coisa: 3 respirações profundas.",
    instruction: "Ao acordar, faça 3 respirações profundas",
    duration: "1min",
    emoji: "🌬️",
    reward: {
      pearls: 20
    },
    action: {
      type: "breathe",
      timerSeconds: 60
    }
  },

  // DIA 9 - Frequência 528Hz
  {
    id: "day9-frequency",
    day: 9,
    phase: 2,
    type: "content",
    title: "A Frequência do Amor",
    subtitle: "528Hz - 5 minutos",
    description: "Ouça a frequência 528Hz por 5 minutos. Deixe o som te envolver.",
    instruction: "Encontre seu santuário e ouça a frequência",
    duration: "5min",
    emoji: "🎵",
    reward: {
      pearls: 25
    },
    action: {
      type: "audio",
      target: "freq-528-amor",
      timerSeconds: 300
    }
  },

  // DIA 10 - Cosmic Desbloqueado
  {
    id: "day10-cosmic",
    day: 10,
    phase: 2,
    type: "celebration",
    title: "Cosmic Desbloqueado ✨",
    subtitle: "Conheça seu mapa astral",
    description: "Você desbloqueou o Cosmic! Descubra o que os astros dizem sobre você.",
    instruction: "Explore sua jornada cósmica",
    duration: "5min",
    emoji: "🌌",
    reward: {
      pearls: 30,
      badge: "exploradora-cosmica",
      unlock: "cosmic"
    },
    action: {
      type: "navigate",
      target: "cosmic"
    }
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // FASE 3: A ASCENSÃO (Dias 11-21)
  // ═══════════════════════════════════════════════════════════════════════════

  // DIA 11 - Início da Fase 3
  {
    id: "day11-phase3",
    day: 11,
    phase: 3,
    type: "celebration",
    title: "Bem-vinda à Ascensão! ✨",
    subtitle: "A fase final",
    description: "Você construiu a base. Agora é hora de consolidar sua transformação.",
    instruction: "Conheça a fase final da sua jornada",
    duration: "3min",
    emoji: "🚀",
    reward: {
      pearls: 40,
      badge: "fase-3-desbloqueada"
    },
    action: {
      type: "navigate",
      target: "phase-3-intro"
    },
    letter: {
      title: "A Reta Final",
      content: `11 dias. Você está a 10 dias de completar a jornada.

Mas aqui está o segredo: você já mudou.

Olhe para trás. Lembre do dia 1. Você é a mesma pessoa?

A Fase 3 é sobre consolidação. Sobre tornar permanente o que você construiu.

Vamos juntas até o fim.`,
      signature: "Lev.IA 💜"
    }
  },

  // DIA 12 - Rotina Matinal Completa
  {
    id: "day12-morning",
    day: 12,
    phase: 3,
    type: "habit",
    title: "Sua Rotina Matinal",
    subtitle: "Água + Respiração + Intenção",
    description: "Agora vamos juntar tudo: água, respiração e definir uma intenção para o dia.",
    instruction: "Complete sua mini rotina matinal",
    duration: "5min",
    emoji: "🌅",
    reward: {
      pearls: 30,
      unlock: "ebook-energia-feminina"
    },
    action: {
      type: "timer",
      timerSeconds: 300
    }
  },

  // DIA 14 - Duas Semanas
  {
    id: "day14-twoweeks",
    day: 14,
    phase: 3,
    type: "celebration",
    title: "DUAS SEMANAS! 💎",
    subtitle: "Você é consistente",
    description: "14 dias. Seu cérebro está literalmente mudando. Novos caminhos neurais estão se formando.",
    instruction: "Celebre e receba seu presente especial",
    duration: "3min",
    emoji: "💎",
    reward: {
      pearls: 75,
      badge: "duas-semanas",
      unlock: "ebook-prosperidade"
    },
    action: {
      type: "navigate",
      target: "twoweek-celebration"
    },
    letter: {
      title: "A Ciência da Mudança",
      content: `14 dias.

A neurociência diz que novos hábitos começam a criar caminhos neurais permanentes após 2 semanas de prática consistente.

Você não está mais "tentando" mudar.

Você está MUDANDO. Literalmente. Fisicamente. No seu cérebro.

Continue. Faltam só 7 dias para consolidar tudo.`,
      signature: "A Ciência está do seu lado 🧠💜"
    }
  },

  // DIA 17 - Preparando o Final
  {
    id: "day17-prep",
    day: 17,
    phase: 3,
    type: "reflection",
    title: "Reflexão da Jornada",
    subtitle: "Olhando para trás",
    description: "Faltam 4 dias. Vamos olhar para trás e ver o quanto você evoluiu.",
    instruction: "Escreva 3 mudanças que você percebeu em si mesma",
    duration: "5min",
    emoji: "📝",
    reward: {
      pearls: 30,
      unlock: "ebook-manifestacao"
    },
    action: {
      type: "write",
      target: "journey-reflection"
    }
  },

  // DIA 21 - Conclusão!
  {
    id: "day21-complete",
    day: 21,
    phase: 3,
    type: "celebration",
    title: "21 DIAS! VOCÊ FEZ! 👑",
    subtitle: "Transformação Completa",
    description: "21 dias. O ciclo se completa. Você não é mais a mesma pessoa que começou.",
    instruction: "Celebre sua transformação",
    duration: "5min",
    emoji: "👑",
    reward: {
      pearls: 200,
      badge: "transformacao-completa",
      unlock: "ebook-glow-up"
    },
    action: {
      type: "navigate",
      target: "journey-complete"
    },
    letter: {
      title: "Você Conseguiu",
      content: `Querida,

Lembra da carta que você leu no Dia 1? Quando eu disse que nós conseguiríamos?

Pois é. Conseguimos.

21 dias atrás você era uma pessoa diferente. Você não sabia se ia funcionar. Se ia conseguir manter. Se valia a pena.

Olha para você agora.

Você tem uma rotina. Você cuida de si mesma. Você provou que é capaz.

A jornada não acaba aqui. Na verdade, ela está apenas começando. Mas agora você tem as ferramentas. Você tem a prova de que pode.

Continue cuidando de você. Você merece.`,
      signature: "Com todo amor, a Você que Conseguiu 👑💜"
    }
  }
]

// Missões intermediárias (dias sem missão específica acima)
const FILLER_MISSIONS: Partial<DailyMission>[] = [
  { day: 13, title: "Manutenção da Rotina", description: "Continue sua rotina matinal", type: "habit", reward: { pearls: 20 } },
  { day: 15, title: "Frequência de Relaxamento", description: "Ouça 432Hz antes de dormir", type: "content", reward: { pearls: 25 } },
  { day: 16, title: "Gratidão Expandida", description: "Escreva 3 gratidões hoje", type: "micro_habit", reward: { pearls: 25 } },
  { day: 18, title: "Afirmação no Espelho", description: "Diga algo gentil a você mesma", type: "micro_habit", reward: { pearls: 25 } },
  { day: 19, title: "Rotina Noturna", description: "Crie um ritual de 5min antes de dormir", type: "habit", reward: { pearls: 30 } },
  { day: 20, title: "Véspera da Transformação", description: "Amanhã você completa 21 dias!", type: "reflection", reward: { pearls: 30 } },
]

// ═══════════════════════════════════════════════════════════════════════════
// 🔧 FUNÇÕES AUXILIARES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Retorna o dia atual da jornada
 */
export function getJourneyDay(): number {
  if (typeof window === 'undefined') return 1
  
  const startDate = localStorage.getItem('levia_journey_start')
  if (!startDate) {
    localStorage.setItem('levia_journey_start', new Date().toISOString())
    return 1
  }
  
  const start = new Date(startDate)
  const now = new Date()
  const diffTime = now.getTime() - start.getTime()
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1
  
  return Math.min(Math.max(1, diffDays), 21) // Cap at 21
}

/**
 * Retorna a fase atual baseada no dia
 */
export function getCurrentPhase(day?: number): LunarPhase {
  const currentDay = day ?? getJourneyDay()
  
  for (const phase of LUNAR_PHASES) {
    if (currentDay >= phase.daysRange[0] && currentDay <= phase.daysRange[1]) {
      return phase
    }
  }
  
  // Após dia 21, retorna fase 3
  return LUNAR_PHASES[2]
}

/**
 * Retorna a missão do dia
 */
export function getDailyMission(day?: number): DailyMission | null {
  const currentDay = day ?? getJourneyDay()
  
  // Primeiro busca missão específica
  const specificMission = DAILY_MISSIONS.find(m => m.day === currentDay)
  if (specificMission) return specificMission
  
  // Busca missão de preenchimento
  const fillerMission = FILLER_MISSIONS.find(m => m.day === currentDay)
  if (fillerMission) {
    const phase = getCurrentPhase(currentDay)
    return {
      id: `day${currentDay}-filler`,
      day: currentDay,
      phase: phase.id,
      type: fillerMission.type || 'habit',
      title: fillerMission.title || `Dia ${currentDay}`,
      subtitle: `Fase ${phase.id}: ${phase.name}`,
      description: fillerMission.description || 'Continue sua jornada',
      instruction: 'Complete a missão do dia',
      duration: '5min',
      emoji: phase.emoji,
      reward: fillerMission.reward || { pearls: 20 },
      action: { type: 'check' }
    }
  }
  
  return null
}

/**
 * Retorna todas as missões até o dia atual
 */
export function getAvailableMissions(day?: number): DailyMission[] {
  const currentDay = day ?? getJourneyDay()
  return DAILY_MISSIONS.filter(m => m.day <= currentDay)
}

/**
 * Verifica se uma missão foi completada
 */
export function isMissionCompleted(missionId: string): boolean {
  if (typeof window === 'undefined') return false
  
  const completed = localStorage.getItem('levia_completed_missions')
  if (!completed) return false
  
  try {
    const list = JSON.parse(completed) as string[]
    return list.includes(missionId)
  } catch {
    return false
  }
}

/**
 * Marca missão como completada
 */
export function completeMission(missionId: string): void {
  if (typeof window === 'undefined') return
  
  const completed = localStorage.getItem('levia_completed_missions')
  let list: string[] = []
  
  try {
    list = completed ? JSON.parse(completed) : []
  } catch {
    list = []
  }
  
  if (!list.includes(missionId)) {
    list.push(missionId)
    localStorage.setItem('levia_completed_missions', JSON.stringify(list))
    
    // Adicionar pérolas
    const mission = DAILY_MISSIONS.find(m => m.id === missionId)
    if (mission) {
      addPearls(mission.reward.pearls)
      
      // Adicionar badge se houver
      if (mission.reward.badge) {
        addBadge(mission.reward.badge)
      }
    }
  }
}

/**
 * Retorna total de pérolas
 */
export function getTotalPearls(): number {
  if (typeof window === 'undefined') return 0
  return parseInt(localStorage.getItem('levia_pearls') || '0')
}

/**
 * Adiciona pérolas
 */
export function addPearls(amount: number): void {
  if (typeof window === 'undefined') return
  const current = getTotalPearls()
  localStorage.setItem('levia_pearls', String(current + amount))
}

/**
 * Retorna badges conquistadas
 */
export function getBadges(): string[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem('levia_badges') || '[]')
  } catch {
    return []
  }
}

/**
 * Adiciona badge
 */
export function addBadge(badge: string): void {
  if (typeof window === 'undefined') return
  const badges = getBadges()
  if (!badges.includes(badge)) {
    badges.push(badge)
    localStorage.setItem('levia_badges', JSON.stringify(badges))
  }
}

/**
 * Verifica se conteúdo está desbloqueado
 */
export function isContentUnlocked(contentId: string): boolean {
  // SSR check
  if (typeof window === 'undefined') return false
  
  const currentDay = getJourneyDay()
  
  // Verificar se alguma missão completada desbloqueou
  const completed = localStorage.getItem('levia_completed_missions')
  if (completed) {
    try {
      const list = JSON.parse(completed) as string[]
      for (const missionId of list) {
        const mission = DAILY_MISSIONS.find(m => m.id === missionId)
        if (mission?.reward.unlock === contentId) return true
      }
    } catch {}
  }
  
  // Verificar desbloqueio por fase
  const phase = getCurrentPhase(currentDay)
  if (phase.unlocks.includes(contentId)) return true
  if (phase.unlocks.includes('all-ebooks') && contentId.startsWith('ebook-')) return true
  if (phase.unlocks.includes('all-frequencies') && contentId.startsWith('freq-')) return true
  
  return false
}

/**
 * Retorna progresso geral da jornada
 */
export function getJourneyProgress(): JourneyProgress {
  // SSR check
  if (typeof window === 'undefined') {
    return {
      currentDay: 1,
      currentPhase: 1,
      completedMissions: [],
      totalPearls: 0,
      badges: [],
      unlockedContent: [],
      streakDays: 0,
      journeyStartDate: new Date().toISOString()
    }
  }
  
  const currentDay = getJourneyDay()
  const phase = getCurrentPhase(currentDay)
  
  let completedMissions: string[] = []
  try {
    completedMissions = JSON.parse(localStorage.getItem('levia_completed_missions') || '[]')
  } catch {}
  
  return {
    currentDay,
    currentPhase: phase.id,
    completedMissions,
    totalPearls: getTotalPearls(),
    badges: getBadges(),
    unlockedContent: [], // Calculado dinamicamente
    streakDays: completedMissions.length,
    journeyStartDate: localStorage.getItem('levia_journey_start') || new Date().toISOString()
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export const LunarJourneySystem = {
  LUNAR_PHASES,
  DAILY_MISSIONS,
  getJourneyDay,
  getCurrentPhase,
  getDailyMission,
  getAvailableMissions,
  isMissionCompleted,
  completeMission,
  getTotalPearls,
  addPearls,
  getBadges,
  addBadge,
  isContentUnlocked,
  getJourneyProgress
}

export default LunarJourneySystem
