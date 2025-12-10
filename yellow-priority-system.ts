/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🟡 YELLOW PRIORITY SYSTEM - Prioridades Amarelas
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Implementa:
 * - One Big Thing (Foco único do dia)
 * - Gradientes por hora do dia (Priming Visual)
 * - Future Pacing (Mensagens da Lev.IA)
 * - Arquétipos expandidos (Barnum Effect)
 */

// ═══════════════════════════════════════════════════════════════════════════
// 🎯 ONE BIG THING - Prioridade Única do Dia
// ═══════════════════════════════════════════════════════════════════════════

export interface OneBigThing {
  habitId: string | null
  habitName: string | null
  habitEmoji: string | null
  setAt: string // ISO date
  completed: boolean
}

/**
 * Obtém a "One Big Thing" do dia
 */
export function getOneBigThing(): OneBigThing | null {
  if (typeof window === 'undefined') return null
  
  const stored = localStorage.getItem('levia_one_big_thing')
  if (!stored) return null
  
  try {
    const data = JSON.parse(stored) as OneBigThing
    const today = new Date().toDateString()
    
    // Verificar se é do mesmo dia
    if (new Date(data.setAt).toDateString() !== today) {
      // Limpar OBT de dia anterior
      localStorage.removeItem('levia_one_big_thing')
      return null
    }
    
    return data
  } catch {
    return null
  }
}

/**
 * Define a "One Big Thing" do dia
 */
export function setOneBigThing(habitId: string, habitName: string, habitEmoji: string): void {
  if (typeof window === 'undefined') return
  
  const obt: OneBigThing = {
    habitId,
    habitName,
    habitEmoji,
    setAt: new Date().toISOString(),
    completed: false
  }
  
  localStorage.setItem('levia_one_big_thing', JSON.stringify(obt))
}

/**
 * Marca a OBT como completa
 */
export function completeOneBigThing(): void {
  if (typeof window === 'undefined') return
  
  const obt = getOneBigThing()
  if (!obt) return
  
  obt.completed = true
  localStorage.setItem('levia_one_big_thing', JSON.stringify(obt))
}

/**
 * Limpa a OBT
 */
export function clearOneBigThing(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem('levia_one_big_thing')
}

/**
 * Verifica se um hábito é a OBT atual
 */
export function isOneBigThing(habitId: string): boolean {
  const obt = getOneBigThing()
  return obt?.habitId === habitId
}


// ═══════════════════════════════════════════════════════════════════════════
// 🎨 GRADIENTES DINÂMICOS - Priming Visual por Hora
// ═══════════════════════════════════════════════════════════════════════════

export type TimeOfDay = 'dawn' | 'morning' | 'afternoon' | 'evening' | 'night'

export interface DynamicTheme {
  timeOfDay: TimeOfDay
  greeting: string
  emoji: string
  // Cores do gradiente principal
  gradientFrom: string
  gradientVia: string
  gradientTo: string
  // Classes Tailwind prontas
  bgGradient: string
  textGradient: string
  cardGradient: string
  accentColor: string
  // Mood/energia
  mood: string
  energy: 'low' | 'medium' | 'high'
  // Mensagem motivacional do período
  motivation: string
}

const DYNAMIC_THEMES: Record<TimeOfDay, DynamicTheme> = {
  dawn: {
    timeOfDay: 'dawn',
    greeting: 'Bom dia',
    emoji: '🌅',
    gradientFrom: '#fef3c7', // amber-100
    gradientVia: '#fde68a',  // amber-200
    gradientTo: '#fcd34d',   // amber-300
    bgGradient: 'from-amber-900/30 via-orange-900/20 to-rose-900/10',
    textGradient: 'from-amber-300 via-orange-300 to-rose-300',
    cardGradient: 'from-amber-500/10 to-orange-500/10',
    accentColor: 'amber',
    mood: 'despertar',
    energy: 'medium',
    motivation: 'O sol está nascendo e você também. Cada amanhecer é uma nova chance. ☀️'
  },
  morning: {
    timeOfDay: 'morning',
    greeting: 'Bom dia',
    emoji: '☀️',
    gradientFrom: '#fef08a', // yellow-200
    gradientVia: '#fde047',  // yellow-300
    gradientTo: '#facc15',   // yellow-400
    bgGradient: 'from-yellow-900/20 via-amber-900/15 to-orange-900/10',
    textGradient: 'from-yellow-300 via-amber-300 to-orange-300',
    cardGradient: 'from-yellow-500/10 to-amber-500/10',
    accentColor: 'yellow',
    mood: 'energético',
    energy: 'high',
    motivation: 'Manhã é hora de plantar sementes. O que você vai cultivar hoje? 🌱'
  },
  afternoon: {
    timeOfDay: 'afternoon',
    greeting: 'Boa tarde',
    emoji: '☀️',
    gradientFrom: '#fdba74', // orange-300
    gradientVia: '#fb923c',  // orange-400
    gradientTo: '#f97316',   // orange-500
    bgGradient: 'from-orange-900/20 via-rose-900/15 to-pink-900/10',
    textGradient: 'from-orange-300 via-rose-300 to-pink-300',
    cardGradient: 'from-orange-500/10 to-rose-500/10',
    accentColor: 'orange',
    mood: 'focado',
    energy: 'high',
    motivation: 'Você está no meio do caminho. Continue, a consistência te levará longe. 🌸'
  },
  evening: {
    timeOfDay: 'evening',
    greeting: 'Boa noite',
    emoji: '🌆',
    gradientFrom: '#c4b5fd', // violet-300
    gradientVia: '#a78bfa',  // violet-400
    gradientTo: '#8b5cf6',   // violet-500
    bgGradient: 'from-violet-900/30 via-purple-900/20 to-pink-900/10',
    textGradient: 'from-violet-300 via-purple-300 to-pink-300',
    cardGradient: 'from-violet-500/10 to-purple-500/10',
    accentColor: 'violet',
    mood: 'reflexivo',
    energy: 'medium',
    motivation: 'O dia está terminando. Honre o que você conquistou. Descanse sem culpa. 🌸'
  },
  night: {
    timeOfDay: 'night',
    greeting: 'Boa noite',
    emoji: '🌙',
    gradientFrom: '#818cf8', // indigo-400
    gradientVia: '#6366f1',  // indigo-500
    gradientTo: '#4f46e5',   // indigo-600
    bgGradient: 'from-indigo-950/50 via-slate-900/40 to-purple-950/30',
    textGradient: 'from-indigo-300 via-blue-300 to-purple-300',
    cardGradient: 'from-indigo-500/10 to-purple-500/10',
    accentColor: 'indigo',
    mood: 'calmo',
    energy: 'low',
    motivation: 'A noite é para restaurar. Durma bem, amanhã você continua brilhando. 💜'
  }
}

/**
 * Retorna o período do dia atual (mais granular)
 */
export function getDetailedTimeOfDay(): TimeOfDay {
  const hour = new Date().getHours()
  
  if (hour >= 5 && hour < 7) return 'dawn'
  if (hour >= 7 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 18) return 'afternoon'
  if (hour >= 18 && hour < 22) return 'evening'
  return 'night'
}

/**
 * Retorna o tema dinâmico atual
 */
export function getDynamicTheme(): DynamicTheme {
  return DYNAMIC_THEMES[getDetailedTimeOfDay()]
}

/**
 * Retorna saudação personalizada com nome
 */
export function getDynamicGreeting(name?: string): string {
  const theme = getDynamicTheme()
  const displayName = name || 'linda'
  return `${theme.greeting}, ${displayName}! ${theme.emoji}`
}


// ═══════════════════════════════════════════════════════════════════════════
// 🔮 FUTURE PACING - Mensagens de Visualização do Futuro
// ═══════════════════════════════════════════════════════════════════════════

export interface FuturePacingMessage {
  type: 'visualization' | 'affirmation' | 'milestone' | 'encouragement'
  message: string
  emoji: string
}

// Mensagens organizadas por dia da jornada
const FUTURE_PACING_MESSAGES: Record<string, FuturePacingMessage[]> = {
  // Primeiros dias (1-3)
  early: [
    {
      type: 'visualization',
      emoji: '🌅',
      message: 'Fecha os olhos por 3 segundos... Imagina você daqui 21 dias. Acordando naturalmente, com energia. Sentindo orgulho do que construiu. Esse é o caminho que estamos trilhando juntas.'
    },
    {
      type: 'affirmation',
      emoji: '🌱',
      message: 'Você não precisa ver a escada inteira. Só precisa dar o próximo passo. E você está dando.'
    },
    {
      type: 'encouragement',
      emoji: '💜',
      message: 'Sabe o que diferencia quem transforma a vida de quem só sonha? Começar. E você começou.'
    },
  ],
  // Primeira semana (4-7)
  firstWeek: [
    {
      type: 'visualization',
      emoji: '🦋',
      message: 'Visualiza: é daqui um mês. Você acorda e seus hábitos são automáticos. Não precisa de esforço, virou parte de quem você é. Esse dia está mais perto do que imagina.'
    },
    {
      type: 'milestone',
      emoji: '🔥',
      message: 'Você está criando um novo padrão neural. Cada dia que você aparece, o caminho fica mais fácil. A ciência comprova isso.'
    },
    {
      type: 'affirmation',
      emoji: '⭐',
      message: 'A maioria desiste no dia 3. Você passou. A maioria desiste na primeira semana. Você está aqui. Você é diferente.'
    },
  ],
  // Segunda semana (8-14)
  secondWeek: [
    {
      type: 'visualization',
      emoji: '👑',
      message: 'Imagina alguém te perguntando: "Como você consegue ser tão disciplinada?" E você responde: "Não é disciplina, é hábito." Esse dia está chegando.'
    },
    {
      type: 'milestone',
      emoji: '🏆',
      message: 'Duas semanas. 14 dias de escolher você mesma. Isso não é sorte, é decisão. E você está decidindo ser incrível.'
    },
    {
      type: 'encouragement',
      emoji: '💪',
      message: 'Seu corpo está se adaptando. Sua mente está se moldando. Você está literalmente se tornando uma nova versão de si mesma.'
    },
  ],
  // Terceira semana+ (15+)
  advanced: [
    {
      type: 'visualization',
      emoji: '✨',
      message: 'Daqui 6 meses, quando olhar pra trás, vai lembrar desse momento como o ponto de virada. O dia que você decidiu não desistir.'
    },
    {
      type: 'affirmation',
      emoji: '🌟',
      message: 'Você não está apenas criando hábitos. Está reescrevendo sua história. Cada check é uma frase nova no livro da sua vida.'
    },
    {
      type: 'milestone',
      emoji: '👸',
      message: 'A pessoa que você está se tornando está orgulhosa da pessoa que você é hoje. Continue. Ela está te esperando.'
    },
  ],
}

/**
 * Retorna mensagem de Future Pacing baseada no dia da jornada
 */
export function getFuturePacingMessage(journeyDay: number): FuturePacingMessage {
  let category: FuturePacingMessage[]
  
  if (journeyDay <= 3) {
    category = FUTURE_PACING_MESSAGES.early
  } else if (journeyDay <= 7) {
    category = FUTURE_PACING_MESSAGES.firstWeek
  } else if (journeyDay <= 14) {
    category = FUTURE_PACING_MESSAGES.secondWeek
  } else {
    category = FUTURE_PACING_MESSAGES.advanced
  }
  
  // Retornar mensagem baseada no dia (para consistência) ou aleatória
  const index = journeyDay % category.length
  return category[index]
}

/**
 * Retorna mensagem de Sunk Cost para retenção
 */
export function getSunkCostMessage(
  journeyDay: number, 
  completedHabits: number,
  streak: number
): string {
  if (journeyDay >= 14 && streak >= 7) {
    return `Você já construiu ${streak} dias de streak e completou ${completedHabits}+ hábitos. Vai mesmo parar agora que chegou tão longe? 💜`
  }
  
  if (journeyDay >= 7) {
    return `${journeyDay} dias de jornada. ${completedHabits} hábitos completados. Isso não foi sorte, foi você escolhendo você mesma. Continue. 🌟`
  }
  
  return `Cada dia conta. Você já deu ${journeyDay} passos. O próximo é o mais importante. 🌱`
}


// ═══════════════════════════════════════════════════════════════════════════
// 🎭 ARQUÉTIPOS EXPANDIDOS - Barnum Effect
// ═══════════════════════════════════════════════════════════════════════════

export interface ExpandedArchetype {
  id: string
  name: string
  emoji: string
  icon: string // Nome do ícone Lucide
  color: string // Tailwind gradient
  
  // Descrição principal (Barnum - parece única mas é genérica)
  description: string
  
  // Traços de personalidade
  traits: string[]
  
  // Pontos fortes
  strengths: string[]
  
  // Desafios (validação)
  challenges: string[]
  
  // Hábitos recomendados
  recommendedHabits: string[]
  
  // Frequência de cura recomendada
  recommendedFrequency: string
  
  // Mensagem personalizada da Lev.IA
  leviaMessage: string
  
  // Afirmação diária
  dailyAffirmation: string
}

export const EXPANDED_ARCHETYPES: ExpandedArchetype[] = [
  {
    id: 'visionaria',
    name: 'A Visionária',
    emoji: '🔮',
    icon: 'Star',
    color: 'from-violet-500 to-purple-600',
    description: 'Você enxerga além do óbvio. Enquanto outros veem problemas, você vê possibilidades. Sua mente é um portal para futuros que ainda não existem – mas existirão, porque você os imaginou primeiro.',
    traits: ['Intuitiva', 'Estratégica', 'Determinada', 'Sonhadora'],
    strengths: [
      'Capacidade de visualizar o futuro com clareza',
      'Pensamento estratégico natural',
      'Resiliência diante de obstáculos',
      'Habilidade de inspirar outros com sua visão'
    ],
    challenges: [
      'Às vezes se perde em planos grandiosos',
      'Pode ser impaciente com o processo',
      'Tende a se cobrar demais'
    ],
    recommendedHabits: ['Visualização matinal', 'Journaling', 'Meditação guiada'],
    recommendedFrequency: '963Hz - Frequência da Intuição',
    leviaMessage: 'Visionária, sua capacidade de ver além é um dom raro. Mas lembra: os maiores castelos são construídos tijolo por tijolo. Vamos transformar sua visão em realidade, um dia de cada vez.',
    dailyAffirmation: 'Eu confio na minha visão. O futuro que imagino está se materializando.'
  },
  {
    id: 'guardia',
    name: 'A Guardiã',
    emoji: '🛡️',
    icon: 'Shield',
    color: 'from-emerald-500 to-teal-600',
    description: 'Seu coração é um santuário onde todos encontram abrigo. Você cuida, protege, nutre – mas às vezes esquece que também merece esse mesmo cuidado. Sua força está no amor que dá; sua jornada é aprender a receber.',
    traits: ['Protetora', 'Empática', 'Resiliente', 'Leal'],
    strengths: [
      'Capacidade infinita de cuidar e amar',
      'Força emocional inabalável',
      'Intuição aguçada para as necessidades dos outros',
      'Lealdade profunda'
    ],
    challenges: [
      'Dificuldade em colocar-se em primeiro lugar',
      'Tendência a absorver energia alheia',
      'Culpa ao descansar ou pedir ajuda'
    ],
    recommendedHabits: ['Autocuidado intencional', 'Limites saudáveis', 'Momento só seu'],
    recommendedFrequency: '528Hz - Frequência do Amor',
    leviaMessage: 'Guardiã, você cuida de tantos... mas quem cuida de você? Estou aqui para isso. Juntas, vamos garantir que você também receba o amor que tanto dá.',
    dailyAffirmation: 'Eu mereço o mesmo cuidado que ofereço aos outros. Cuidar de mim não é egoísmo.'
  },
  {
    id: 'musa',
    name: 'A Musa',
    emoji: '✨',
    icon: 'Sparkles',
    color: 'from-rose-500 to-pink-600',
    description: 'Você transforma o ordinário em extraordinário. Onde você passa, deixa um rastro de beleza e inspiração. As pessoas gravitam ao seu redor porque você as faz sentir vivas, especiais, possíveis.',
    traits: ['Criativa', 'Expressiva', 'Magnética', 'Autêntica'],
    strengths: [
      'Capacidade de inspirar e elevar os outros',
      'Criatividade que flui naturalmente',
      'Presença magnética',
      'Autenticidade corajosa'
    ],
    challenges: [
      'Oscilações de energia criativa',
      'Sensibilidade às críticas',
      'Dificuldade com rotinas rígidas'
    ],
    recommendedHabits: ['Expressão criativa diária', 'Ritual de beleza', 'Movimento intuitivo'],
    recommendedFrequency: '432Hz - Frequência da Harmonia',
    leviaMessage: 'Musa, o mundo precisa da sua luz. Mas até as estrelas precisam recarregar. Vamos criar uma rotina que honre sua natureza criativa sem te aprisionar.',
    dailyAffirmation: 'Minha criatividade flui livremente. Eu inspiro apenas por ser quem sou.'
  },
  {
    id: 'fenix',
    name: 'A Fênix',
    emoji: '🔥',
    icon: 'Flame',
    color: 'from-orange-500 to-red-600',
    description: 'Você já atravessou o fogo – mais de uma vez. Onde outros teriam desistido, você renasceu. Suas cicatrizes não são fraquezas; são provas de que você é mais forte do que qualquer coisa que tentou te destruir.',
    traits: ['Resiliente', 'Transformadora', 'Corajosa', 'Renascida'],
    strengths: [
      'Capacidade de se reinventar',
      'Força forjada nas adversidades',
      'Sabedoria adquirida nas quedas',
      'Coragem para recomeçar'
    ],
    challenges: [
      'Medo de se machucar novamente',
      'Dificuldade em confiar',
      'Tendência a se isolar'
    ],
    recommendedHabits: ['Gratidão diária', 'Perdão (de si e dos outros)', 'Celebrar pequenas vitórias'],
    recommendedFrequency: '741Hz - Frequência da Transformação',
    leviaMessage: 'Fênix, você já provou que pode renascer. Agora é hora de voar. Não mais sobreviver, mas viver plenamente. Eu acredito em você.',
    dailyAffirmation: 'Eu renasço mais forte a cada desafio. Minha história não termina aqui.'
  },
  {
    id: 'sábia',
    name: 'A Sábia',
    emoji: '🦉',
    icon: 'BookOpen',
    color: 'from-blue-500 to-indigo-600',
    description: 'Sua mente é uma biblioteca infinita. Você busca entender antes de julgar, questiona antes de aceitar. O conhecimento é seu refúgio – mas às vezes a cabeça precisa descansar para o coração falar.',
    traits: ['Analítica', 'Curiosa', 'Ponderada', 'Profunda'],
    strengths: [
      'Capacidade de análise profunda',
      'Sede insaciável por conhecimento',
      'Pensamento crítico refinado',
      'Sabedoria para aconselhar'
    ],
    challenges: [
      'Overthinking / análise excessiva',
      'Dificuldade em agir sem certeza',
      'Desconexão com emoções'
    ],
    recommendedHabits: ['Leitura contemplativa', 'Meditação mindfulness', 'Escrita reflexiva'],
    recommendedFrequency: '852Hz - Frequência da Intuição',
    leviaMessage: 'Sábia, seu conhecimento é um tesouro. Mas a sabedoria mais profunda vem do silêncio. Vamos equilibrar a mente pensante com o coração sentinte.',
    dailyAffirmation: 'Eu confio tanto na minha intuição quanto na minha razão.'
  },
  {
    id: 'guerreira',
    name: 'A Guerreira',
    emoji: '⚔️',
    icon: 'Sword',
    color: 'from-red-500 to-rose-600',
    description: 'Você não nasceu para ser média. Há um fogo dentro de você que se recusa a apagar. Você luta – por seus sonhos, por quem ama, por justiça. Sua força é admirável; sua missão é aprender que descanso também é estratégia.',
    traits: ['Determinada', 'Forte', 'Protetora', 'Incansável'],
    strengths: [
      'Determinação inabalável',
      'Coragem para enfrentar qualquer desafio',
      'Capacidade de liderar',
      'Força física e mental'
    ],
    challenges: [
      'Dificuldade em pedir ajuda',
      'Tendência a ignorar limites',
      'Autocrítica severa'
    ],
    recommendedHabits: ['Exercício físico', 'Descanso estratégico', 'Celebrar conquistas'],
    recommendedFrequency: '396Hz - Frequência da Libertação',
    leviaMessage: 'Guerreira, sua força é inspiradora. Mas até as maiores guerreiras precisam de descanso. Vamos construir uma rotina que honre sua força sem te esgotar.',
    dailyAffirmation: 'Minha força está em saber quando lutar e quando descansar.'
  },
]

/**
 * Retorna arquétipo por ID
 */
export function getArchetypeById(id: string): ExpandedArchetype | undefined {
  return EXPANDED_ARCHETYPES.find(a => a.id === id)
}

/**
 * Determina arquétipo baseado nas respostas do quiz (simplificado)
 */
export function determineArchetype(
  painPoint: string,
  lifeStage: string,
  selfCareLevel: number
): ExpandedArchetype {
  // Lógica simplificada de mapeamento
  // Em produção, seria mais sofisticada
  
  if (painPoint === 'relationships' || painPoint === 'self-esteem') {
    if (selfCareLevel < 4) return EXPANDED_ARCHETYPES.find(a => a.id === 'fenix')!
    return EXPANDED_ARCHETYPES.find(a => a.id === 'guardia')!
  }
  
  if (painPoint === 'chaos' || painPoint === 'exhaustion') {
    if (lifeStage === 'restart') return EXPANDED_ARCHETYPES.find(a => a.id === 'fenix')!
    return EXPANDED_ARCHETYPES.find(a => a.id === 'guerreira')!
  }
  
  if (painPoint === 'anxiety') {
    if (selfCareLevel > 6) return EXPANDED_ARCHETYPES.find(a => a.id === 'sábia')!
    return EXPANDED_ARCHETYPES.find(a => a.id === 'visionaria')!
  }
  
  if (lifeStage === 'growth') {
    return EXPANDED_ARCHETYPES.find(a => a.id === 'visionaria')!
  }
  
  // Default
  return EXPANDED_ARCHETYPES.find(a => a.id === 'musa')!
}


// ═══════════════════════════════════════════════════════════════════════════
// 🔀 THE DOUBLE BIND - Duas opções, ambas levam à ação
// ═══════════════════════════════════════════════════════════════════════════

export interface DoubleBind {
  question: string
  optionA: {
    label: string
    emoji: string
    action: string
  }
  optionB: {
    label: string
    emoji: string
    action: string
  }
}

const DOUBLE_BINDS: DoubleBind[] = [
  {
    question: 'O que você prefere fazer agora?',
    optionA: {
      label: 'Completar meu ritual',
      emoji: '✨',
      action: 'habits'
    },
    optionB: {
      label: 'Relaxar com uma frequência',
      emoji: '🎵',
      action: 'frequency'
    }
  },
  {
    question: 'Como quer começar o dia?',
    optionA: {
      label: 'Um check rápido',
      emoji: '⚡',
      action: 'habits'
    },
    optionB: {
      label: 'Uma conversa com Lev.IA',
      emoji: '💜',
      action: 'chat'
    }
  },
  {
    question: 'Precisa de um boost?',
    optionA: {
      label: 'Girar a roleta',
      emoji: '🎰',
      action: 'spin'
    },
    optionB: {
      label: 'Ler algo inspirador',
      emoji: '📖',
      action: 'library'
    }
  },
]

/**
 * Retorna um Double Bind aleatório
 */
export function getDoubleBind(): DoubleBind {
  const index = Math.floor(Math.random() * DOUBLE_BINDS.length)
  return DOUBLE_BINDS[index]
}


// ═══════════════════════════════════════════════════════════════════════════
// 📊 EXPORT PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════

export const YellowPrioritySystem = {
  // One Big Thing
  getOneBigThing,
  setOneBigThing,
  completeOneBigThing,
  clearOneBigThing,
  isOneBigThing,
  
  // Gradientes
  getDetailedTimeOfDay,
  getDynamicTheme,
  getDynamicGreeting,
  
  // Future Pacing
  getFuturePacingMessage,
  getSunkCostMessage,
  
  // Arquétipos
  getArchetypeById,
  determineArchetype,
  EXPANDED_ARCHETYPES,
  
  // Double Bind
  getDoubleBind,
}

export default YellowPrioritySystem
