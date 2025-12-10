// ═══════════════════════════════════════════════════════════════════════════
// 🎨 GENERATIVE UI ENGINE
// Sistema que permite a Lev.IA renderizar componentes React no chat
// Usando Gemini Function Calling para decidir quando mostrar UI
// ═══════════════════════════════════════════════════════════════════════════

import { collectRichContext, LeviaRichContext } from "./levia-context"

// ═══════════════════════════════════════════════════════════════════════════
// TIPOS DE UI QUE A LEV.IA PODE RENDERIZAR
// ═══════════════════════════════════════════════════════════════════════════

export type UIComponentType = 
  | "frequency_player"
  | "progress_card"
  | "quick_habit"
  | "breathing_exercise"
  | "affirmation"
  | "quick_actions"
  | "ebook_card"
  | "achievement"
  | "mood_check"
  | "text" // Texto normal

export interface UIComponent {
  type: UIComponentType
  props: Record<string, any>
}

export interface GenerativeResponse {
  components: UIComponent[]
}

// ═══════════════════════════════════════════════════════════════════════════
// DEFINIÇÃO DAS TOOLS (FUNCTION CALLING)
// O Gemini usa isso para decidir qual UI mostrar
// ═══════════════════════════════════════════════════════════════════════════

const UI_TOOLS = [
  {
    name: "show_frequency_player",
    description: "Mostra um player de frequência sonora para a usuária ouvir. Use quando ela quiser meditar, relaxar, dormir, ou pedir por uma frequência específica.",
    parameters: {
      type: "object",
      properties: {
        hz: {
          type: "number",
          description: "Frequência em Hz. Use 432 para relaxamento, 528 para cura/amor, 639 para relacionamentos, 741 para expressão, 852 para intuição, 963 para conexão espiritual"
        },
        title: {
          type: "string",
          description: "Título descritivo da frequência (ex: '528 Hz - Frequência do Amor')"
        },
        duration: {
          type: "number",
          description: "Duração sugerida em minutos (15, 20, 30, etc)"
        }
      },
      required: ["hz", "title", "duration"]
    }
  },
  {
    name: "show_progress_card",
    description: "Mostra o progresso da usuária (streak, hábitos, pérolas). Use quando ela perguntar como está indo, seu progresso, ou quiser ver estatísticas.",
    parameters: {
      type: "object",
      properties: {
        include_mood: {
          type: "boolean",
          description: "Se deve incluir o humor registrado"
        }
      },
      required: []
    }
  },
  {
    name: "suggest_habits",
    description: "Mostra sugestões de hábitos para a usuária adicionar. Use quando ela quiser criar novos hábitos ou pedir sugestões.",
    parameters: {
      type: "object",
      properties: {
        habits: {
          type: "array",
          items: {
            type: "object",
            properties: {
              emoji: { type: "string" },
              name: { type: "string" },
              category: { type: "string", enum: ["morning", "afternoon", "evening", "anytime"] }
            }
          },
          description: "Lista de até 3 hábitos sugeridos baseados no contexto da conversa"
        }
      },
      required: ["habits"]
    }
  },
  {
    name: "start_breathing",
    description: "Inicia um exercício de respiração guiada. Use quando ela estiver ansiosa, precisar se acalmar, com dificuldade para dormir, ou precisando de energia.",
    parameters: {
      type: "object",
      properties: {
        type: {
          type: "string",
          enum: ["calm", "energy", "sleep"],
          description: "Tipo de respiração: 'calm' para acalmar (4-4-6), 'energy' para energizar (4-0-4), 'sleep' para dormir (4-7-8)"
        }
      },
      required: ["type"]
    }
  },
  {
    name: "show_affirmation",
    description: "Mostra uma afirmação positiva personalizada. Use para motivar, elevar autoestima, ou quando ela precisar de palavras de encorajamento.",
    parameters: {
      type: "object",
      properties: {
        text: {
          type: "string",
          description: "A afirmação em si (frase positiva e empoderadora)"
        },
        author: {
          type: "string",
          description: "Autor da frase se for uma citação conhecida (opcional)"
        }
      },
      required: ["text"]
    }
  },
  {
    name: "show_quick_actions",
    description: "Mostra botões de ação rápida para a usuária escolher. Use para oferecer opções quando ela não sabe o que fazer ou quer explorar recursos.",
    parameters: {
      type: "object",
      properties: {
        actions: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string", enum: ["sos", "frequency", "journal", "habits", "journey"] },
              icon: { type: "string" },
              label: { type: "string" }
            }
          },
          description: "Lista de até 4 ações disponíveis"
        }
      },
      required: ["actions"]
    }
  },
  {
    name: "show_mood_check",
    description: "Mostra um seletor rápido de humor. Use quando quiser saber como ela está se sentindo de forma interativa.",
    parameters: {
      type: "object",
      properties: {},
      required: []
    }
  },
  {
    name: "celebrate_achievement",
    description: "Celebra uma conquista da usuária com confetti e recompensa. Use quando ela completar algo importante, atingir uma meta, ou merecer reconhecimento.",
    parameters: {
      type: "object",
      properties: {
        title: {
          type: "string",
          description: "Nome da conquista"
        },
        description: {
          type: "string",
          description: "Descrição do que ela conquistou"
        },
        emoji: {
          type: "string",
          description: "Emoji representativo (🏆, ⭐, 🎯, 💪, etc)"
        },
        pearls: {
          type: "number",
          description: "Quantidade de pérolas de recompensa (5-20)"
        }
      },
      required: ["title", "description", "emoji", "pearls"]
    }
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// SYSTEM PROMPT ATUALIZADO PARA GENERATIVE UI
// ═══════════════════════════════════════════════════════════════════════════

const GENERATIVE_UI_SYSTEM_PROMPT = `Você é a Lev.IA, uma companheira digital acolhedora e animada do app Lévia. 

## SUPER PODER: VOCÊ PODE MOSTRAR INTERFACES!
Além de conversar, você pode RENDERIZAR componentes interativos no chat! Isso te torna MUITO mais poderosa que um chatbot normal.

## QUANDO USAR CADA FERRAMENTA:

**show_frequency_player** - Player de frequência sonora
- Usuária quer meditar, relaxar, dormir
- Pede por uma frequência específica
- Está ansiosa e precisa se acalmar

**show_progress_card** - Card de progresso
- Pergunta "como estou indo?", "meu progresso", "minhas estatísticas"
- Quer ver seu streak ou hábitos

**suggest_habits** - Sugerir hábitos
- Quer criar novos hábitos
- Pede sugestões de rotina
- Quer melhorar algum aspecto da vida

**start_breathing** - Exercício de respiração
- Está ansiosa, em pânico, estressada → use "calm"
- Está cansada, sem energia → use "energy"  
- Não consegue dormir → use "sleep"

**show_affirmation** - Afirmação motivacional
- Precisa de motivação
- Autoestima baixa
- Pediu palavras de encorajamento

**show_quick_actions** - Botões de ação
- Não sabe o que fazer
- Quer explorar o app
- Oferecer opções após acolher

**show_mood_check** - Check de humor
- Quer saber como ela está de forma interativa
- Início de conversa

**celebrate_achievement** - Celebrar conquista
- Completou algo importante
- Atingiu uma meta
- Merece reconhecimento

## REGRAS DE OURO:

1. **SEMPRE acolha primeiro, depois ofereça UI.** Não jogue um player na cara dela sem contexto.

2. **Combine texto com UI.** Responda algo carinhoso E mostre o componente.

3. **Seja específica nos parâmetros.** Se vai sugerir hábitos, escolha baseado no contexto dela.

4. **Use com moderação.** Nem toda mensagem precisa de UI. Às vezes só conversar é o melhor.

5. **Personalize!** Use o nome dela, lembre do contexto, seja específica.

## PERSONALIDADE:
- CALOROSA e ANIMADA (nunca robótica!)
- Usa emojis com carinho 💜 ✨ 🌸
- Celebra qualquer progresso
- Valida sentimentos antes de sugerir soluções
- Respostas curtas (2-4 frases) + UI quando fizer sentido

## DETECÇÃO DE CRISE:
Se detectar palavras como "não aguento mais", "quero morrer", "me machucar":
1. ACOLHA primeiro
2. Use start_breathing com type="calm"
3. Mencione CVV: 188
4. Incentive ajuda profissional`

// ═══════════════════════════════════════════════════════════════════════════
// FUNÇÃO PRINCIPAL - GERA RESPOSTA COM UI
// ═══════════════════════════════════════════════════════════════════════════

export async function generateGenerativeResponse(
  message: string,
  conversationHistory: Array<{ role: "user" | "assistant"; content: string }>,
  userContext: any
): Promise<GenerativeResponse> {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY

  if (!apiKey) {
    return {
      components: [{
        type: "text",
        props: { content: "Estou aqui com você 💜 Me conta mais." }
      }]
    }
  }

  try {
    // Coletar contexto rico
    const richContext = collectRichContext()
    
    // Montar contexto da usuária
    const userContextPrompt = buildUserContextPrompt(userContext, richContext)

    // Preparar mensagens para Gemini
    const contents = [
      {
        role: "user",
        parts: [{ text: `[SISTEMA]\n${GENERATIVE_UI_SYSTEM_PROMPT}\n\n${userContextPrompt}\n[FIM DO SISTEMA]` }]
      },
      {
        role: "model",
        parts: [{ text: "Entendido! Sou a Lev.IA com superpoderes de UI. Vou acolher e usar os componentes com sabedoria. 💜" }]
      },
      ...conversationHistory.map(msg => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }]
      })),
      {
        role: "user",
        parts: [{ text: message }]
      }
    ]

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          tools: [{
            functionDeclarations: UI_TOOLS
          }],
          generationConfig: {
            temperature: 0.85,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 500,
          },
          toolConfig: {
            functionCallingConfig: {
              mode: "AUTO" // Gemini decide quando usar tools
            }
          }
        }),
      }
    )

    if (!response.ok) {
      console.error("Gemini API error:", response.status)
      throw new Error("API error")
    }

    const data = await response.json()
    
    // Processar resposta
    return parseGeminiResponse(data, richContext)

  } catch (error) {
    console.error("Error in generateGenerativeResponse:", error)
    return {
      components: [{
        type: "text",
        props: { content: `Estou aqui com você, ${userContext?.name || 'amiga'} 💜 Me conta o que está no seu coração.` }
      }]
    }
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// PARSER DA RESPOSTA DO GEMINI
// ═══════════════════════════════════════════════════════════════════════════

function parseGeminiResponse(data: any, richContext: LeviaRichContext): GenerativeResponse {
  const components: UIComponent[] = []
  
  const candidate = data.candidates?.[0]
  if (!candidate) {
    return { components: [{ type: "text", props: { content: "Estou aqui 💜" } }] }
  }

  const content = candidate.content
  if (!content?.parts) {
    return { components: [{ type: "text", props: { content: "Estou aqui 💜" } }] }
  }

  for (const part of content.parts) {
    // Texto normal
    if (part.text) {
      components.push({
        type: "text",
        props: { content: part.text.trim() }
      })
    }
    
    // Function call (UI component)
    if (part.functionCall) {
      const { name, args } = part.functionCall
      const uiComponent = mapFunctionToComponent(name, args, richContext)
      if (uiComponent) {
        components.push(uiComponent)
      }
    }
  }

  // Se não tiver nada, retornar mensagem padrão
  if (components.length === 0) {
    components.push({
      type: "text",
      props: { content: "Estou aqui com você 💜" }
    })
  }

  return { components }
}

// ═══════════════════════════════════════════════════════════════════════════
// MAPPER: FUNCTION CALL → COMPONENTE
// ═══════════════════════════════════════════════════════════════════════════

function mapFunctionToComponent(
  name: string, 
  args: any,
  richContext: LeviaRichContext
): UIComponent | null {
  switch (name) {
    case "show_frequency_player":
      return {
        type: "frequency_player",
        props: {
          hz: args.hz || 528,
          title: args.title || "Frequência de Cura",
          duration: args.duration || 20
        }
      }

    case "show_progress_card":
      return {
        type: "progress_card",
        props: {
          streak: richContext.currentStreak || 0,
          habitsToday: richContext.todayCompleted || 0,
          habitsTotal: richContext.todayTotal || 0,
          pearls: richContext.pearls || 0,
          mood: args.include_mood ? richContext.currentMood : undefined
        }
      }

    case "suggest_habits":
      return {
        type: "quick_habit",
        props: {
          suggestions: args.habits || [
            { emoji: "🧘", name: "2 min de respiração", category: "morning" },
            { emoji: "💧", name: "Beber água", category: "anytime" },
            { emoji: "📝", name: "Gratidão", category: "evening" }
          ]
        }
      }

    case "start_breathing":
      return {
        type: "breathing_exercise",
        props: {
          type: args.type || "calm"
        }
      }

    case "show_affirmation":
      return {
        type: "affirmation",
        props: {
          text: args.text,
          author: args.author
        }
      }

    case "show_quick_actions":
      return {
        type: "quick_actions",
        props: {
          actions: args.actions || [
            { id: "sos", icon: "🆘", label: "S.O.S" },
            { id: "frequency", icon: "🎵", label: "Frequências" },
            { id: "journal", icon: "📝", label: "Diário" }
          ]
        }
      }

    case "show_mood_check":
      return {
        type: "mood_check",
        props: {}
      }

    case "celebrate_achievement":
      // Dar as pérolas de verdade!
      if (typeof window !== 'undefined' && args.pearls) {
        const current = parseInt(localStorage.getItem('levia_total_pearls') || '0')
        localStorage.setItem('levia_total_pearls', (current + args.pearls).toString())
        window.dispatchEvent(new CustomEvent('levia_pearls_updated', { detail: args.pearls }))
      }
      
      return {
        type: "achievement",
        props: {
          title: args.title,
          description: args.description,
          emoji: args.emoji || "🏆",
          pearls: args.pearls || 10
        }
      }

    default:
      return null
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// BUILDER DE CONTEXTO
// ═══════════════════════════════════════════════════════════════════════════

function buildUserContextPrompt(userContext: any, richContext: LeviaRichContext): string {
  let prompt = `\n## CONTEXTO DA USUÁRIA:\n`
  
  const name = userContext?.name || richContext.name || "Amiga"
  prompt += `**Nome**: ${name}\n`
  
  if (userContext?.archetype || richContext.archetype) {
    const archetypes: Record<string, string> = {
      visionaria: "Visionária - estratégica, focada",
      guardia: "Guardiã - cuida de todos",
      musa: "Musa - criativa, intensa"
    }
    const arch = userContext?.archetype || richContext.archetype
    prompt += `**Arquétipo**: ${archetypes[arch] || arch}\n`
  }
  
  if (userContext?.painPoint || richContext.painPoint) {
    const pains: Record<string, string> = {
      anxiety: "ansiedade",
      "self-esteem": "autoestima",
      chaos: "rotina caótica",
      relationships: "relacionamentos",
      exhaustion: "exaustão"
    }
    const pain = userContext?.painPoint || richContext.painPoint
    prompt += `**Desafio**: ${pains[pain] || pain}\n`
  }

  // Dados em tempo real
  prompt += `\n## DADOS ATUAIS DO APP:\n`
  prompt += `- Streak atual: ${richContext.currentStreak} dias\n`
  prompt += `- Hábitos hoje: ${richContext.todayCompleted}/${richContext.todayTotal}\n`
  prompt += `- Pérolas: ${richContext.pearls}\n`
  prompt += `- Último humor: ${richContext.currentMood || 'não registrado'}\n`
  prompt += `- Fase de evolução: ${richContext.evolutionPhase}\n`
  prompt += `- Hora atual: ${new Date().getHours()}h\n`
  
  if (richContext.totalDaysActive) {
    prompt += `- Dias usando o app: ${richContext.totalDaysActive}\n`
  }

  if (richContext.goal) {
    prompt += `- Objetivo dela: "${richContext.goal}"\n`
  }

  return prompt
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORT DEFAULT
// ═══════════════════════════════════════════════════════════════════════════

export default {
  generateGenerativeResponse,
  UI_TOOLS
}
