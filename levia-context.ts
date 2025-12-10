// ═══════════════════════════════════════════════════════════════════════════
// LEV.IA CONTEXT SYSTEM
// Sistema que coleta contexto do app para a IA parecer "viva"
// ═══════════════════════════════════════════════════════════════════════════

export interface LeviaRichContext {
  // Identidade
  name: string
  
  // Estado emocional atual (do check-in)
  currentMood: string | null
  currentEnergy: string | null
  lastMoodNote: string | null
  
  // Jornada de hábitos
  currentStreak: number
  longestStreak: number
  totalDaysActive: number
  todayCompleted: number
  todayTotal: number
  todayProgress: number // Porcentagem de progresso hoje (0-100)
  lastHabitCompleted: string | null
  
  // Fase de evolução
  evolutionPhase: string
  daysInPhase: number
  
  // Histórico recente
  lastCheckInDate: string | null
  lastDiaryEntry: string | null
  frequencyListened: string | null
  
  // Preferências
  archetype: string
  painPoint: string
  goal: string
  
  // Estado geral
  isPremium: boolean
  pearls: number
  
  // 🌙 Dados Cósmicos (NEW!)
  cyclePhase: string | null // "Menstrual", "Folicular", "Ovulatória", "Lútea"
  cycleDay: number | null
  zodiacSign: string | null
  moonPhase: string | null
  
  // 🌅 Ritual Mode - Intenção do dia
  dailyIntention: string | null
}

// ═══════════════════════════════════════════════════════════════════════════
// FASES DE EVOLUÇÃO
// ═══════════════════════════════════════════════════════════════════════════

const PHASES = [
  { id: "seed", name: "Semente", emoji: "🌱", days: 0 },
  { id: "sprout", name: "Broto", emoji: "🌿", days: 3 },
  { id: "bloom", name: "Florescendo", emoji: "🌸", days: 7 },
  { id: "butterfly", name: "Borboleta", emoji: "🦋", days: 14 },
  { id: "habit", name: "Hábito Formado", emoji: "💫", days: 21 },
  { id: "warrior", name: "Guerreira", emoji: "⚔️", days: 30 },
  { id: "phoenix", name: "Fênix", emoji: "🔥", days: 60 },
  { id: "goddess", name: "Deusa", emoji: "👑", days: 90 },
]

function getPhase(totalDays: number): { name: string; daysInPhase: number } {
  for (let i = PHASES.length - 1; i >= 0; i--) {
    if (totalDays >= PHASES[i].days) {
      return { 
        name: PHASES[i].name, 
        daysInPhase: totalDays - PHASES[i].days 
      }
    }
  }
  return { name: "Semente", daysInPhase: 0 }
}

// ═══════════════════════════════════════════════════════════════════════════
// COLETAR CONTEXTO RICO
// ═══════════════════════════════════════════════════════════════════════════

export function collectRichContext(): LeviaRichContext {
  if (typeof window === "undefined") {
    return getEmptyContext()
  }

  try {
    // Dados do usuário
    const userDataRaw = localStorage.getItem("levia_user_data")
    const userData = userDataRaw ? JSON.parse(userDataRaw) : {}
    
    // Dados de evolução
    const evolutionRaw = localStorage.getItem("levia_evolution")
    const evolution = evolutionRaw ? JSON.parse(evolutionRaw) : {}
    
    // Último check-in
    const lastCheckIn = localStorage.getItem("levia_last_checkin")
    const checkInData = lastCheckIn ? JSON.parse(lastCheckIn) : {}
    
    // Calcular hábitos de hoje
    const habitsRaw = localStorage.getItem("levia_habits")
    const habits = habitsRaw ? JSON.parse(habitsRaw) : []
    const today = new Date().toISOString().split("T")[0]
    
    const todayHabits = habits.filter((h: any) => {
      if (!h.frequency) return true
      if (h.frequency === "daily") return true
      const dayOfWeek = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"][new Date().getDay()]
      return h.frequency.includes(dayOfWeek)
    })
    
    const completedToday = todayHabits.filter((h: any) => 
      h.completedDates?.includes(today)
    )
    
    // Último hábito completado
    const lastHabit = completedToday.length > 0 
      ? completedToday[completedToday.length - 1]?.name 
      : null
    
    // Fase
    const totalDays = evolution.totalDaysActive || 0
    const phase = getPhase(totalDays)
    
    // Último diário
    const diaryRaw = localStorage.getItem("levia_diary_entries")
    const diaryEntries = diaryRaw ? JSON.parse(diaryRaw) : []
    const lastDiary = diaryEntries.length > 0 
      ? diaryEntries[diaryEntries.length - 1]?.content?.substring(0, 100) 
      : null
    
    // Última frequência
    const lastFreq = localStorage.getItem("levia_last_frequency")
    
    // 🌙 Dados Cósmicos
    let cyclePhase: string | null = null
    let cycleDay: number | null = null
    let zodiacSign: string | null = null
    let moonPhase: string | null = null
    
    // Ciclo menstrual
    const cycleDataRaw = localStorage.getItem("levia_cycle_data")
    if (cycleDataRaw) {
      try {
        const cycleData = JSON.parse(cycleDataRaw)
        if (cycleData.lastPeriodStart) {
          const lastPeriod = new Date(cycleData.lastPeriodStart)
          const cycleLength = cycleData.cycleLength || 28
          const diffTime = new Date().getTime() - lastPeriod.getTime()
          const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
          cycleDay = (diffDays % cycleLength) + 1
          
          if (cycleDay <= 5) cyclePhase = "Menstrual"
          else if (cycleDay <= 13) cyclePhase = "Folicular"
          else if (cycleDay <= 16) cyclePhase = "Ovulatória"
          else cyclePhase = "Lútea"
        }
      } catch {}
    }
    
    // Signo do zodíaco
    const birthDateStr = localStorage.getItem("levia_birth_date")
    if (birthDateStr) {
      const birthDate = new Date(birthDateStr)
      const month = birthDate.getMonth() + 1
      const day = birthDate.getDate()
      
      if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) zodiacSign = "Áries"
      else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) zodiacSign = "Touro"
      else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) zodiacSign = "Gêmeos"
      else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) zodiacSign = "Câncer"
      else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) zodiacSign = "Leão"
      else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) zodiacSign = "Virgem"
      else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) zodiacSign = "Libra"
      else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) zodiacSign = "Escorpião"
      else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) zodiacSign = "Sagitário"
      else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) zodiacSign = "Capricórnio"
      else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) zodiacSign = "Aquário"
      else zodiacSign = "Peixes"
    }
    
    // Fase da lua (cálculo simplificado)
    const now = new Date()
    const year = now.getFullYear()
    const month = now.getMonth() + 1
    const day = now.getDate()
    const c = Math.floor(365.25 * year)
    const e = Math.floor(30.6 * month)
    const jd = c + e + day - 694039.09
    const lunarPhase = jd / 29.53058867
    const phaseDay = (lunarPhase - Math.floor(lunarPhase)) * 29.53
    
    if (phaseDay < 3.69) moonPhase = "Lua Nova"
    else if (phaseDay < 11.07) moonPhase = "Lua Crescente"
    else if (phaseDay < 14.77) moonPhase = "Lua Cheia"
    else if (phaseDay < 22.15) moonPhase = "Lua Minguante"
    else moonPhase = "Lua Nova"
    
    // 🌅 Intenção do dia (Ritual Mode)
    let dailyIntention: string | null = null
    const intentionDate = localStorage.getItem("levia_ritual_date")
    if (intentionDate === today) {
      dailyIntention = localStorage.getItem("levia_daily_intention")
    }
    
    return {
      name: userData.name || localStorage.getItem("levia_user_name") || "",
      
      currentMood: checkInData.mood || null,
      currentEnergy: checkInData.energy || null,
      lastMoodNote: checkInData.note || null,
      
      currentStreak: evolution.currentStreak || 0,
      longestStreak: evolution.longestStreak || 0,
      totalDaysActive: totalDays,
      todayCompleted: completedToday.length,
      todayTotal: todayHabits.length,
      todayProgress: todayHabits.length > 0 ? Math.round((completedToday.length / todayHabits.length) * 100) : 0,
      lastHabitCompleted: lastHabit,
      
      evolutionPhase: phase.name,
      daysInPhase: phase.daysInPhase,
      
      lastCheckInDate: checkInData.date || null,
      lastDiaryEntry: lastDiary,
      frequencyListened: lastFreq,
      
      archetype: localStorage.getItem("levia_archetype") || "",
      painPoint: localStorage.getItem("levia_pain_point") || "",
      goal: localStorage.getItem("levia_goal") || "",
      
      isPremium: userData.isPremium || false,
      pearls: userData.pearls || 0,
      
      // 🌙 Dados Cósmicos
      cyclePhase,
      cycleDay,
      zodiacSign,
      moonPhase,
      
      // 🌅 Ritual Mode
      dailyIntention,
    }
  } catch (e) {
    console.error("Error collecting context:", e)
    return getEmptyContext()
  }
}

function getEmptyContext(): LeviaRichContext {
  return {
    name: "Amiga",
    currentMood: null,
    currentEnergy: null,
    lastMoodNote: null,
    currentStreak: 0,
    longestStreak: 0,
    totalDaysActive: 0,
    todayCompleted: 0,
    todayTotal: 0,
    todayProgress: 0,
    lastHabitCompleted: null,
    evolutionPhase: "Semente",
    daysInPhase: 0,
    lastCheckInDate: null,
    lastDiaryEntry: null,
    frequencyListened: null,
    archetype: "",
    painPoint: "",
    goal: "",
    isPremium: false,
    pearls: 0,
    // 🌙 Dados Cósmicos
    cyclePhase: null,
    cycleDay: null,
    zodiacSign: null,
    moonPhase: null,
    // 🌅 Ritual Mode
    dailyIntention: null,
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// GERAR PROMPT DE CONTEXTO PARA GEMINI
// ═══════════════════════════════════════════════════════════════════════════

export function generateContextPrompt(ctx: LeviaRichContext): string {
  const parts: string[] = []
  
  // Nome
  if (ctx.name) {
    parts.push(`A usuária se chama **${ctx.name}**.`)
  }
  
  // Estado emocional ATUAL (mais importante!)
  if (ctx.currentMood) {
    const moodDescriptions: Record<string, string> = {
      "bem": "está se sentindo bem hoje",
      "ok": "está se sentindo mais ou menos hoje",
      "dificil": "está tendo um dia difícil",
      "cansada": "está se sentindo cansada",
      "ansiosa": "está se sentindo ansiosa - seja especialmente acolhedora e sugira respiração",
    }
    parts.push(`Ela ${moodDescriptions[ctx.currentMood] || `está se sentindo "${ctx.currentMood}"`}.`)
    
    if (ctx.lastMoodNote) {
      parts.push(`Ela escreveu: "${ctx.lastMoodNote}"`)
    }
  }
  
  if (ctx.currentEnergy) {
    const energyDescriptions: Record<string, string> = {
      "alta": "com energia alta",
      "media": "com energia equilibrada",
      "baixa": "com energia baixa",
      "recolhimento": "em momento de recolhimento",
    }
    parts.push(`Energia: ${energyDescriptions[ctx.currentEnergy] || ctx.currentEnergy}.`)
  }
  
  // Jornada
  if (ctx.currentStreak > 0) {
    if (ctx.currentStreak >= 7) {
      parts.push(`🔥 Ela está em uma sequência de ${ctx.currentStreak} dias! Celebre isso!`)
    } else {
      parts.push(`Ela está construindo uma sequência de ${ctx.currentStreak} dias.`)
    }
  }
  
  // Progresso de hoje
  if (ctx.todayTotal > 0) {
    if (ctx.todayCompleted === ctx.todayTotal) {
      parts.push(`✨ Ela já completou TODOS os ${ctx.todayTotal} hábitos de hoje! Elogie!`)
    } else if (ctx.todayCompleted > 0) {
      parts.push(`Hoje ela completou ${ctx.todayCompleted} de ${ctx.todayTotal} hábitos.`)
      if (ctx.lastHabitCompleted) {
        parts.push(`O último foi "${ctx.lastHabitCompleted}".`)
      }
    } else {
      parts.push(`Ela ainda não completou nenhum hábito hoje (tem ${ctx.todayTotal} pendentes).`)
    }
  }
  
  // Fase de evolução
  if (ctx.totalDaysActive > 0) {
    parts.push(`Fase atual: ${ctx.evolutionPhase} (${ctx.totalDaysActive} dias no app).`)
  }
  
  // Arquétipo e dor principal
  const archetypeDescriptions: Record<string, string> = {
    visionaria: "uma Visionária - estratégica, focada em metas, mas às vezes esquece de cuidar de si",
    guardia: "uma Guardiã - cuida de todos, mas se coloca em último lugar",
    musa: "uma Musa - criativa e intensa, sente tudo profundamente",
  }
  
  const painDescriptions: Record<string, string> = {
    anxiety: "ansiedade",
    "self-esteem": "autoestima",
    chaos: "rotina caótica",
    relationships: "relacionamentos",
    exhaustion: "exaustão",
  }
  
  if (ctx.archetype && archetypeDescriptions[ctx.archetype]) {
    parts.push(`Ela é ${archetypeDescriptions[ctx.archetype]}.`)
  }
  
  if (ctx.painPoint && painDescriptions[ctx.painPoint]) {
    parts.push(`Principal desafio: ${painDescriptions[ctx.painPoint]}.`)
  }
  
  if (ctx.goal) {
    parts.push(`Objetivo dela: "${ctx.goal}".`)
  }
  
  // 🌙 Dados Cósmicos - IMPORTANTE para personalização!
  if (ctx.cyclePhase && ctx.cycleDay) {
    const cycleDescriptions: Record<string, string> = {
      "Menstrual": "está na fase menstrual (dia ${ctx.cycleDay}) - seja especialmente gentil, sugira descanso e autocuidado",
      "Folicular": "está na fase folicular (dia ${ctx.cycleDay}) - energia subindo, ótimo para novos projetos",
      "Ovulatória": "está na fase ovulatória (dia ${ctx.cycleDay}) - pico de energia e comunicação",
      "Lútea": "está na fase lútea (dia ${ctx.cycleDay}) - momento de introspecção, evite pressionar por produtividade",
    }
    const desc = cycleDescriptions[ctx.cyclePhase]?.replace('${ctx.cycleDay}', String(ctx.cycleDay))
    if (desc) {
      parts.push(`🩸 Ciclo: Ela ${desc}`)
    }
  }
  
  if (ctx.zodiacSign) {
    parts.push(`⭐ Signo: ${ctx.zodiacSign} - use isso para personalizações sutis se fizer sentido`)
  }
  
  if (ctx.moonPhase) {
    parts.push(`🌙 Lua: ${ctx.moonPhase} - pode mencionar se ela perguntar sobre energia cósmica`)
  }
  
  // 🌅 Intenção do dia (Ritual Mode) - MUITO IMPORTANTE!
  if (ctx.dailyIntention) {
    parts.push(`\n🌅 **INTENÇÃO DO DIA**: "${ctx.dailyIntention}"`)
    parts.push(`   → Esta é a intenção que ela definiu hoje ao abrir o app. Use isso para guiar seus conselhos e incentivá-la!`)
  }
  
  // Montar prompt final
  if (parts.length === 0) {
    return ""
  }
  
  // Adicionar valores para uso nos componentes de UI Generativa
  const componentValues = `

## VALORES PARA COMPONENTES (use esses valores exatos nas tags):
- Streak atual: ${ctx.currentStreak || 0}
- Hábitos completados hoje: ${ctx.todayCompleted || 0}
- Total de hábitos hoje: ${ctx.todayTotal || 5}
- Pérolas: ${ctx.pearls || 0}

IMPORTANTE: Quando usar {{PROGRESS}}, {{STREAK}}, etc., use esses valores reais!
Exemplo com valores atuais: {{PROGRESS:${ctx.todayCompleted || 0}|${ctx.todayTotal || 5}|${ctx.currentStreak || 0}|${ctx.pearls || 0}}}`
  
  return `\n\n## CONTEXTO ATUAL DA USUÁRIA:\n${parts.join("\n")}\n\nUse essas informações naturalmente. Não repita tudo - apenas demonstre que você sabe o que está acontecendo com ela.${componentValues}`
}

// ═══════════════════════════════════════════════════════════════════════════
// DETECTAR SE DEVE SUGERIR LEV.IA
// ═══════════════════════════════════════════════════════════════════════════

export interface LeviaPopupSuggestion {
  show: boolean
  message: string
  priority: "high" | "medium" | "low"
  context: string
}

export function shouldSuggestLevia(ctx: LeviaRichContext): LeviaPopupSuggestion {
  // Alta prioridade: humor negativo
  if (ctx.currentMood === "ansiosa") {
    return {
      show: true,
      message: "Percebi que você está ansiosa hoje. Quer conversar comigo? 💜",
      priority: "high",
      context: "anxiety"
    }
  }
  
  if (ctx.currentMood === "dificil") {
    return {
      show: true,
      message: "Dias difíceis acontecem. Estou aqui se precisar desabafar 💜",
      priority: "high",
      context: "difficult_day"
    }
  }
  
  if (ctx.currentMood === "cansada" && ctx.currentEnergy === "baixa") {
    return {
      show: true,
      message: "Energia baixa hoje, né? Posso te ajudar a recarregar 💜",
      priority: "medium",
      context: "low_energy"
    }
  }
  
  // Média prioridade: streak quebrado
  if (ctx.longestStreak > 3 && ctx.currentStreak === 0) {
    return {
      show: true,
      message: "Vejo que você voltou! Quer conversar sobre recomeçar? 💜",
      priority: "medium",
      context: "comeback"
    }
  }
  
  // Baixa prioridade: celebração
  if (ctx.currentStreak === 7) {
    return {
      show: true,
      message: "Uma semana de constância! Quer celebrar comigo? 🎉",
      priority: "low",
      context: "celebration"
    }
  }
  
  return { show: false, message: "", priority: "low", context: "" }
}

// ═══════════════════════════════════════════════════════════════════════════
// SALVAR CHECK-IN (para ser chamado pelo componente de check-in)
// ═══════════════════════════════════════════════════════════════════════════

export function saveCheckIn(mood: string, energy: string, note?: string) {
  if (typeof window === "undefined") return
  
  const checkInData = {
    mood,
    energy,
    note: note || "",
    date: new Date().toISOString(),
  }
  
  localStorage.setItem("levia_last_checkin", JSON.stringify(checkInData))
}

// ═══════════════════════════════════════════════════════════════════════════
// SALVAR FREQUÊNCIA OUVIDA
// ═══════════════════════════════════════════════════════════════════════════

export function saveFrequencyListened(frequencyName: string) {
  if (typeof window === "undefined") return
  localStorage.setItem("levia_last_frequency", frequencyName)
}

// ═══════════════════════════════════════════════════════════════════════════
// HOOK PARA USAR CONTEXTO EM COMPONENTES
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useEffect } from "react"

export function useLeviaContext() {
  const [context, setContext] = useState<LeviaRichContext | null>(null)
  const [suggestion, setSuggestion] = useState<LeviaPopupSuggestion | null>(null)
  
  useEffect(() => {
    const ctx = collectRichContext()
    setContext(ctx)
    setSuggestion(shouldSuggestLevia(ctx))
  }, [])
  
  const refresh = () => {
    const ctx = collectRichContext()
    setContext(ctx)
    setSuggestion(shouldSuggestLevia(ctx))
  }
  
  // Adapter para compatibilidade com componentes que usam trigger
  const trigger = suggestion ? {
    shouldTrigger: suggestion.show,
    type: suggestion.context as 'mood' | 'streak' | 'encouragement' | 'celebration' | null,
    message: suggestion.message,
    priority: suggestion.priority === 'high' ? 10 : suggestion.priority === 'medium' ? 5 : 1
  } : {
    shouldTrigger: false,
    type: null as 'mood' | 'streak' | 'encouragement' | 'celebration' | null,
    message: "",
    priority: 0
  }
  
  return {
    context,
    suggestion,
    refresh,
    trigger
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// SALVAR ENTRADA DO DIÁRIO
// ═══════════════════════════════════════════════════════════════════════════

export function saveDiaryEntry(content: string, mood?: string) {
  if (typeof window === "undefined" || !content.trim()) return
  
  try {
    const existing = localStorage.getItem("levia_diary_entries")
    const entries = existing ? JSON.parse(existing) : []
    
    const newEntry = {
      id: Date.now().toString(),
      content: content.trim(),
      mood: mood || null,
      createdAt: new Date().toISOString(),
    }
    
    entries.push(newEntry)
    
    // Manter apenas últimas 100 entradas
    if (entries.length > 100) {
      entries.shift()
    }
    
    localStorage.setItem("levia_diary_entries", JSON.stringify(entries))
  } catch (e) {
    console.error("Error saving diary entry:", e)
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// BUSCAR ENTRADAS DO DIÁRIO
// ═══════════════════════════════════════════════════════════════════════════

export function getDiaryEntries(limit?: number): Array<{
  id: string
  content: string
  mood: string | null
  createdAt: string
}> {
  if (typeof window === "undefined") return []
  
  try {
    const existing = localStorage.getItem("levia_diary_entries")
    const entries = existing ? JSON.parse(existing) : []
    
    // Ordenar do mais recente para o mais antigo
    entries.sort((a: any, b: any) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    
    if (limit) {
      return entries.slice(0, limit)
    }
    
    return entries
  } catch {
    return []
  }
}
