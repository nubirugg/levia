"use client"

/**
 * 🚀 LEVIA CHAT GENERATIVE
 * Chat com superpoderes de UI - pode renderizar componentes interativos!
 */

import { useState, useRef, useEffect, useCallback } from "react"
import { useUserStore } from "@/lib/store"
import { 
  Send, ArrowLeft, Loader2, Sparkles, 
  MessageCircle, Zap
} from "lucide-react"
import { LeviaLogo } from "@/components/levia-logo"
import { loadUserContext } from "@/lib/levia-ai"
import { generateGenerativeResponse, UIComponent } from "@/lib/generative-ui"
import { LeviaIntroModal } from "@/components/levia-intro-modal"
import { cn } from "@/lib/utils"

// Componentes de UI
import {
  FrequencyPlayer,
  ProgressCard,
  QuickHabit,
  BreathingExercise,
  AffirmationCard,
  QuickActions,
  EbookCard,
  AchievementCard,
  MoodQuickCheck
} from "@/components/chat-ui-components"

interface LeviaChatGenerativeProps {
  initialMood?: string
  initialNote?: string
  onBack: () => void
  onShowPaywall: () => void
  onNavigate?: (page: string) => void
}

interface Message {
  id: string
  role: "user" | "levia"
  components: UIComponent[]
  timestamp: Date
}

// Frases de typing
const typingPhrases = [
  "Lévia está preparando algo especial...",
  "Criando uma experiência única...",
  "Conectando com sua energia...",
  "✨ Magia acontecendo...",
]

export function LeviaChatGenerative({ 
  initialMood, 
  initialNote, 
  onBack, 
  onShowPaywall,
  onNavigate 
}: LeviaChatGenerativeProps) {
  const { user, canUseLevIA, incrementLeviaMessages, getRemainingLeviaMessages } = useUserStore()
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [userContext, setUserContext] = useState<any>(null)
  const [showIntroModal, setShowIntroModal] = useState(false)
  const [typingPhrase, setTypingPhrase] = useState(typingPhrases[0])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const remainingMessages = getRemainingLeviaMessages()
  const isPremium = user?.isPremium

  // Verificar intro modal
  useEffect(() => {
    const hasSeenIntro = localStorage.getItem('levia_intro_seen')
    if (!hasSeenIntro) {
      setShowIntroModal(true)
    }
  }, [])

  // Rotate typing phrases
  useEffect(() => {
    if (!isTyping) return
    const interval = setInterval(() => {
      setTypingPhrase(typingPhrases[Math.floor(Math.random() * typingPhrases.length)])
    }, 2000)
    return () => clearInterval(interval)
  }, [isTyping])

  // Inicializar chat
  useEffect(() => {
    const initChat = async () => {
      const context = loadUserContext()
      setUserContext(context)

      // Gerar primeira mensagem baseada no contexto
      const greeting = await generateFirstMessage(context, initialMood, initialNote)
      
      setMessages([{
        id: "1",
        role: "levia",
        components: greeting,
        timestamp: new Date(),
      }])
      setIsLoading(false)
    }

    initChat()
  }, [initialMood, initialNote])

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  // Gerar primeira mensagem
  const generateFirstMessage = async (
    context: any, 
    mood?: string, 
    note?: string
  ): Promise<UIComponent[]> => {
    const name = context?.name || "Querida"
    const hour = new Date().getHours()
    
    let greeting = ""
    if (hour < 12) greeting = `Bom dia, ${name}! ☀️`
    else if (hour < 18) greeting = `Boa tarde, ${name}! 🌸`
    else greeting = `Boa noite, ${name}! 🌙`

    const components: UIComponent[] = []

    // Se veio do check-in com humor
    if (mood && note) {
      const moodResponses: Record<string, string> = {
        otima: `${greeting}\n\nQue alegria sentir sua energia positiva! ✨ Você registrou que está se sentindo ótima${note ? ` e compartilhou: "${note}"` : ""}.\n\nConta mais sobre o que está deixando seu dia tão especial?`,
        bem: `${greeting}\n\nQue bom que você está bem! 💜 ${note ? `Vi que você escreveu: "${note}". ` : ""}O que está contribuindo para esse momento de equilíbrio?`,
        neutra: `${greeting}\n\nVocê está num momento neutro${note ? ` e compartilhou: "${note}"` : ""}. Às vezes esses momentos são convites para reflexão. 🌸\n\nQuer conversar sobre algo?`,
        mal: `${greeting}\n\nObrigada por ser honesta comigo. 💜 Percebo que você não está se sentindo muito bem${note ? ` e escreveu: "${note}"` : ""}.\n\nEstou aqui para te ouvir sem julgamentos. O que está pesando no seu coração?`,
        pessima: `${greeting}\n\nSinto muito que você esteja passando por um momento difícil. 💜 ${note ? `Você compartilhou: "${note}". ` : ""}\n\nQuero que saiba que você não está sozinha. Estou aqui para te acolher.`
      }
      
      components.push({
        type: "text",
        props: { content: moodResponses[mood] || moodResponses.neutra }
      })

      // Se estiver mal, oferecer respiração
      if (mood === "mal" || mood === "pessima") {
        components.push({
          type: "breathing_exercise",
          props: { type: "calm" }
        })
      }

      return components
    }

    // Primeira mensagem normal com UI
    components.push({
      type: "text",
      props: { 
        content: `${greeting}\n\nSou a Lev.IA, sua companheira de autocuidado. 💜\n\nPosso fazer muito mais do que conversar - posso te mostrar frequências para meditar, exercícios de respiração, seu progresso e muito mais!\n\nComo você está se sentindo agora?`
      }
    })

    // Mostrar check de humor interativo
    components.push({
      type: "mood_check",
      props: {}
    })

    return components
  }

  // Handler de envio
  const handleSend = async () => {
    if (!input.trim() || isTyping) return

    // Verificar limite
    if (!isPremium && !canUseLevIA()) {
      onShowPaywall()
      return
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      components: [{ type: "text", props: { content: input.trim() } }],
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const userInput = input.trim()
    setInput("")
    setIsTyping(true)

    // Incrementar contador
    if (!isPremium) {
      incrementLeviaMessages()
    }

    // Preparar histórico
    const conversationHistory = messages.flatMap(m => 
      m.components
        .filter(c => c.type === "text")
        .map(c => ({
          role: m.role === "levia" ? "assistant" as const : "user" as const,
          content: c.props.content
        }))
    )

    try {
      // 🚀 CHAMADA GENERATIVA!
      const response = await generateGenerativeResponse(
        userInput,
        conversationHistory,
        userContext
      )

      // Delay natural
      await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000))

      const leviaMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "levia",
        components: response.components,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, leviaMessage])

      // 💎 Pérolas por conversar
      awardChatPearls()

    } catch (error) {
      console.error("Erro ao gerar resposta:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "levia",
        components: [{
          type: "text",
          props: { content: "Ops, algo deu errado. Mas estou aqui com você 💜 Tenta de novo?" }
        }],
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  // Dar pérolas por conversar
  const awardChatPearls = () => {
    if (typeof window === 'undefined') return
    
    const today = new Date().toISOString().split('T')[0]
    const chatPearlsKey = `levia_chat_pearls_${today}`
    const currentChatPearls = parseInt(localStorage.getItem(chatPearlsKey) || '0')
    
    if (currentChatPearls < 10) {
      const pearlsToAdd = Math.random() > 0.5 ? 2 : 1
      const newChatPearls = Math.min(currentChatPearls + pearlsToAdd, 10)
      localStorage.setItem(chatPearlsKey, newChatPearls.toString())
      
      const totalPearls = parseInt(localStorage.getItem('levia_total_pearls') || '0')
      localStorage.setItem('levia_total_pearls', (totalPearls + pearlsToAdd).toString())
      
      window.dispatchEvent(new CustomEvent('levia_pearls_updated', { detail: pearlsToAdd }))
    }
  }

  // Handler para ações rápidas
  const handleQuickAction = useCallback((actionId: string) => {
    switch (actionId) {
      case "sos":
        window.dispatchEvent(new CustomEvent('levia_open_sos'))
        break
      case "frequency":
        onNavigate?.("explore")
        break
      case "journal":
        // TODO: implementar diário
        break
      case "habits":
        onNavigate?.("routines")
        break
      default:
        break
    }
  }, [onNavigate])

  // Handler para adicionar hábito
  const handleAddHabit = useCallback((habit: { emoji: string; name: string; category: string }) => {
    // Disparar evento para adicionar hábito
    window.dispatchEvent(new CustomEvent('levia_add_habit', { detail: habit }))
  }, [])

  // Handler para mood check
  const handleMoodSelect = useCallback((mood: string) => {
    // Salvar humor
    localStorage.setItem('levia_last_mood', mood)
    localStorage.setItem('levia_last_mood_date', new Date().toISOString())
    
    // Adicionar resposta automática
    const moodMessages: Record<string, string> = {
      otima: "Estou me sentindo ótima! ✨",
      bem: "Estou bem 🙂",
      neutra: "Estou normal, nem bem nem mal",
      mal: "Não estou muito bem 😔",
      pessima: "Estou passando por um momento difícil 😢"
    }
    
    setInput(moodMessages[mood] || "")
    setTimeout(() => handleSend(), 100)
  }, [])

  // Renderizar componente de UI
  const renderComponent = (component: UIComponent, index: number) => {
    switch (component.type) {
      case "text":
        return (
          <div key={index} className="whitespace-pre-wrap">
            {component.props.content}
          </div>
        )

      case "frequency_player":
        return (
          <FrequencyPlayer
            key={index}
            hz={component.props.hz}
            title={component.props.title}
            duration={component.props.duration}
          />
        )

      case "progress_card":
        return (
          <ProgressCard
            key={index}
            streak={component.props.streak}
            habitsToday={component.props.habitsToday}
            habitsTotal={component.props.habitsTotal}
            pearls={component.props.pearls}
            mood={component.props.mood}
          />
        )

      case "quick_habit":
        return (
          <QuickHabit
            key={index}
            suggestions={component.props.suggestions}
            onAdd={handleAddHabit}
          />
        )

      case "breathing_exercise":
        return (
          <BreathingExercise
            key={index}
            type={component.props.type}
          />
        )

      case "affirmation":
        return (
          <AffirmationCard
            key={index}
            text={component.props.text}
            author={component.props.author}
          />
        )

      case "quick_actions":
        return (
          <QuickActions
            key={index}
            actions={component.props.actions}
            onAction={handleQuickAction}
          />
        )

      case "mood_check":
        return (
          <MoodQuickCheck
            key={index}
            onSelect={handleMoodSelect}
          />
        )

      case "achievement":
        return (
          <AchievementCard
            key={index}
            title={component.props.title}
            description={component.props.description}
            emoji={component.props.emoji}
            pearls={component.props.pearls}
          />
        )

      default:
        return null
    }
  }

  // Handle Enter key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      <LeviaIntroModal 
        isOpen={showIntroModal}
        onClose={() => {
          localStorage.setItem('levia_intro_seen', 'true')
          setShowIntroModal(false)
        }}
        onContinue={() => {
          localStorage.setItem('levia_intro_seen', 'true')
          setShowIntroModal(false)
        }}
      />
      
      <div className="fixed inset-0 flex flex-col bg-gradient-to-b from-slate-950 via-[#1a0b2e] to-slate-950">
        {/* Header */}
        <header className="flex-shrink-0 px-4 py-3 flex items-center justify-between border-b border-white/10 bg-slate-950/80 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-white/70" />
            </button>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <LeviaLogo size={24} />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-950" />
              </div>
              <div>
                <h1 className="font-semibold text-white flex items-center gap-2">
                  Lev.IA
                  <span className="px-2 py-0.5 text-[10px] rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium">
                    ✨ UI
                  </span>
                </h1>
                <p className="text-xs text-white/50">Sua companheira inteligente</p>
              </div>
            </div>
          </div>

          {/* Contador de mensagens */}
          {!isPremium && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5">
              <MessageCircle className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-white/70">{remainingMessages}</span>
            </div>
          )}
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <p className="text-white/60">Preparando algo especial...</p>
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex",
                    message.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl",
                      message.role === "user"
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-3"
                        : "bg-white/5 text-white/90 px-4 py-3 border border-white/10"
                    )}
                  >
                    {message.components.map((component, i) => renderComponent(component, i))}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 rounded-2xl px-4 py-3 border border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                      </div>
                      <span className="text-white/50 text-sm">{typingPhrase}</span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input */}
        <div className="flex-shrink-0 p-4 border-t border-white/10 bg-slate-950/80 backdrop-blur-lg">
          <div className="flex items-end gap-2">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Digite sua mensagem..."
                className="w-full px-4 py-3 pr-12 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/40 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/50 min-h-[48px] max-h-[120px]"
                rows={1}
                disabled={isTyping}
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className={cn(
                "p-3 rounded-xl transition-all",
                input.trim() && !isTyping
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90"
                  : "bg-white/5 text-white/30"
              )}
            >
              {isTyping ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Dica de UI */}
          <p className="text-center text-white/30 text-xs mt-2">
            ✨ Experimente: "quero meditar", "como estou indo?", "me sugere hábitos"
          </p>
        </div>
      </div>
    </>
  )
}

export default LeviaChatGenerative
