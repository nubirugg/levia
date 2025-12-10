// ═══════════════════════════════════════════════════════════════════════════
// 🎨 LÉVIA - SISTEMA DE TEMAS IMERSIVO
// Cada tema é uma experiência visual completa e única
// ═══════════════════════════════════════════════════════════════════════════

export interface ThemeEmojis {
  sparkle: string
  heart: string
  star: string
  flower: string
  magic: string
  celebration: string
  gem: string
  nature: string
  crown: string
  moon: string
}

export interface ThemeGreetings {
  morning: string[]
  afternoon: string[]
  evening: string[]
  night: string[]
  nickname: string
  compliments: string[]
}

export interface ThemeQuotes {
  motivation: string[]
  selfCare: string[]
  celebration: string[]
}

export interface ThemeVisuals {
  orbColors: string[]
  particleColor: string
  glowColor: string
  shimmerColors: [string, string]
  backgroundPattern: string
  cardGlow: string
  buttonShadow: string
  accentGradient: string
}

export interface Theme {
  id: string
  name: string
  emoji: string
  tagline: string
  description: string
  isPremium: boolean
  isNew?: boolean
  pearlPrice?: number
  colors: {
    primary: string
    primaryLight: string
    primaryDark: string
    primaryRgb: string
    secondary: string
    secondaryLight: string
    accent: string
    accentLight: string
    background: string
    backgroundAlt: string
    backgroundCard: string
    backgroundCardHover: string
    backgroundGradientFrom: string
    backgroundGradientTo: string
    surface: string
    surfaceHover: string
    text: string
    textMuted: string
    textSubtle: string
    border: string
    borderLight: string
    success: string
    warning: string
    error: string
    highlight: string
    glow: string
  }
  gradients: {
    primary: string
    primaryReverse: string
    premium: string
    card: string
    cardHover: string
    button: string
    buttonHover: string
    hero: string
    orb1: string
    orb2: string
    orb3: string
    text: string
    border: string
  }
  emojis: ThemeEmojis
  greetings: ThemeGreetings
  quotes: ThemeQuotes
  visuals: ThemeVisuals
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌙 MIDNIGHT
// ═══════════════════════════════════════════════════════════════════════════
const MIDNIGHT: Theme = {
  id: "midnight",
  name: "Midnight",
  emoji: "🌙",
  tagline: "Beleza sob as estrelas",
  description: "Tema padrão, elegante e acolhedor",
  isPremium: false,
  colors: {
    primary: "#a855f7", primaryLight: "#c084fc", primaryDark: "#7c3aed", primaryRgb: "168, 85, 247",
    secondary: "#ec4899", secondaryLight: "#f472b6", accent: "#f59e0b", accentLight: "#fbbf24",
    background: "#0a0612", backgroundAlt: "#0f0a1a", backgroundCard: "#150d20", backgroundCardHover: "#1a1128",
    backgroundGradientFrom: "#0a0612", backgroundGradientTo: "#150a24",
    surface: "#1a1025", surfaceHover: "#251538",
    text: "#ffffff", textMuted: "#a1a1aa", textSubtle: "#71717a",
    border: "rgba(168, 85, 247, 0.2)", borderLight: "rgba(168, 85, 247, 0.1)",
    success: "#10b981", warning: "#f59e0b", error: "#ef4444",
    highlight: "#c084fc", glow: "rgba(168, 85, 247, 0.5)",
  },
  gradients: {
    primary: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)",
    primaryReverse: "linear-gradient(135deg, #ec4899 0%, #a855f7 100%)",
    premium: "linear-gradient(135deg, #f59e0b 0%, #ec4899 50%, #a855f7 100%)",
    card: "linear-gradient(180deg, rgba(168, 85, 247, 0.08) 0%, rgba(236, 72, 153, 0.03) 100%)",
    cardHover: "linear-gradient(180deg, rgba(168, 85, 247, 0.15) 0%, rgba(236, 72, 153, 0.08) 100%)",
    button: "linear-gradient(135deg, #a855f7 0%, #9333ea 100%)",
    buttonHover: "linear-gradient(135deg, #c084fc 0%, #a855f7 100%)",
    hero: "radial-gradient(ellipse at top, rgba(168, 85, 247, 0.15) 0%, transparent 70%)",
    orb1: "radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(124, 58, 237, 0.35) 0%, transparent 70%)",
    text: "linear-gradient(135deg, #ffffff 0%, #c084fc 100%)",
    border: "linear-gradient(135deg, rgba(168, 85, 247, 0.5) 0%, rgba(236, 72, 153, 0.3) 100%)",
  },
  emojis: { sparkle: "✨", heart: "💜", star: "⭐", flower: "🌸", magic: "🔮", celebration: "🎉", gem: "💎", nature: "🦋", crown: "👑", moon: "🌙" },
  greetings: {
    morning: ["Bom dia, Querida", "O sol nasceu pra você", "Manhã abençoada", "Acorda, princesa"],
    afternoon: ["Boa tarde, Querida", "Como está sua tarde?", "Momento de brilhar", "Tarde especial"],
    evening: ["Boa noite, Querida", "A noite é sua", "Hora de relaxar", "Você merece descanso"],
    night: ["Noite mágica, Querida", "Sob as estrelas", "Sonhos doces", "A lua cuida de você"],
    nickname: "Querida",
    compliments: ["Você está radiante hoje", "Sua energia é contagiante", "Você é mais forte do que imagina", "Continue brilhando", "O universo conspira a seu favor"],
  },
  quotes: {
    motivation: ["Pequenos passos criam grandes transformações ✨", "Você é feita de luz das estrelas 🌟", "Sua jornada é única e especial 💜"],
    selfCare: ["Cuide de você como cuida de quem ama 🌸", "Você merece esse momento 💜", "Autocuidado é um ato de amor próprio"],
    celebration: ["Você conseguiu! Continue assim 🎉", "Mais uma conquista na sua jornada ⭐", "Orgulho de você! 💜"],
  },
  visuals: {
    orbColors: ["rgba(168,85,247,0.4)", "rgba(236,72,153,0.3)", "rgba(124,58,237,0.35)"],
    particleColor: "rgba(168, 85, 247, 0.6)",
    glowColor: "rgba(168, 85, 247, 0.4)",
    shimmerColors: ["rgba(168,85,247,0.1)", "rgba(236,72,153,0.1)"],
    backgroundPattern: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23a855f7' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
    cardGlow: "0 0 40px rgba(168, 85, 247, 0.15)",
    buttonShadow: "0 4px 20px rgba(168, 85, 247, 0.4)",
    accentGradient: "linear-gradient(90deg, #a855f7, #ec4899, #a855f7)",
  },
}

// ═══════════════════════════════════════════════════════════════════════════
// 💜 LAVANDA
// ═══════════════════════════════════════════════════════════════════════════
const LAVANDA: Theme = {
  id: "lavanda",
  name: "Lavanda",
  emoji: "💜",
  tagline: "Paz interior em cada momento",
  description: "Tons suaves que acalmam a mente",
  isPremium: false,
  colors: {
    primary: "#8b5cf6", primaryLight: "#a78bfa", primaryDark: "#6d28d9", primaryRgb: "139, 92, 246",
    secondary: "#c4b5fd", secondaryLight: "#ddd6fe", accent: "#e879f9", accentLight: "#f0abfc",
    background: "#0f0b1a", backgroundAlt: "#140f22", backgroundCard: "#1a1428", backgroundCardHover: "#221a35",
    backgroundGradientFrom: "#0f0b1a", backgroundGradientTo: "#1a1030",
    surface: "#1e1730", surfaceHover: "#2a2040",
    text: "#f5f3ff", textMuted: "#a8a0c8", textSubtle: "#7c72a0",
    border: "rgba(139, 92, 246, 0.25)", borderLight: "rgba(139, 92, 246, 0.12)",
    success: "#34d399", warning: "#fbbf24", error: "#f87171",
    highlight: "#c4b5fd", glow: "rgba(139, 92, 246, 0.5)",
  },
  gradients: {
    primary: "linear-gradient(135deg, #8b5cf6 0%, #c4b5fd 100%)",
    primaryReverse: "linear-gradient(135deg, #c4b5fd 0%, #8b5cf6 100%)",
    premium: "linear-gradient(135deg, #ddd6fe 0%, #8b5cf6 50%, #6d28d9 100%)",
    card: "linear-gradient(180deg, rgba(139, 92, 246, 0.1) 0%, rgba(196, 181, 253, 0.04) 100%)",
    cardHover: "linear-gradient(180deg, rgba(139, 92, 246, 0.18) 0%, rgba(196, 181, 253, 0.08) 100%)",
    button: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
    buttonHover: "linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)",
    hero: "radial-gradient(ellipse at top, rgba(139, 92, 246, 0.2) 0%, transparent 70%)",
    orb1: "radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(196, 181, 253, 0.3) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(232, 121, 249, 0.25) 0%, transparent 70%)",
    text: "linear-gradient(135deg, #f5f3ff 0%, #c4b5fd 100%)",
    border: "linear-gradient(135deg, rgba(139, 92, 246, 0.5) 0%, rgba(196, 181, 253, 0.3) 100%)",
  },
  emojis: { sparkle: "💫", heart: "💜", star: "🌟", flower: "💐", magic: "🪻", celebration: "🎊", gem: "💎", nature: "🦄", crown: "👸", moon: "🌛" },
  greetings: {
    morning: ["Bom dia, Flor", "Manhã suave pra você", "Que seu dia seja leve", "Acordou linda"],
    afternoon: ["Boa tarde, Flor", "Tarde tranquila", "Respire fundo e relaxe", "Momento de paz"],
    evening: ["Boa noite, Flor", "Noite serena", "Hora de desacelerar", "Paz interior"],
    night: ["Doces sonhos, Flor", "Descanse bem", "Noite de renovação", "Durma com calma"],
    nickname: "Flor",
    compliments: ["Sua serenidade é inspiradora", "Você transmite paz", "Sua calma é sua força", "Você é um porto seguro", "Sua presença acalma"],
  },
  quotes: {
    motivation: ["A calma é seu superpoder 💫", "Na suavidade está a força 💜", "Respire e confie no processo"],
    selfCare: ["Permita-se momentos de quietude 🪻", "Sua paz interior é prioridade", "Desacelere, você merece 💜"],
    celebration: ["Conquista merecida! 🎊", "Você está evoluindo lindamente", "Passo a passo, você chega lá 💜"],
  },
  visuals: {
    orbColors: ["rgba(139,92,246,0.35)", "rgba(196,181,253,0.3)", "rgba(232,121,249,0.25)"],
    particleColor: "rgba(139, 92, 246, 0.5)",
    glowColor: "rgba(139, 92, 246, 0.4)",
    shimmerColors: ["rgba(139,92,246,0.08)", "rgba(196,181,253,0.08)"],
    backgroundPattern: `url("data:image/svg+xml,%3Csvg width='52' height='26' viewBox='0 0 52 26' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238b5cf6' fill-opacity='0.03'%3E%3Cpath d='M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
    cardGlow: "0 0 40px rgba(139, 92, 246, 0.12)",
    buttonShadow: "0 4px 20px rgba(139, 92, 246, 0.35)",
    accentGradient: "linear-gradient(90deg, #8b5cf6, #c4b5fd, #8b5cf6)",
  },
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌹 ROSE GOLD
// ═══════════════════════════════════════════════════════════════════════════
const ROSE_GOLD: Theme = {
  id: "rose-gold",
  name: "Rose Gold",
  emoji: "🌹",
  tagline: "Elegância que encanta",
  description: "Elegância e feminilidade em cada detalhe",
  isPremium: true,
  pearlPrice: 100,
  isNew: true,
  colors: {
    primary: "#f43f5e", primaryLight: "#fb7185", primaryDark: "#e11d48", primaryRgb: "244, 63, 94",
    secondary: "#fda4af", secondaryLight: "#fecdd3", accent: "#f9a8d4", accentLight: "#fbcfe8",
    background: "#120a0c", backgroundAlt: "#180e11", backgroundCard: "#201418", backgroundCardHover: "#2a1a1f",
    backgroundGradientFrom: "#120a0c", backgroundGradientTo: "#1f0f14",
    surface: "#251519", surfaceHover: "#321c22",
    text: "#fff1f2", textMuted: "#d4a0a8", textSubtle: "#a87580",
    border: "rgba(244, 63, 94, 0.25)", borderLight: "rgba(244, 63, 94, 0.12)",
    success: "#34d399", warning: "#fbbf24", error: "#f87171",
    highlight: "#fda4af", glow: "rgba(244, 63, 94, 0.5)",
  },
  gradients: {
    primary: "linear-gradient(135deg, #f43f5e 0%, #fda4af 100%)",
    primaryReverse: "linear-gradient(135deg, #fda4af 0%, #f43f5e 100%)",
    premium: "linear-gradient(135deg, #fecdd3 0%, #f43f5e 50%, #e11d48 100%)",
    card: "linear-gradient(180deg, rgba(244, 63, 94, 0.1) 0%, rgba(253, 164, 175, 0.04) 100%)",
    cardHover: "linear-gradient(180deg, rgba(244, 63, 94, 0.18) 0%, rgba(253, 164, 175, 0.08) 100%)",
    button: "linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)",
    buttonHover: "linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)",
    hero: "radial-gradient(ellipse at top, rgba(244, 63, 94, 0.18) 0%, transparent 70%)",
    orb1: "radial-gradient(circle, rgba(244, 63, 94, 0.35) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(253, 164, 175, 0.3) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(249, 168, 212, 0.28) 0%, transparent 70%)",
    text: "linear-gradient(135deg, #fff1f2 0%, #fda4af 100%)",
    border: "linear-gradient(135deg, rgba(244, 63, 94, 0.5) 0%, rgba(253, 164, 175, 0.3) 100%)",
  },
  emojis: { sparkle: "💖", heart: "❤️", star: "🌟", flower: "🌹", magic: "💝", celebration: "🎀", gem: "💎", nature: "🦢", crown: "👑", moon: "🌸" },
  greetings: {
    morning: ["Bom dia, Princesa", "Acordou radiante", "Manhã de rainha", "O dia é seu, linda"],
    afternoon: ["Boa tarde, Princesa", "Tarde elegante", "Brilhando como sempre", "Você arrasa"],
    evening: ["Boa noite, Princesa", "Noite de gala", "Hora de reinar", "Elegância pura"],
    night: ["Durma bem, Princesa", "Sonhos de realeza", "Descanse com glamour", "Noite de beleza"],
    nickname: "Princesa",
    compliments: ["Você é pura elegância", "Seu brilho é único", "Rainha da sua vida", "Sofisticação em pessoa", "Você inspira"],
  },
  quotes: {
    motivation: ["Você nasceu para brilhar 💖", "Elegância é atitude 🌹", "Rainha da sua própria história"],
    selfCare: ["Você merece o melhor 💝", "Cuide-se como a rainha que é", "Momento de se mimar 🌹"],
    celebration: ["Arrasou, Princesa! 🎀", "Vitória com elegância", "Mais uma coroa conquistada 👑"],
  },
  visuals: {
    orbColors: ["rgba(244,63,94,0.35)", "rgba(253,164,175,0.3)", "rgba(249,168,212,0.28)"],
    particleColor: "rgba(244, 63, 94, 0.5)",
    glowColor: "rgba(244, 63, 94, 0.4)",
    shimmerColors: ["rgba(244,63,94,0.08)", "rgba(253,164,175,0.08)"],
    backgroundPattern: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f43f5e' fill-opacity='0.03'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
    cardGlow: "0 0 40px rgba(244, 63, 94, 0.12)",
    buttonShadow: "0 4px 20px rgba(244, 63, 94, 0.4)",
    accentGradient: "linear-gradient(90deg, #f43f5e, #fda4af, #f43f5e)",
  },
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌊 OCEAN
// ═══════════════════════════════════════════════════════════════════════════
const OCEAN: Theme = {
  id: "ocean",
  name: "Ocean",
  emoji: "🌊",
  tagline: "Profundidade da alma",
  description: "Profundidade e serenidade do mar",
  isPremium: true,
  pearlPrice: 100,
  colors: {
    primary: "#06b6d4", primaryLight: "#22d3ee", primaryDark: "#0891b2", primaryRgb: "6, 182, 212",
    secondary: "#67e8f9", secondaryLight: "#a5f3fc", accent: "#38bdf8", accentLight: "#7dd3fc",
    background: "#061318", backgroundAlt: "#0a1a22", backgroundCard: "#0f2330", backgroundCardHover: "#152c3c",
    backgroundGradientFrom: "#061318", backgroundGradientTo: "#0c2233",
    surface: "#132838", surfaceHover: "#1a3548",
    text: "#ecfeff", textMuted: "#7dd3e8", textSubtle: "#5aafbf",
    border: "rgba(6, 182, 212, 0.25)", borderLight: "rgba(6, 182, 212, 0.12)",
    success: "#34d399", warning: "#fbbf24", error: "#f87171",
    highlight: "#67e8f9", glow: "rgba(6, 182, 212, 0.5)",
  },
  gradients: {
    primary: "linear-gradient(135deg, #06b6d4 0%, #67e8f9 100%)",
    primaryReverse: "linear-gradient(135deg, #67e8f9 0%, #06b6d4 100%)",
    premium: "linear-gradient(135deg, #a5f3fc 0%, #06b6d4 50%, #0891b2 100%)",
    card: "linear-gradient(180deg, rgba(6, 182, 212, 0.1) 0%, rgba(103, 232, 249, 0.04) 100%)",
    cardHover: "linear-gradient(180deg, rgba(6, 182, 212, 0.18) 0%, rgba(103, 232, 249, 0.08) 100%)",
    button: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
    buttonHover: "linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)",
    hero: "radial-gradient(ellipse at top, rgba(6, 182, 212, 0.18) 0%, transparent 70%)",
    orb1: "radial-gradient(circle, rgba(6, 182, 212, 0.35) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(103, 232, 249, 0.3) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, transparent 70%)",
    text: "linear-gradient(135deg, #ecfeff 0%, #67e8f9 100%)",
    border: "linear-gradient(135deg, rgba(6, 182, 212, 0.5) 0%, rgba(103, 232, 249, 0.3) 100%)",
  },
  emojis: { sparkle: "✨", heart: "💙", star: "⭐", flower: "🐚", magic: "🔱", celebration: "🎊", gem: "💎", nature: "🐬", crown: "👑", moon: "🌊" },
  greetings: {
    morning: ["Bom dia, Sereia", "Manhã de marés calmas", "O oceano te saúda", "Desperte com as ondas"],
    afternoon: ["Boa tarde, Sereia", "Tarde de águas tranquilas", "Flua com a maré", "Mergulhe em você"],
    evening: ["Boa noite, Sereia", "Noite de mar calmo", "As ondas te acompanham", "Profundidade e paz"],
    night: ["Durma bem, Sereia", "Sonhe com o oceano", "Descanso nas profundezas", "O mar te embala"],
    nickname: "Sereia",
    compliments: ["Você tem a força do oceano", "Sua essência é profunda", "Flui com graça", "Misteriosa e bela", "Sua calma é oceânica"],
  },
  quotes: {
    motivation: ["Seja como o oceano: profunda e serena 🌊", "As ondas sempre voltam, você também 💙", "Na profundidade está a sabedoria"],
    selfCare: ["Mergulhe em si mesma 🐚", "Deixe a água lavar suas preocupações", "Momento de renovação 🌊"],
    celebration: ["Você surfou essa onda! 🎊", "Vitória oceânica! 💙", "A maré está a seu favor!"],
  },
  visuals: {
    orbColors: ["rgba(6,182,212,0.35)", "rgba(103,232,249,0.3)", "rgba(56,189,248,0.28)"],
    particleColor: "rgba(6, 182, 212, 0.5)",
    glowColor: "rgba(6, 182, 212, 0.4)",
    shimmerColors: ["rgba(6,182,212,0.08)", "rgba(103,232,249,0.08)"],
    backgroundPattern: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 13.278 60.562 12 50 12c-10.626 0-16.855 1.397-26.66 5.063l-1.767.662c-2.475.923-4.66 1.674-6.724 2.275h6.335zm0-20C13.258 2.892 8.077 4 0 4V2c5.744 0 9.951-.574 14.85-2h6.334zM77.38 0C85.239 2.966 90.502 4 100 4V2c-6.842 0-11.386-.542-16.396-2h-6.225zM0 14c8.44 0 13.718-1.21 22.272-4.402l1.768-.661C33.64 5.347 39.647 4 50 4c10.271 0 15.362 1.222 24.629 4.928C84.112 12.722 89.438 14 100 14v-2c-10.271 0-15.362-1.222-24.629-4.928C65.888 3.278 60.562 2 50 2 39.374 2 33.145 3.397 23.34 7.063l-1.767.662C13.223 10.84 8.163 12 0 12v2z' fill='%2306b6d4' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E")`,
    cardGlow: "0 0 40px rgba(6, 182, 212, 0.12)",
    buttonShadow: "0 4px 20px rgba(6, 182, 212, 0.4)",
    accentGradient: "linear-gradient(90deg, #06b6d4, #67e8f9, #06b6d4)",
  },
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌿 FOREST
// ═══════════════════════════════════════════════════════════════════════════
const FOREST: Theme = {
  id: "forest",
  name: "Forest",
  emoji: "🌿",
  tagline: "Enraizada na natureza",
  description: "Conexão com a natureza e equilíbrio",
  isPremium: true,
  pearlPrice: 100,
  colors: {
    primary: "#10b981", primaryLight: "#34d399", primaryDark: "#059669", primaryRgb: "16, 185, 129",
    secondary: "#6ee7b7", secondaryLight: "#a7f3d0", accent: "#22c55e", accentLight: "#4ade80",
    background: "#060f0b", backgroundAlt: "#0a1810", backgroundCard: "#0f2318", backgroundCardHover: "#152d20",
    backgroundGradientFrom: "#060f0b", backgroundGradientTo: "#0c2015",
    surface: "#132a1c", surfaceHover: "#1a3826",
    text: "#ecfdf5", textMuted: "#86c9a8", textSubtle: "#5aaf88",
    border: "rgba(16, 185, 129, 0.25)", borderLight: "rgba(16, 185, 129, 0.12)",
    success: "#34d399", warning: "#fbbf24", error: "#f87171",
    highlight: "#6ee7b7", glow: "rgba(16, 185, 129, 0.5)",
  },
  gradients: {
    primary: "linear-gradient(135deg, #10b981 0%, #6ee7b7 100%)",
    primaryReverse: "linear-gradient(135deg, #6ee7b7 0%, #10b981 100%)",
    premium: "linear-gradient(135deg, #a7f3d0 0%, #10b981 50%, #059669 100%)",
    card: "linear-gradient(180deg, rgba(16, 185, 129, 0.1) 0%, rgba(110, 231, 183, 0.04) 100%)",
    cardHover: "linear-gradient(180deg, rgba(16, 185, 129, 0.18) 0%, rgba(110, 231, 183, 0.08) 100%)",
    button: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    buttonHover: "linear-gradient(135deg, #34d399 0%, #10b981 100%)",
    hero: "radial-gradient(ellipse at top, rgba(16, 185, 129, 0.18) 0%, transparent 70%)",
    orb1: "radial-gradient(circle, rgba(16, 185, 129, 0.35) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(110, 231, 183, 0.3) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(34, 197, 94, 0.28) 0%, transparent 70%)",
    text: "linear-gradient(135deg, #ecfdf5 0%, #6ee7b7 100%)",
    border: "linear-gradient(135deg, rgba(16, 185, 129, 0.5) 0%, rgba(110, 231, 183, 0.3) 100%)",
  },
  emojis: { sparkle: "✨", heart: "💚", star: "🌟", flower: "🌷", magic: "🍀", celebration: "🎋", gem: "💎", nature: "🦜", crown: "👑", moon: "🌿" },
  greetings: {
    morning: ["Bom dia, Ninfa", "Manhã de orvalho", "A floresta te abraça", "Desperte com a natureza"],
    afternoon: ["Boa tarde, Ninfa", "Tarde entre as árvores", "Respire o verde", "Conexão natural"],
    evening: ["Boa noite, Ninfa", "Noite na floresta", "Os vagalumes te guiam", "Paz silvestre"],
    night: ["Durma bem, Ninfa", "Sonhos verdejantes", "A floresta te protege", "Descanso natural"],
    nickname: "Ninfa",
    compliments: ["Você floresce a cada dia", "Sua energia é pura", "Enraizada e forte", "Beleza natural", "Você é renovação"],
  },
  quotes: {
    motivation: ["Cresça como as árvores: devagar e forte 🌿", "Suas raízes são profundas 💚", "A natureza não tem pressa"],
    selfCare: ["Reconecte-se com sua essência 🍀", "Respire ar puro", "Momento de enraizar 🌿"],
    celebration: ["Você floresceu! 🎋", "Colheita merecida 💚", "A natureza celebra você!"],
  },
  visuals: {
    orbColors: ["rgba(16,185,129,0.35)", "rgba(110,231,183,0.3)", "rgba(34,197,94,0.28)"],
    particleColor: "rgba(16, 185, 129, 0.5)",
    glowColor: "rgba(16, 185, 129, 0.4)",
    shimmerColors: ["rgba(16,185,129,0.08)", "rgba(110,231,183,0.08)"],
    backgroundPattern: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='105' viewBox='0 0 80 105'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%2310b981' fill-opacity='0.03'%3E%3Cpath d='M20 10a5 5 0 0 1 10 0v50a5 5 0 0 1-10 0V10zm15 35a5 5 0 0 1 10 0v50a5 5 0 0 1-10 0V45zM20 75a5 5 0 0 1 10 0v20a5 5 0 0 1-10 0V75zm30-65a5 5 0 0 1 10 0v50a5 5 0 0 1-10 0V10zm0 65a5 5 0 0 1 10 0v20a5 5 0 0 1-10 0V75zM35 10a5 5 0 0 1 10 0v20a5 5 0 0 1-10 0V10zM5 45a5 5 0 0 1 10 0v50a5 5 0 0 1-10 0V45zm0-35a5 5 0 0 1 10 0v20a5 5 0 0 1-10 0V10zm60 35a5 5 0 0 1 10 0v50a5 5 0 0 1-10 0V45zm0-35a5 5 0 0 1 10 0v20a5 5 0 0 1-10 0V10z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
    cardGlow: "0 0 40px rgba(16, 185, 129, 0.12)",
    buttonShadow: "0 4px 20px rgba(16, 185, 129, 0.4)",
    accentGradient: "linear-gradient(90deg, #10b981, #6ee7b7, #10b981)",
  },
}

// ═══════════════════════════════════════════════════════════════════════════
// ✨ GOLD LUXURY
// ═══════════════════════════════════════════════════════════════════════════
const GOLD_LUXURY: Theme = {
  id: "gold-luxury",
  name: "Gold Luxury",
  emoji: "✨",
  tagline: "Brilhe como ouro",
  description: "Opulência e sofisticação dourada",
  isPremium: true,
  pearlPrice: 150,
  isNew: true,
  colors: {
    primary: "#f59e0b", primaryLight: "#fbbf24", primaryDark: "#d97706", primaryRgb: "245, 158, 11",
    secondary: "#fcd34d", secondaryLight: "#fde68a", accent: "#fbbf24", accentLight: "#fde047",
    background: "#0f0c06", backgroundAlt: "#16120a", backgroundCard: "#1f1a0f", backgroundCardHover: "#292214",
    backgroundGradientFrom: "#0f0c06", backgroundGradientTo: "#1a1508",
    surface: "#241d10", surfaceHover: "#302818",
    text: "#fefce8", textMuted: "#d4c590", textSubtle: "#a89860",
    border: "rgba(245, 158, 11, 0.25)", borderLight: "rgba(245, 158, 11, 0.12)",
    success: "#34d399", warning: "#fbbf24", error: "#f87171",
    highlight: "#fcd34d", glow: "rgba(245, 158, 11, 0.5)",
  },
  gradients: {
    primary: "linear-gradient(135deg, #f59e0b 0%, #fcd34d 100%)",
    primaryReverse: "linear-gradient(135deg, #fcd34d 0%, #f59e0b 100%)",
    premium: "linear-gradient(135deg, #fde68a 0%, #f59e0b 50%, #d97706 100%)",
    card: "linear-gradient(180deg, rgba(245, 158, 11, 0.1) 0%, rgba(252, 211, 77, 0.04) 100%)",
    cardHover: "linear-gradient(180deg, rgba(245, 158, 11, 0.18) 0%, rgba(252, 211, 77, 0.08) 100%)",
    button: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    buttonHover: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
    hero: "radial-gradient(ellipse at top, rgba(245, 158, 11, 0.18) 0%, transparent 70%)",
    orb1: "radial-gradient(circle, rgba(245, 158, 11, 0.35) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(252, 211, 77, 0.3) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(251, 191, 36, 0.28) 0%, transparent 70%)",
    text: "linear-gradient(135deg, #fefce8 0%, #fcd34d 100%)",
    border: "linear-gradient(135deg, rgba(245, 158, 11, 0.5) 0%, rgba(252, 211, 77, 0.3) 100%)",
  },
  emojis: { sparkle: "✨", heart: "💛", star: "⭐", flower: "🌻", magic: "🏆", celebration: "🎉", gem: "💎", nature: "🦁", crown: "👑", moon: "🌟" },
  greetings: {
    morning: ["Bom dia, Rainha", "Manhã dourada", "Brilhe hoje", "O sol é seu"],
    afternoon: ["Boa tarde, Rainha", "Tarde de ouro", "Continue brilhando", "Você é luxo"],
    evening: ["Boa noite, Rainha", "Noite de glamour", "Hora de reinar", "Elegância noturna"],
    night: ["Durma bem, Rainha", "Sonhos dourados", "Descanso real", "Até o sol te inveja"],
    nickname: "Rainha",
    compliments: ["Você é puro ouro", "Seu brilho ofusca", "Riqueza interior", "Majestade em pessoa", "Nasceu para reinar"],
  },
  quotes: {
    motivation: ["Você vale ouro ✨", "Brilhe sem medo 👑", "Nasceu para a grandeza"],
    selfCare: ["Trate-se como realeza 🏆", "Você merece o luxo", "Autocuidado real ✨"],
    celebration: ["Conquista de ouro! 🎉", "Você é campeã! 🏆", "O trono é seu! 👑"],
  },
  visuals: {
    orbColors: ["rgba(245,158,11,0.35)", "rgba(252,211,77,0.3)", "rgba(251,191,36,0.28)"],
    particleColor: "rgba(245, 158, 11, 0.5)",
    glowColor: "rgba(245, 158, 11, 0.4)",
    shimmerColors: ["rgba(245,158,11,0.1)", "rgba(252,211,77,0.1)"],
    backgroundPattern: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
    cardGlow: "0 0 40px rgba(245, 158, 11, 0.15)",
    buttonShadow: "0 4px 20px rgba(245, 158, 11, 0.4)",
    accentGradient: "linear-gradient(90deg, #f59e0b, #fcd34d, #f59e0b)",
  },
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTAÇÃO
// ═══════════════════════════════════════════════════════════════════════════
export const THEMES: Theme[] = [MIDNIGHT, LAVANDA, ROSE_GOLD, OCEAN, FOREST, GOLD_LUXURY]

const THEME_STORAGE_KEY = "levia_active_theme"
const PURCHASED_THEMES_KEY = "levia_purchased_themes"

export function getActiveTheme(): Theme {
  if (typeof window === "undefined") return THEMES[0]
  const savedThemeId = localStorage.getItem(THEME_STORAGE_KEY)
  if (savedThemeId) {
    const theme = THEMES.find(t => t.id === savedThemeId)
    if (theme) return theme
  }
  return THEMES[0]
}

export function setActiveTheme(themeId: string): boolean {
  if (typeof window === "undefined") return false
  const theme = THEMES.find(t => t.id === themeId)
  if (!theme) return false
  if (theme.isPremium && !isThemeUnlocked(themeId)) return false
  localStorage.setItem(THEME_STORAGE_KEY, themeId)
  applyTheme(theme)
  return true
}

export function isThemeUnlocked(themeId: string): boolean {
  if (typeof window === "undefined") return false
  const theme = THEMES.find(t => t.id === themeId)
  if (!theme) return false
  if (!theme.isPremium) return true
  const isPremium = localStorage.getItem("levia_is_premium") === "true"
  if (isPremium) return true
  return getPurchasedThemes().includes(themeId)
}

export function getPurchasedThemes(): string[] {
  if (typeof window === "undefined") return []
  const saved = localStorage.getItem(PURCHASED_THEMES_KEY)
  if (saved) { try { return JSON.parse(saved) } catch { return [] } }
  return []
}

export function purchaseTheme(themeId: string): boolean {
  const theme = THEMES.find(t => t.id === themeId)
  if (!theme) return false
  const purchasedThemes = getPurchasedThemes()
  if (!purchasedThemes.includes(themeId)) {
    purchasedThemes.push(themeId)
    localStorage.setItem(PURCHASED_THEMES_KEY, JSON.stringify(purchasedThemes))
  }
  return true
}

export function applyTheme(theme: Theme): void {
  if (typeof window === "undefined") return
  const root = document.documentElement
  const body = document.body
  
  // Aplicar TODAS as cores
  Object.entries(theme.colors).forEach(([key, value]) => {
    const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase()
    root.style.setProperty(`--theme-${cssKey}`, value)
  })
  
  // Aplicar gradientes
  Object.entries(theme.gradients).forEach(([key, value]) => {
    const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase()
    root.style.setProperty(`--theme-gradient-${cssKey}`, value)
  })
  
  // Aplicar variáveis visuais
  root.style.setProperty('--theme-card-glow', theme.visuals.cardGlow)
  root.style.setProperty('--theme-button-shadow', theme.visuals.buttonShadow)
  root.style.setProperty('--theme-accent-gradient', theme.visuals.accentGradient)
  root.style.setProperty('--theme-bg-pattern', theme.visuals.backgroundPattern)
  root.style.setProperty('--theme-particle-color', theme.visuals.particleColor)
  root.style.setProperty('--theme-glow-color', theme.visuals.glowColor)
  
  // Classes de tema
  THEMES.forEach(t => { root.classList.remove(`theme-${t.id}`); body.classList.remove(`theme-${t.id}`) })
  root.classList.add(`theme-${theme.id}`)
  body.classList.add(`theme-${theme.id}`)
  
  localStorage.setItem(THEME_STORAGE_KEY, theme.id)
  window.dispatchEvent(new CustomEvent('themeChanged', { detail: theme }))
}

export function getGreeting(theme: Theme): string {
  const hour = new Date().getHours()
  let greetings: string[]
  if (hour >= 5 && hour < 12) greetings = theme.greetings.morning
  else if (hour >= 12 && hour < 18) greetings = theme.greetings.afternoon
  else if (hour >= 18 && hour < 22) greetings = theme.greetings.evening
  else greetings = theme.greetings.night
  return greetings[Math.floor(Math.random() * greetings.length)]
}

export function getRandomQuote(theme: Theme, type: 'motivation' | 'selfCare' | 'celebration' = 'motivation'): string {
  const quotes = theme.quotes[type]
  return quotes[Math.floor(Math.random() * quotes.length)]
}

export function getRandomCompliment(theme: Theme): string {
  return theme.greetings.compliments[Math.floor(Math.random() * theme.greetings.compliments.length)]
}

export function initializeTheme(): Theme {
  if (typeof window === "undefined") return THEMES[0]
  const theme = getActiveTheme()
  applyTheme(theme)
  return theme
}

export function getThemeById(id: string): Theme {
  return THEMES.find(t => t.id === id) || THEMES[0]
}
