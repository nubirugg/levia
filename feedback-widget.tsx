"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  MessageSquare, Star, Send, X, 
  Sparkles, Heart, Bug, Lightbulb,
  CheckCircle2
} from "lucide-react"
import { supabase } from "@/lib/supabaseClient"
import { useUserStore } from "@/lib/store"
import { collectRichContext } from "@/lib/levia-context"

// ═══════════════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════════════

type FeedbackType = "rating" | "bug" | "feature" | "general"

interface FeedbackData {
  type: FeedbackType
  rating?: number
  message: string
  page?: string
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENTE DE ESTRELAS
// ═══════════════════════════════════════════════════════════════════════════

function StarRating({ 
  value, 
  onChange 
}: { 
  value: number
  onChange: (v: number) => void 
}) {
  const [hover, setHover] = useState(0)
  
  return (
    <div className="flex gap-1 justify-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110"
        >
          <Star
            className={`w-8 h-8 transition-colors ${
              star <= (hover || value)
                ? "fill-yellow-400 text-yellow-400"
                : "text-white/30"
            }`}
          />
        </button>
      ))}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// FLOATING BUTTON (botão que fica flutuando na tela)
// ═══════════════════════════════════════════════════════════════════════════

export function FeedbackFloatingButton({ 
  currentPage 
}: { 
  currentPage?: string 
}) {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <>
      {/* Botão flutuante */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring" }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-4 z-40 w-12 h-12 rounded-full 
                   bg-gradient-to-r from-pink-500 to-purple-600 
                   shadow-lg shadow-purple-500/30
                   flex items-center justify-center
                   hover:scale-110 transition-transform"
      >
        <MessageSquare className="w-5 h-5 text-white" />
      </motion.button>
      
      {/* Modal de feedback */}
      <AnimatePresence>
        {isOpen && (
          <FeedbackModal 
            currentPage={currentPage}
            onClose={() => setIsOpen(false)} 
          />
        )}
      </AnimatePresence>
    </>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// MODAL DE FEEDBACK
// ═══════════════════════════════════════════════════════════════════════════

function FeedbackModal({ 
  currentPage,
  onClose 
}: { 
  currentPage?: string
  onClose: () => void 
}) {
  const { user } = useUserStore()
  const [step, setStep] = useState<"type" | "content" | "success">("type")
  const [feedbackType, setFeedbackType] = useState<FeedbackType>("rating")
  const [rating, setRating] = useState(0)
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const feedbackTypes = [
    { 
      type: "rating" as FeedbackType, 
      icon: Star, 
      label: "Avaliar app",
      color: "from-yellow-500 to-orange-500"
    },
    { 
      type: "bug" as FeedbackType, 
      icon: Bug, 
      label: "Reportar bug",
      color: "from-red-500 to-pink-500"
    },
    { 
      type: "feature" as FeedbackType, 
      icon: Lightbulb, 
      label: "Sugestão",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      type: "general" as FeedbackType, 
      icon: Heart, 
      label: "Mensagem",
      color: "from-pink-500 to-purple-500"
    },
  ]
  
  const handleSubmit = async () => {
    if (!message.trim() && feedbackType !== "rating") return
    if (feedbackType === "rating" && rating === 0) return
    
    setIsSubmitting(true)
    
    try {
      // Coletar contexto
      const context = collectRichContext()
      
      // Enviar para Supabase
      const { error } = await supabase.from("feedbacks").insert({
        type: feedbackType,
        rating: feedbackType === "rating" ? rating : null,
        message: message.trim() || null,
        page: currentPage,
        user_name: context.name || user?.name,
        user_streak: context.currentStreak,
        user_phase: context.evolutionPhase,
        is_premium: user?.isPremium || false,
        current_mood: context.currentMood,
        current_energy: context.currentEnergy,
        app_version: "23",
        device_type: /mobile/i.test(navigator.userAgent) ? "mobile" : "desktop",
      })
      
      if (error) {
        console.error("Erro ao enviar feedback:", error)
        // Salvar localmente como fallback
        saveLocalFeedback({
          type: feedbackType,
          rating,
          message: message.trim(),
          page: currentPage,
        })
      }
      
      setStep("success")
      
      // Fechar após 2 segundos
      setTimeout(onClose, 2000)
      
    } catch (err) {
      console.error("Erro:", err)
      // Salvar localmente
      saveLocalFeedback({
        type: feedbackType,
        rating,
        message: message.trim(),
        page: currentPage,
      })
      setStep("success")
      setTimeout(onClose, 2000)
    } finally {
      setIsSubmitting(false)
    }
  }
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm bg-[#1a1a2e] rounded-2xl overflow-hidden shadow-xl"
      >
        {/* Header */}
        <div className="relative p-4 bg-gradient-to-r from-pink-500/20 to-purple-500/20">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/60 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Seu feedback importa!</h3>
              <p className="text-white/60 text-sm">Ajude a melhorar o Lévia 💜</p>
            </div>
          </div>
        </div>
        
        {/* Conteúdo */}
        <div className="p-4">
          <AnimatePresence mode="wait">
            {/* Passo 1: Escolher tipo */}
            {step === "type" && (
              <motion.div
                key="type"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-3"
              >
                <p className="text-white/80 text-sm text-center mb-4">
                  O que você gostaria de compartilhar?
                </p>
                
                <div className="grid grid-cols-2 gap-3">
                  {feedbackTypes.map(({ type, icon: Icon, label, color }) => (
                    <button
                      key={type}
                      onClick={() => {
                        setFeedbackType(type)
                        setStep("content")
                      }}
                      className={`p-4 rounded-xl border border-white/10 
                                 hover:border-white/30 transition-all
                                 flex flex-col items-center gap-2`}
                    >
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${color} 
                                      flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white text-sm">{label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
            
            {/* Passo 2: Conteúdo */}
            {step === "content" && (
              <motion.div
                key="content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {/* Rating (se for avaliação) */}
                {feedbackType === "rating" && (
                  <div className="space-y-2">
                    <p className="text-white/80 text-sm text-center">
                      Como você avalia o Lévia?
                    </p>
                    <StarRating value={rating} onChange={setRating} />
                  </div>
                )}
                
                {/* Mensagem */}
                <div>
                  <p className="text-white/80 text-sm mb-2">
                    {feedbackType === "rating" 
                      ? "Quer adicionar um comentário? (opcional)"
                      : feedbackType === "bug"
                      ? "Descreva o problema encontrado:"
                      : feedbackType === "feature"
                      ? "Qual sua sugestão?"
                      : "Escreva sua mensagem:"
                    }
                  </p>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      feedbackType === "bug" 
                        ? "Ex: Quando clico em X, acontece Y..."
                        : feedbackType === "feature"
                        ? "Ex: Seria legal ter..."
                        : "Escreva aqui..."
                    }
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10
                             text-white placeholder-white/40 resize-none
                             focus:outline-none focus:border-pink-500/50"
                  />
                </div>
                
                {/* Botões */}
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep("type")}
                    className="flex-1 py-3 rounded-xl bg-white/10 text-white/80
                             hover:bg-white/20 transition-colors"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting || (feedbackType === "rating" && rating === 0)}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600
                             text-white font-medium
                             hover:opacity-90 transition-opacity
                             disabled:opacity-50 disabled:cursor-not-allowed
                             flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Enviar
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
            
            {/* Passo 3: Sucesso */}
            {step === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center space-y-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.1 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 
                           mx-auto flex items-center justify-center"
                >
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </motion.div>
                
                <div>
                  <h4 className="text-white font-semibold text-lg">Obrigada! 💜</h4>
                  <p className="text-white/60 text-sm">
                    Seu feedback nos ajuda a evoluir
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENTE INLINE (para usar em páginas específicas)
// ═══════════════════════════════════════════════════════════════════════════

export function FeedbackCard({
  title = "Gostou do Lévia?",
  subtitle = "Seu feedback nos ajuda a melhorar 💜",
  onSubmit,
}: {
  title?: string
  subtitle?: string
  onSubmit?: () => void
}) {
  const [rating, setRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  
  const handleSubmit = async () => {
    if (rating === 0) return
    
    try {
      const context = collectRichContext()
      
      await supabase.from("feedbacks").insert({
        type: "rating",
        rating,
        page: "inline-card",
        user_name: context.name,
        user_streak: context.currentStreak,
        app_version: "23",
      })
    } catch (err) {
      console.error(err)
    }
    
    setSubmitted(true)
    onSubmit?.()
  }
  
  if (submitted) {
    return (
      <div className="p-6 rounded-2xl bg-gradient-to-r from-pink-500/10 to-purple-500/10 
                    border border-white/10 text-center">
        <CheckCircle2 className="w-8 h-8 text-green-400 mx-auto mb-2" />
        <p className="text-white">Obrigada pelo feedback! 💜</p>
      </div>
    )
  }
  
  return (
    <div className="p-6 rounded-2xl bg-gradient-to-r from-pink-500/10 to-purple-500/10 
                  border border-white/10 space-y-4">
      <div className="text-center">
        <h4 className="text-white font-semibold">{title}</h4>
        <p className="text-white/60 text-sm">{subtitle}</p>
      </div>
      
      <StarRating value={rating} onChange={setRating} />
      
      {rating > 0 && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600
                   text-white font-medium hover:opacity-90 transition-opacity"
        >
          Enviar avaliação
        </motion.button>
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// FALLBACK LOCAL (se Supabase falhar)
// ═══════════════════════════════════════════════════════════════════════════

function saveLocalFeedback(data: FeedbackData) {
  if (typeof window === "undefined") return
  
  try {
    const existing = localStorage.getItem("levia_pending_feedbacks")
    const feedbacks = existing ? JSON.parse(existing) : []
    
    feedbacks.push({
      ...data,
      createdAt: new Date().toISOString(),
      synced: false,
    })
    
    localStorage.setItem("levia_pending_feedbacks", JSON.stringify(feedbacks))
  } catch (err) {
    console.error("Erro ao salvar feedback local:", err)
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// SYNC FEEDBACKS LOCAIS (chamar no app load)
// ═══════════════════════════════════════════════════════════════════════════

export async function syncPendingFeedbacks() {
  if (typeof window === "undefined") return
  
  try {
    const existing = localStorage.getItem("levia_pending_feedbacks")
    if (!existing) return
    
    const feedbacks = JSON.parse(existing)
    const pending = feedbacks.filter((f: { synced: boolean }) => !f.synced)
    
    if (pending.length === 0) return
    
    for (const feedback of pending) {
      const { error } = await supabase.from("feedbacks").insert({
        type: feedback.type,
        rating: feedback.rating,
        message: feedback.message,
        page: feedback.page,
        created_at: feedback.createdAt,
      })
      
      if (!error) {
        feedback.synced = true
      }
    }
    
    localStorage.setItem("levia_pending_feedbacks", JSON.stringify(feedbacks))
    
  } catch (err) {
    console.error("Erro ao sincronizar feedbacks:", err)
  }
}
