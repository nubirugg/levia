// components/post-quiz-tutorial.tsx
// Este componente não existia no projeto v8, mas é essencial para o fluxo pós-quiz.

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { BookOpen, Headphones, Moon, ArrowRight, Gift, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

// Dados simulados para o tutorial
const tutorialData = {
  ebook: {
    id: 'detox-mental',
    title: 'Detox Mental em 7 Dias',
    description: 'Seu primeiro passo para a clareza. Aprenda a silenciar o ruído interno.',
    icon: BookOpen,
  },
  frequency: {
    id: 'ansiedade-zero',
    title: 'Frequência Ansiedade Zero',
    description: 'O som binaural que acalma a mente em 5 minutos. Use antes de dormir.',
    icon: Headphones,
  },
  cosmic: {
    id: 'cosmic-map',
    title: 'Seu Mapa Cósmico Pessoal',
    description: 'O bônus secreto que revela a conexão entre seu corpo e o ciclo lunar.',
    icon: Moon,
  }
}

// Tipos de passo
type Step = 'ebook-unlock' | 'levia-chat-intro' | 'frequency-unlock' | 'cosmic-unlock' | 'complete'

interface PostQuizTutorialProps {
  onComplete: () => void
  onNavigateToEbook: (id: string) => void
  onNavigateToChat: () => void
  onNavigateToCosmic: () => void
}

// Componente de Card de Conteúdo
interface ContentPreviewProps {
  type: 'ebook' | 'frequency' | 'cosmic'
  title: string
  description: string
  icon: any
  onViewNow: () => void
  onViewLater: () => void
}

const ContentPreview: React.FC<ContentPreviewProps> = ({
  type,
  title,
  description,
  icon: Icon,
  onViewNow,
  onViewLater,
}) => {
  const isCosmic = type === 'cosmic'
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center p-4",
        "bg-black/80 backdrop-blur-md" // Fundo escuro e focado
      )}
    >
      <motion.div
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        className={cn(
          "w-full max-w-sm p-6 rounded-3xl shadow-2xl text-center",
          "bg-gradient-to-br from-[#1a1224] to-[#0f0a15] border border-purple-500/30"
        )}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.2 }}
          className={cn(
            "w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center",
            isCosmic ? "bg-gradient-to-r from-pink-500 to-purple-500" : "bg-gradient-to-r from-emerald-500 to-teal-500"
          )}
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>

        <h2 className="text-2xl font-bold text-white mb-2">
          {isCosmic ? "Bônus Secreto Desbloqueado!" : "Conteúdo Exclusivo Liberado!"}
        </h2>
        <p className="text-white/70 mb-6">
          {title}
        </p>
        
        <div className="text-left p-4 rounded-xl bg-white/5 border border-white/10 mb-6">
          <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
            <Icon className="w-4 h-4 text-purple-400" />
            {title}
          </h3>
          <p className="text-white/60 text-sm">{description}</p>
        </div>

        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onViewNow}
            className={cn(
              "w-full py-3 rounded-full text-white font-bold flex items-center justify-center gap-2",
              isCosmic ? "bg-gradient-to-r from-pink-500 to-purple-500 shadow-lg shadow-pink-500/30" : "bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/30"
            )}
          >
            {isCosmic ? "Acessar Mapa Cósmico" : type === 'ebook' ? "Ler Agora" : "Ouvir Agora"}
            <ArrowRight className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onViewLater}
            className="w-full py-3 rounded-full bg-white/10 text-white/70 font-semibold"
          >
            Ver Depois (Continuar Jornada)
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Componente Principal
export const PostQuizTutorial: React.FC<PostQuizTutorialProps> = ({
  onComplete,
  onNavigateToEbook,
  onNavigateToChat,
  onNavigateToCosmic,
}) => {
  const [step, setStep] = useState<Step>('ebook-unlock')
  const router = useRouter()

  const handleNext = useCallback(() => {
    switch (step) {
      case 'ebook-unlock':
        setStep('levia-chat-intro')
        break
      case 'levia-chat-intro':
        setStep('frequency-unlock')
        break
      case 'frequency-unlock':
        setStep('cosmic-unlock')
        break
      case 'cosmic-unlock':
        setStep('complete')
        onComplete()
        break
      default:
        onComplete()
    }
  }, [step, onComplete])

  // Simula a Lev.IA falando no chat
  const simulateLeviaChat = useCallback((message: string) => {
    // Aqui você usaria o setChatContext do store para injetar a mensagem
    // Como não temos o store injetado aqui, vamos simular a navegação para o chat
    console.log(`Lev.IA: ${message}`)
    // A navegação real para o chat acontece no ContentPreview
  }, [])

  // Efeito para simular a Lev.IA falando
  useEffect(() => {
    if (step === 'levia-chat-intro') {
      // Simula a Lev.IA falando e depois avança
      const timer = setTimeout(() => {
        simulateLeviaChat("Olá! Que bom que você completou o quiz. Agora, vamos liberar seus primeiros presentes!")
        handleNext()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [step, simulateLeviaChat, handleNext])

  // Navegação para o chat após a introdução
  const handleNavigateToChat = useCallback(() => {
    onNavigateToChat()
    onComplete()
  }, [onNavigateToChat, onComplete])

  // Renderização dos passos
  return (
    <AnimatePresence mode="wait">
      {step === 'ebook-unlock' && (
        <ContentPreview
          key="ebook-unlock"
          type="ebook"
          title={tutorialData.ebook.title}
          description={tutorialData.ebook.description}
          icon={tutorialData.ebook.icon}
          onViewNow={() => onNavigateToEbook(tutorialData.ebook.id)}
          onViewLater={handleNext}
        />
      )}

      {step === 'frequency-unlock' && (
        <ContentPreview
          key="frequency-unlock"
          type="frequency"
          title={tutorialData.frequency.title}
          description={tutorialData.frequency.description}
          icon={tutorialData.frequency.icon}
          onViewNow={handleNavigateToChat} // Navega para o chat, que pode ter o player de frequência
          onViewLater={handleNext}
        />
      )}
      
      {step === 'cosmic-unlock' && (
        <ContentPreview
          key="cosmic-unlock"
          type="cosmic"
          title={tutorialData.cosmic.title}
          description={tutorialData.cosmic.description}
          icon={tutorialData.cosmic.icon}
          onViewNow={() => onNavigateToCosmic()}
          onViewLater={handleNext}
        />
      )}
    </AnimatePresence>
  )
}
