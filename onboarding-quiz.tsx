'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, Heart, Moon, Sun, Star, Zap, Brain, 
  Clock, Target, Smile, Frown, Meh, ChevronRight,
  Check, X, Fingerprint, PenTool, Crown, Gift,
  MessageCircle, Music, BookOpen, Users, Palette,
  Shield, Flame, Loader2, ArrowRight, Lock,
  Compass, TrendingUp, Key, Headphones
} from 'lucide-react'

// ============================================
// TIPOS E INTERFACES
// ============================================

interface QuizAnswer {
  questionId: string
  answer: string | string[] | boolean
}

interface UserProfile {
  name: string
  age: string
  goal: string
  painPoints: string[]
  energyLevel: string
  sleepQuality: string
  stressLevel: string
  supportSystem: string
  timeAvailable: string
  yesCount: number
  archetype: 'visionaria' | 'guardia' | 'musa' | 'guerreira'
}

type QuizStep = 
  | 'welcome'
  | 'questions'
  | 'analyzing'
  | 'diagnosis'
  | 'contract'
  | 'future-letter'
  | 'features'
  | 'paywall'
  | 'success'

// ============================================
// DADOS DAS PERGUNTAS - TÉCNICAS DE PERSUASÃO
// Barnum Effect + Pacing + Commitment & Consistency
// ============================================

const questions = [
  // FASE 1: Coleta de dados básicos (rapport building)
  {
    id: 'name',
    type: 'input',
    title: 'Antes de começar...',
    subtitle: 'Como posso te chamar? 💜',
    placeholder: 'Seu nome ou apelido',
    category: 'intro'
  },
  {
    id: 'age',
    type: 'select',
    title: 'Qual sua faixa etária?',
    subtitle: 'Isso nos ajuda a personalizar sua experiência',
    options: [
      { value: '18-24', label: '18-24 anos', icon: '🌱' },
      { value: '25-34', label: '25-34 anos', icon: '🌸' },
      { value: '35-44', label: '35-44 anos', icon: '🌺' },
      { value: '45+', label: '45+ anos', icon: '🌻' }
    ],
    category: 'intro'
  },
  
  // FASE 2: Identificação de dores (Barnum Effect)
  {
    id: 'main-goal',
    type: 'select',
    title: 'O que te trouxe até aqui?',
    subtitle: 'Escolha o que mais ressoa com você agora',
    options: [
      { value: 'ansiedade', label: 'Quero menos ansiedade', icon: '🧘' },
      { value: 'energia', label: 'Quero mais energia', icon: '⚡' },
      { value: 'foco', label: 'Quero mais foco e produtividade', icon: '🎯' },
      { value: 'autoestima', label: 'Quero me amar mais', icon: '💖' },
      { value: 'equilibrio', label: 'Quero equilíbrio na vida', icon: '⚖️' },
      { value: 'habitos', label: 'Quero criar hábitos saudáveis', icon: '✨' }
    ],
    category: 'goals'
  },
  {
    id: 'energy-level',
    type: 'select',
    title: 'Como está sua energia ultimamente?',
    subtitle: 'Seja honesta consigo mesma 💜',
    options: [
      { value: 'high', label: 'Alta - acordo disposta!', icon: '🔥' },
      { value: 'medium', label: 'Varia durante o dia', icon: '🌤️' },
      { value: 'low', label: 'Baixa - vivo cansada', icon: '🌧️' }
    ],
    category: 'assessment'
  },
  {
    id: 'sleep-quality',
    type: 'select',
    title: 'Como você tem dormido?',
    subtitle: 'O sono afeta TUDO na nossa vida',
    options: [
      { value: 'great', label: 'Durmo bem, acordo renovada', icon: '😴' },
      { value: 'ok', label: 'Mais ou menos, poderia melhorar', icon: '😐' },
      { value: 'bad', label: 'Péssimo, não descanso direito', icon: '😫' }
    ],
    category: 'assessment'
  },
  {
    id: 'stress-level',
    type: 'select',
    title: 'Qual seu nível de estresse atual?',
    subtitle: 'Não tem resposta certa ou errada',
    options: [
      { value: 'low', label: 'Tranquila, lido bem', icon: '😌' },
      { value: 'medium', label: 'Moderado, às vezes pesa', icon: '😰' },
      { value: 'high', label: 'Alto, preciso de ajuda', icon: '🆘' }
    ],
    category: 'assessment'
  },
  {
    id: 'time-available',
    type: 'select',
    title: 'Quanto tempo você tem para se cuidar?',
    subtitle: 'Vamos ser realistas juntas',
    options: [
      { value: '5min', label: '5 minutinhos por dia', icon: '⏰' },
      { value: '15min', label: '15 minutos por dia', icon: '🕐' },
      { value: '30min', label: '30 minutos ou mais', icon: '🕑' }
    ],
    category: 'assessment'
  },
  {
    id: 'support-system',
    type: 'select',
    title: 'Você tem apoio emocional?',
    subtitle: 'Família, amigos, alguém pra conversar...',
    options: [
      { value: 'strong', label: 'Sim, tenho pessoas incríveis', icon: '👨‍👩‍👧' },
      { value: 'medium', label: 'Mais ou menos, me sinto só às vezes', icon: '🤔' },
      { value: 'weak', label: 'Me sinto bem sozinha nisso', icon: '😔' }
    ],
    category: 'assessment'
  },
  
  // FASE 3: Perguntas SIM/NÃO (Pacing - buscando o SIM)
  {
    id: 'yes-1',
    type: 'yesno',
    title: 'Você se identifica?',
    subtitle: 'Às vezes sinto que estou sempre correndo, mas nunca chego a lugar nenhum.',
    image: 'overwhelmed',
    category: 'identification'
  },
  {
    id: 'yes-2',
    type: 'yesno',
    title: 'Você se identifica?',
    subtitle: 'Gostaria de ter mais tempo e energia para cuidar de mim mesma.',
    image: 'selfcare',
    category: 'identification'
  },
  {
    id: 'yes-3',
    type: 'yesno',
    title: 'Você se identifica?',
    subtitle: 'Já tentei criar hábitos antes, mas sempre acabo desistindo.',
    image: 'habits',
    category: 'identification'
  },
  {
    id: 'yes-4',
    type: 'yesno',
    title: 'Você se identifica?',
    subtitle: 'Ao final do dia, sinto que poderia ter feito mais por mim.',
    image: 'regret',
    category: 'identification'
  },
  {
    id: 'yes-5',
    type: 'yesno',
    title: 'Você se identifica?',
    subtitle: 'Quero ser a melhor versão de mim mesma, só não sei por onde começar.',
    image: 'growth',
    category: 'identification'
  },
  
  // FASE 4: Perguntas de compromisso (Commitment & Consistency)
  {
    id: 'commit-1',
    type: 'commitment',
    title: 'Você está pronta para mudar?',
    subtitle: 'Você consegue dedicar 5 minutos por dia para o seu autocuidado?',
    image: 'time5min',
    category: 'commitment',
    yesLabel: 'Sim, consigo! 💪',
    noLabel: 'Ainda não sei'
  },
  {
    id: 'commit-2',
    type: 'commitment',
    title: 'Você merece isso!',
    subtitle: 'Você acredita que merece se sentir bem todos os dias?',
    image: 'deserve',
    category: 'commitment',
    yesLabel: 'Sim, mereço! ✨',
    noLabel: 'Preciso trabalhar nisso'
  },
  {
    id: 'commit-3',
    type: 'commitment',
    title: 'Vamos juntas?',
    subtitle: 'Você gostaria de ter uma companheira de jornada que te entende?',
    image: 'together',
    category: 'commitment',
    yesLabel: 'Sim, vamos! 💜',
    noLabel: 'Prefiro sozinha'
  }
]

// ============================================
// COMPONENTES AUXILIARES
// ============================================

const ProgressBar = ({ current, total }: { current: number; total: number }) => (
  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
    <motion.div
      className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500"
      initial={{ width: 0 }}
      animate={{ width: `${(current / total) * 100}%` }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    />
  </div>
)

const FloatingParticles = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden">
    {[...Array(12)].map((_, i) => (
      <div
        key={i}
        className="absolute w-2 h-2 rounded-full bg-purple-400/20 animate-float"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${3 + Math.random() * 4}s`
        }}
      />
    ))}
  </div>
)

// Canvas para assinatura
const SignatureCanvas = ({ onSignatureChange }: { onSignatureChange: (hasSignature: boolean) => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [hasDrawn, setHasDrawn] = useState(false)

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    
    if ('touches' in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY
      }
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    }
  }

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    setIsDrawing(true)
    const { x, y } = getCoordinates(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    if (!isDrawing) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const { x, y } = getCoordinates(e)
    ctx.lineWidth = 3
    ctx.lineCap = 'round'
    ctx.strokeStyle = '#a855f7'
    ctx.lineTo(x, y)
    ctx.stroke()
    if (!hasDrawn) {
      setHasDrawn(true)
      onSignatureChange(true)
    }
  }

  const stopDrawing = () => setIsDrawing(false)

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setHasDrawn(false)
    onSignatureChange(false)
  }

  return (
    <div className="relative w-full">
      <canvas
        ref={canvasRef}
        width={600}
        height={300}
        className="w-full h-[150px] bg-white/5 rounded-2xl border-2 border-dashed border-purple-500/30 touch-none cursor-crosshair"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
      {!hasDrawn && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <p className="text-purple-300/50 text-sm">Assine aqui com o dedo ✍️</p>
        </div>
      )}
      {hasDrawn && (
        <button onClick={clearCanvas} className="absolute top-2 right-2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
          <X className="w-4 h-4 text-white/60" />
        </button>
      )}
    </div>
  )
}

// ============================================
// TELA: WELCOME
// ============================================

const WelcomeScreen = ({ onStart }: { onStart: () => void }) => (
  <motion.div
    className="min-h-screen flex flex-col items-center justify-center p-6 text-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }} className="mb-8">
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 flex items-center justify-center mb-6 mx-auto shadow-2xl shadow-purple-500/30">
        <Sparkles className="w-12 h-12 text-white" />
      </div>
      <h1 className="text-3xl font-bold text-white mb-3">
        Bem-vinda à <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Lévia</span>
      </h1>
      <p className="text-purple-200/70 text-lg max-w-sm mx-auto">
        Sua companheira de autocuidado com inteligência artificial
      </p>
    </motion.div>

    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="space-y-4 mb-8 w-full max-w-sm">
      <div className="flex items-center gap-3 text-left bg-white/5 rounded-2xl p-4">
        <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
          <Clock className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <p className="text-white font-medium">2 minutos</p>
          <p className="text-purple-300/60 text-sm">para criar seu plano personalizado</p>
        </div>
      </div>
      <div className="flex items-center gap-3 text-left bg-white/5 rounded-2xl p-4">
        <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center flex-shrink-0">
          <Target className="w-5 h-5 text-pink-400" />
        </div>
        <div>
          <p className="text-white font-medium">100% personalizado</p>
          <p className="text-purple-300/60 text-sm">baseado nas suas respostas</p>
        </div>
      </div>
    </motion.div>

    <motion.button
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6 }}
      onClick={onStart}
      className="w-full max-w-sm py-4 px-8 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white font-semibold text-lg shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all active:scale-[0.98]"
    >
      Começar minha jornada
      <ChevronRight className="inline-block ml-2 w-5 h-5" />
    </motion.button>
    
    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-6 text-purple-300/50 text-sm">
      🔒 Suas respostas são 100% confidenciais
    </motion.p>
  </motion.div>
)

// ============================================
// TELA: QUESTIONS
// ============================================

const QuestionScreen = ({
  question,
  onAnswer,
  currentIndex,
  totalQuestions,
  userName
}: {
  question: typeof questions[0]
  onAnswer: (answer: string | boolean) => void
  currentIndex: number
  totalQuestions: number
  userName: string
}) => {
  const [inputValue, setInputValue] = useState('')
  const title = question.title.replace('{name}', userName || 'você')
  const subtitle = question.subtitle?.replace('{name}', userName || 'você')

  // Mapeamento de imagens do quiz
  const quizImages: Record<string, string> = {
    overwhelmed: '/quiz/overwhelmed.png',
    selfcare: '/quiz/selfcare.png',
    habits: '/quiz/habits.png',
    regret: '/quiz/regret.png',
    growth: '/quiz/growth.png',
    time5min: '/quiz/time5min.png',
    deserve: '/quiz/deserve.png',
    together: '/quiz/together.png'
  }

  const getQuizImage = (image?: string) => quizImages[image || ''] || null

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="min-h-screen flex flex-col p-6"
    >
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-purple-300/60 text-sm">Pergunta {currentIndex + 1} de {totalQuestions}</span>
          <span className="text-purple-300/60 text-sm">{Math.round(((currentIndex + 1) / totalQuestions) * 100)}%</span>
        </div>
        <ProgressBar current={currentIndex + 1} total={totalQuestions} />
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
        {subtitle && question.type !== 'yesno' && <p className="text-purple-200/70">{subtitle}</p>}
      </div>

      <div className="flex-1 flex flex-col justify-center">
        {question.type === 'input' && (
          <div className="space-y-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={question.placeholder}
              className="w-full p-4 rounded-2xl bg-white/5 border border-purple-500/30 text-white placeholder:text-purple-300/40 focus:outline-none focus:border-purple-500 transition-colors text-lg"
              autoFocus
              onKeyDown={(e) => { if (e.key === 'Enter' && inputValue.trim()) onAnswer(inputValue.trim()) }}
            />
            <button
              onClick={() => inputValue.trim() && onAnswer(inputValue.trim())}
              disabled={!inputValue.trim()}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            >
              Continuar
            </button>
          </div>
        )}

        {question.type === 'select' && (
          <div className="space-y-3">
            {question.options?.map((option) => (
              <motion.button
                key={option.value}
                onClick={() => onAnswer(option.value)}
                className="w-full p-4 rounded-2xl bg-white/5 border border-purple-500/20 text-left hover:bg-white/10 hover:border-purple-500/40 transition-all group active:scale-[0.98]"
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{option.icon}</span>
                  <span className="text-white font-medium flex-1">{option.label}</span>
                  <ChevronRight className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {question.type === 'yesno' && (
          <div className="space-y-6">

            {question.image && getQuizImage(question.image) && (
              <motion.div 
                className="flex justify-center mb-2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="relative w-full max-w-sm aspect-video rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/20">
                  <img 
                    src={getQuizImage(question.image)!} 
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                </div>
              </motion.div>
            )}
            <div className="p-5 rounded-3xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 backdrop-blur-sm">
              <p className="text-white text-lg text-center leading-relaxed font-medium">"{subtitle}"</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <motion.button
                onClick={() => onAnswer(false)}
                className="py-4 rounded-2xl bg-slate-800/80 border border-slate-600 text-white font-medium hover:bg-slate-700 transition-all active:scale-[0.98]"
                whileTap={{ scale: 0.95 }}
              >
                Não me identifico
              </motion.button>
              <motion.button
                onClick={() => onAnswer(true)}
                className="py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium shadow-lg shadow-purple-500/30 active:scale-[0.98]"
                whileTap={{ scale: 0.95 }}
              >
                Sim, sou eu! ✨
              </motion.button>
            </div>
          </div>
        )}

        {/* Perguntas de compromisso com botões personalizados */}
        {question.type === 'commitment' && (
          <div className="space-y-6">

            {question.image && getQuizImage(question.image) && (
              <motion.div 
                className="flex justify-center mb-2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="relative w-full max-w-sm aspect-video rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/20">
                  <img 
                    src={getQuizImage(question.image)!} 
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                </div>
              </motion.div>
            )}
            <div className="p-5 rounded-3xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 backdrop-blur-sm">
              <p className="text-white text-lg text-center leading-relaxed font-medium">"{subtitle}"</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <motion.button
                onClick={() => onAnswer(false)}
                className="py-4 rounded-2xl bg-slate-800/80 border border-slate-600 text-white font-medium hover:bg-slate-700 transition-all active:scale-[0.98]"
                whileTap={{ scale: 0.95 }}
              >
                {(question as any).noLabel || 'Não'}
              </motion.button>
              <motion.button
                onClick={() => onAnswer(true)}
                className="py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium shadow-lg shadow-purple-500/30 active:scale-[0.98]"
                whileTap={{ scale: 0.95 }}
              >
                {(question as any).yesLabel || 'Sim'}
              </motion.button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

// ============================================
// TELA: ANALYZING
// ============================================

const AnalyzingScreen = ({ userName }: { userName: string }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const steps = [
    'Analisando suas respostas...',
    `Identificando seu perfil, ${userName}...`,
    'Mapeando áreas de desenvolvimento...',
    'Selecionando conteúdos para você...',
    'Preparando seu plano personalizado...',
    'Quase lá! ✨'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev))
    }, 1500)
    return () => clearInterval(interval)
  }, [steps.length])

  return (
    <motion.div className="min-h-screen flex flex-col items-center justify-center p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="relative mb-8">
        <motion.div
          className="w-32 h-32 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500"
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ rotate: { duration: 3, repeat: Infinity, ease: 'linear' }, scale: { duration: 2, repeat: Infinity } }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Brain className="w-12 h-12 text-white" />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p key={currentStep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-xl text-white text-center font-medium">
          {steps[currentStep]}
        </motion.p>
      </AnimatePresence>

      <div className="w-full max-w-xs mt-8">
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-purple-500 to-pink-500" initial={{ width: '0%' }} animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }} transition={{ duration: 0.5 }} />
        </div>
      </div>

      <motion.div className="mt-12 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
        <p className="text-purple-300/60 text-sm">
          Mais de <span className="text-purple-400 font-semibold">50.000 mulheres</span> já transformaram suas vidas com a Lévia
        </p>
      </motion.div>
    </motion.div>
  )
}

// ============================================
// TELA: DIAGNOSIS
// ============================================

const DiagnosisScreen = ({ profile, onContinue }: { profile: UserProfile; onContinue: () => void }) => {
  const archetypes = {
    visionaria: { name: 'A Visionária', emoji: '🔮', color: 'from-purple-500 to-indigo-500', description: 'Você tem grandes sonhos e uma visão clara do que quer para sua vida. Só precisa de estrutura e apoio para realizar.' },
    guardia: { name: 'A Guardiã', emoji: '🛡️', color: 'from-emerald-500 to-teal-500', description: 'Você cuida de todos ao seu redor, mas esquece de si mesma. É hora de se colocar em primeiro lugar.' },
    musa: { name: 'A Musa', emoji: '✨', color: 'from-pink-500 to-rose-500', description: 'Criativa e sensível, você precisa de inspiração e beleza para florescer. Vamos nutrir sua alma.' },
    guerreira: { name: 'A Guerreira', emoji: '⚔️', color: 'from-orange-500 to-red-500', description: 'Forte e determinada, você enfrenta desafios de frente. Mas até guerreiras precisam descansar.' }
  }

  const archetype = archetypes[profile.archetype]

  const diagnosticItems = [
    { label: 'Energia', value: profile.energyLevel === 'high' ? 'Ótimo' : profile.energyLevel === 'medium' ? 'Regular' : 'Baixa', color: profile.energyLevel === 'high' ? 'text-green-400' : profile.energyLevel === 'medium' ? 'text-yellow-400' : 'text-red-400', progress: profile.energyLevel === 'high' ? 90 : profile.energyLevel === 'medium' ? 60 : 30 },
    { label: 'Sono', value: profile.sleepQuality === 'great' ? 'Ótimo' : profile.sleepQuality === 'ok' ? 'Regular' : 'Ruim', color: profile.sleepQuality === 'great' ? 'text-green-400' : profile.sleepQuality === 'ok' ? 'text-yellow-400' : 'text-red-400', progress: profile.sleepQuality === 'great' ? 90 : profile.sleepQuality === 'ok' ? 60 : 30 },
    { label: 'Estresse', value: profile.stressLevel === 'low' ? 'Controlado' : profile.stressLevel === 'medium' ? 'Moderado' : 'Alto', color: profile.stressLevel === 'low' ? 'text-green-400' : profile.stressLevel === 'medium' ? 'text-yellow-400' : 'text-red-400', progress: profile.stressLevel === 'low' ? 90 : profile.stressLevel === 'medium' ? 60 : 30 },
    { label: 'Apoio', value: profile.supportSystem === 'strong' ? 'Forte' : profile.supportSystem === 'medium' ? 'Médio' : 'Fraco', color: profile.supportSystem === 'strong' ? 'text-green-400' : profile.supportSystem === 'medium' ? 'text-yellow-400' : 'text-red-400', progress: profile.supportSystem === 'strong' ? 90 : profile.supportSystem === 'medium' ? 60 : 30 }
  ]

  return (
    <motion.div className="min-h-screen flex flex-col p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="text-center mb-6">
        <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-purple-400 font-medium mb-2">Análise completa ✓</motion.p>
        <h1 className="text-2xl font-bold text-white">{profile.name}, seu perfil está pronto!</h1>
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className={`p-6 rounded-3xl bg-gradient-to-br ${archetype.color} mb-6`}>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-4xl">{archetype.emoji}</span>
          <div>
            <p className="text-white/70 text-sm">Seu arquétipo</p>
            <h2 className="text-2xl font-bold text-white">{archetype.name}</h2>
          </div>
        </div>
        <p className="text-white/90">{archetype.description}</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="space-y-4 mb-6">
        <h3 className="text-lg font-semibold text-white">Seu diagnóstico</h3>
        {diagnosticItems.map((item, index) => (
          <div key={item.label} className="bg-white/5 rounded-2xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-purple-200/80">{item.label}</span>
              <span className={`font-medium ${item.color}`}>{item.value}</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div className="h-full bg-gradient-to-r from-purple-500 to-pink-500" initial={{ width: 0 }} animate={{ width: `${item.progress}%` }} transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }} />
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="bg-white/5 rounded-2xl p-4 mb-6 flex items-center gap-4">
        <div className="flex -space-x-2">
          {['😊', '🥰', '😍'].map((emoji, i) => (
            <div key={i} className="w-8 h-8 rounded-full bg-purple-500/30 flex items-center justify-center text-sm border-2 border-[#0f0a15]">{emoji}</div>
          ))}
        </div>
        <p className="text-purple-200/70 text-sm"><span className="text-white font-medium">94%</span> das mulheres com seu perfil relatam melhora em 2 semanas</p>
      </motion.div>

      <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} onClick={onContinue} className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white font-semibold text-lg shadow-xl shadow-purple-500/30 mt-auto active:scale-[0.98]">
        Ver meu plano personalizado
        <ArrowRight className="inline-block ml-2 w-5 h-5" />
      </motion.button>
    </motion.div>
  )
}

// ============================================
// TELA: CONTRACT
// ============================================

const ContractScreen = ({ profile, onComplete }: { profile: UserProfile; onComplete: () => void }) => {
  const [hasSignature, setHasSignature] = useState(false)
  const [completed, setCompleted] = useState(false)

  const commitments = [
    'Vou dedicar pelo menos 5 minutos por dia para mim',
    'Vou ser gentil comigo mesma nos dias difíceis',
    'Vou celebrar cada pequena conquista',
    'Vou confiar no processo e não desistir',
    'Vou me tornar a melhor versão de mim mesma'
  ]

  const handleComplete = () => {
    setCompleted(true)
    setTimeout(onComplete, 1500)
  }

  return (
    <motion.div className="min-h-screen flex flex-col p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="text-center mb-6">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
          <Heart className="w-8 h-8 text-white" />
        </motion.div>
        <h1 className="text-2xl font-bold text-white mb-2">Vamos fazer um acordo, {profile.name}?</h1>
        <p className="text-purple-200/70">Um compromisso com você mesma</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl p-6 mb-6 border border-purple-500/20">
        <p className="text-purple-300 text-sm mb-4 font-medium">Eu, {profile.name}, me comprometo a:</p>
        <ul className="space-y-3">
          {commitments.map((commitment, index) => (
            <motion.li key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + index * 0.1 }} className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-purple-400" />
              </div>
              <span className="text-white/90">{commitment}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="flex-1 flex flex-col items-center justify-center">
        <p className="text-purple-300/70 text-sm mb-4 text-center">Assine abaixo para firmar seu compromisso:</p>
        <SignatureCanvas onSignatureChange={setHasSignature} />
        <motion.button
          onClick={handleComplete}
          disabled={!hasSignature || completed}
          className={`mt-6 w-full py-4 rounded-2xl font-semibold transition-all ${hasSignature && !completed ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl shadow-purple-500/30' : 'bg-white/10 text-white/40 cursor-not-allowed'}`}
        >
          {completed ? <><Check className="inline-block mr-2 w-5 h-5" />Compromisso firmado!</> : 'Confirmar meu compromisso'}
        </motion.button>
      </motion.div>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-center text-purple-300/50 text-xs mt-6">
        💜 Estudos mostram que pessoas que firmam compromissos escritos têm <span className="text-purple-400 font-medium">42% mais chances</span> de alcançar seus objetivos
      </motion.p>
    </motion.div>
  )
}

// ============================================
// TELA: FUTURE LETTER
// ============================================

const FutureLetterScreen = ({ profile, onContinue }: { profile: UserProfile; onContinue: () => void }) => {
  const today = new Date()
  const futureDate = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate())
  const formattedDate = futureDate.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  const goalMessages: Record<string, string> = {
    ansiedade: 'Hoje acordo tranquila, com a mente leve. A ansiedade que antes me paralisava agora é só uma memória distante.',
    energia: 'Tenho energia de sobra para fazer tudo que amo. Acordo disposta e durmo satisfeita com meu dia.',
    foco: 'Minha mente está clara e focada. Consigo realizar minhas tarefas com facilidade e ainda tenho tempo para mim.',
    autoestima: 'Me olho no espelho e sorrio. Aprendi a me amar exatamente como sou, com todas as minhas imperfeições perfeitas.',
    equilibrio: 'Encontrei o equilíbrio que tanto buscava. Trabalho, descanso e me divirto na medida certa.',
    habitos: 'Meus hábitos saudáveis se tornaram parte de quem eu sou. Nem preciso de esforço, simplesmente faço.'
  }

  // Efeito typewriter
  const [displayedText, setDisplayedText] = useState(0)
  const letterParagraphs = [
    `Oi, ${profile.name} do passado! 💜`,
    `Sou eu, você. Estou te escrevendo de ${futureDate.getFullYear()} porque hoje, ${today.toLocaleDateString('pt-BR')}, foi o dia em que tudo mudou.`,
    goalMessages[profile.goal] || goalMessages.equilibrio,
    `Sabe o que fez a diferença? Você não desistiu. Você deu o primeiro passo, confiou no processo, e manteve seu compromisso mesmo nos dias difíceis.`,
    `Obrigada por acreditar em nós. Obrigada por começar essa jornada.`
  ]

  useEffect(() => {
    if (displayedText < letterParagraphs.length) {
      const timer = setTimeout(() => setDisplayedText(prev => prev + 1), 800)
      return () => clearTimeout(timer)
    }
  }, [displayedText, letterParagraphs.length])

  return (
    <motion.div 
      className="min-h-screen flex flex-col p-4 sm:p-6 relative" 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
    >
      {/* Glow radial de fundo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-pink-600/15 rounded-full blur-[100px]" />
      </div>

      {/* Partículas flutuantes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-purple-400/40"
            style={{ left: `${10 + i * 12}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ y: [-10, 10, -10], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center mb-4 sm:mb-6 relative z-10">
        <div className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/30 to-pink-500/30 border border-purple-400/40 backdrop-blur-sm shadow-lg shadow-purple-500/10">
          <span className="text-purple-200 text-xs sm:text-sm font-medium">📅 {formattedDate}</span>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-center mb-4 sm:mb-6 relative z-10">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
          Uma carta do seu eu futuro
        </h1>
        <p className="text-purple-300/70 text-sm sm:text-base">{profile.name} de {futureDate.getFullYear()} tem algo a dizer...</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ delay: 0.4 }} 
        className="flex-1 relative z-10"
      >
        {/* Card da carta com glassmorphism */}
        <div className="relative bg-white/[0.03] backdrop-blur-xl rounded-3xl p-5 sm:p-8 border border-white/10 shadow-2xl shadow-purple-500/10 overflow-visible">
          {/* Brilho interno sutil */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5 pointer-events-none" />
          
          {/* Aspas decorativas - posicionadas dentro do container */}
          <span className="absolute top-3 left-5 text-4xl sm:text-5xl text-purple-500/20 font-serif select-none leading-none">"</span>
          <span className="absolute bottom-12 right-5 text-4xl sm:text-5xl text-purple-500/20 font-serif select-none leading-none rotate-180">"</span>
          
          {/* Conteúdo da carta - fonte serifada */}
          <div className="relative space-y-4 sm:space-y-5 font-serif text-base sm:text-lg leading-relaxed pt-6 sm:pt-8 pb-2 sm:pb-4">
            {letterParagraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  opacity: displayedText > index ? 1 : 0,
                  y: displayedText > index ? 0 : 10
                }}
                transition={{ duration: 0.5 }}
                className="text-white/90"
              >
                {index === 1 && (
                  <>
                    Sou eu, você. Estou te escrevendo de {futureDate.getFullYear()} porque hoje, 
                    <span className="text-purple-400 font-medium"> {today.toLocaleDateString('pt-BR')}</span>, 
                    foi o dia em que tudo mudou.
                  </>
                )}
                {index === 3 && (
                  <>
                    Sabe o que fez a diferença? <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent font-bold">Você não desistiu</span>. Você deu o primeiro passo, confiou no processo, e manteve seu compromisso mesmo nos dias difíceis.
                  </>
                )}
                {index !== 1 && index !== 3 && paragraph}
              </motion.p>
            ))}
            
            {/* Assinatura */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: displayedText >= letterParagraphs.length ? 1 : 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="pt-6 mt-4 border-t border-purple-500/20"
            >
              <div className="text-right pr-2">
                <p className="text-purple-300/70 text-sm mb-1">Com amor,</p>
                <p className="text-lg sm:text-xl text-purple-200 font-medium">
                  {profile.name} do Futuro <span className="text-amber-300">✨</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.button 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: displayedText >= letterParagraphs.length ? 1 : 0.3, y: 0 }} 
        transition={{ delay: 0.5 }} 
        onClick={onContinue} 
        disabled={displayedText < letterParagraphs.length}
        className="mt-6 w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white font-semibold text-lg shadow-xl shadow-purple-500/30 active:scale-[0.98] disabled:opacity-50 relative z-10 overflow-hidden group"
      >
        <span className="relative z-10">Começar minha transformação</span>
        <Sparkles className="inline-block ml-2 w-5 h-5 relative z-10" />
        {/* Shimmer effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </motion.button>
    </motion.div>
  )
}

// ============================================
// TELA: FEATURES (O Que Você Recebe) - DESIGN PREMIUM V2
// ============================================

const FeaturesScreen = ({ profile, onContinue }: { profile: UserProfile; onContinue: () => void }) => {
  // 6 benefícios principais conforme especificação
  const benefits = [
    {
      id: 'levia',
      icon: Sparkles,
      title: 'Lev.IA (IA Generativa)',
      description: 'Muito mais que um chatbot. Cria ferramentas, meditações e rituais na hora, só para você.',
      badge: 'NOVIDADE',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-900/40 to-pink-900/40',
      borderColor: 'border-purple-500/30'
    },
    {
      id: 'routines',
      icon: Heart,
      title: 'Rotinas para Humanos',
      description: 'Sistema que entende que você cansa. Respeita seus dias de baixa energia.',
      gradient: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-900/40 to-rose-900/40',
      borderColor: 'border-pink-500/30'
    },
    {
      id: 'guide',
      icon: Compass,
      title: 'Guia Pessoal de Bolso',
      description: 'Nunca mais se sinta perdida. O app diz exatamente o próximo passo.',
      gradient: 'from-amber-500 to-orange-500',
      bgGradient: 'from-amber-900/40 to-orange-900/40',
      borderColor: 'border-amber-500/30'
    },
    {
      id: 'progress',
      icon: TrendingUp,
      title: 'Progresso Visível',
      description: 'Gamificação que celebra suas vitórias. Evolua de "Semente" até "Deusa".',
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-900/40 to-teal-900/40',
      borderColor: 'border-emerald-500/30'
    },
    {
      id: 'future',
      icon: Key,
      title: 'Acesso Early Adopter',
      description: 'Garanta Comunidade, Marketplace e Newsletter VIP sem pagar extra.',
      gradient: 'from-amber-400 to-yellow-500',
      bgGradient: 'from-amber-900/40 to-yellow-900/40',
      borderColor: 'border-amber-400/30'
    },
    {
      id: 'content',
      icon: Headphones,
      title: 'Frequências & Biblioteca',
      description: 'Sons binaurais para ansiedade e e-books de aprofundamento.',
      gradient: 'from-indigo-500 to-purple-500',
      bgGradient: 'from-indigo-900/40 to-purple-900/40',
      borderColor: 'border-indigo-500/30'
    }
  ]

  return (
    <motion.div 
      className="min-h-screen flex flex-col p-4 pb-40 relative overflow-y-auto" 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
    >
      {/* Glow de fundo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-purple-600/15 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-6">
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center mx-auto mb-3 shadow-xl shadow-orange-500/30"
          >
            <Gift className="w-7 h-7 text-white" />
          </motion.div>
          <h1 className="text-xl font-bold text-white mb-1">O que você vai receber</h1>
          <p className="text-purple-200/60 text-sm">Tudo isso por menos que um café por dia</p>
        </div>

        {/* Grid de benefícios 2x3 */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div 
                key={benefit.id}
                initial={{ opacity: 0, y: 15 }} 
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + index * 0.05 }}
                className={`relative p-3 rounded-xl bg-gradient-to-br ${benefit.bgGradient} border ${benefit.borderColor}`}
              >
                {/* Badge NOVIDADE */}
                {benefit.badge && (
                  <motion.span
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-2 -right-2 px-2 py-0.5 text-[9px] font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg"
                  >
                    {benefit.badge}
                  </motion.span>
                )}
                
                {/* Ícone */}
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-2`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                
                {/* Texto */}
                <h4 className="text-white font-bold text-xs mb-1">{benefit.title}</h4>
                <p className="text-white/50 text-[10px] leading-relaxed line-clamp-2">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Mystery Card - Bônus Secreto */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="relative p-4 rounded-xl overflow-hidden mb-4"
          style={{
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(236, 72, 153, 0.15))'
          }}
        >
          {/* Conteúdo borrado fake */}
          <div className="absolute inset-0 flex items-center justify-center opacity-15 blur-sm pointer-events-none">
            <p className="text-white text-xs">Previsão Energética Semanal • Astrologia personalizada...</p>
          </div>
          
          {/* Conteúdo real */}
          <div className="relative z-10 flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/20 flex-shrink-0"
            >
              <Gift className="w-5 h-5 text-white" />
            </motion.div>
            
            <div>
              <h4 className="text-white font-bold text-sm">Bônus Secreto de Fundadora</h4>
              <p className="text-amber-300/70 text-xs">🔒 Revelado no 1º Acesso</p>
            </div>
          </div>
          
          {/* Borda */}
          <div className="absolute inset-0 rounded-xl border border-amber-400/20 pointer-events-none" />
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 mb-4"
        >
          <div className="flex -space-x-2">
            {['😊', '🥰', '😍'].map((emoji, i) => (
              <div key={i} className="w-6 h-6 rounded-full bg-purple-500/30 flex items-center justify-center border-2 border-[#0a0612] text-xs">
                {emoji}
              </div>
            ))}
          </div>
          <p className="text-white/60 text-xs">
            <span className="text-white font-semibold">+2.847</span> mulheres transformadas
          </p>
        </motion.div>

        {/* Urgência */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.45 }} 
          className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3"
        >
          <div className="w-9 h-9 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0">
            <Flame className="w-4 h-4 text-rose-400" />
          </div>
          <div>
            <p className="text-white font-medium text-sm">🔥 Oferta de Fundadora</p>
            <p className="text-rose-300/60 text-xs">Restam apenas 47 vagas com desconto</p>
          </div>
        </motion.div>
      </div>

      {/* Footer fixo */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.5 }} 
        className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0a0612] via-[#0a0612]/95 to-transparent z-40"
      >
        <motion.button 
          onClick={onContinue}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white font-semibold text-lg shadow-xl shadow-purple-500/30 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <span>Ver planos e preços</span>
          <ArrowRight className="w-5 h-5" />
        </motion.button>
        
        <p className="text-center text-white/30 text-xs mt-2">
          Cancele quando quiser • 7 dias de garantia
        </p>
      </motion.div>
    </motion.div>
  )
}

// ============================================
// TELA: PAYWALL
// ============================================

const PaywallScreen = ({ profile, onSelectPlan }: { profile: UserProfile; onSelectPlan: (plan: string) => void }) => {
  const [selectedPlan, setSelectedPlan] = useState<string>('annual')
  const [isProcessing, setIsProcessing] = useState(false)

  const plans = [
    { id: 'weekly', name: 'Semanal', price: 14.90, period: '/semana', description: 'Para quem quer testar' },
    { id: 'monthly', name: 'Mensal', price: 29.90, period: '/mês', description: 'Flexibilidade total' },
    { id: 'annual', name: 'Anual', price: 89.90, period: '/ano', monthlyEquivalent: 7.49, description: 'Melhor investimento', highlight: 'Economize 75%', isPopular: true }
  ]

  const handleContinue = () => {
    setIsProcessing(true)
    setTimeout(() => {
      onSelectPlan(selectedPlan)
    }, 1500)
  }

  const selectedPlanData = plans.find(p => p.id === selectedPlan)

  return (
    <motion.div 
      className="min-h-screen flex flex-col p-4 pb-48 overflow-y-auto" 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
    >
      {/* Header */}
      <div className="text-center mb-6">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-purple-500/30"
        >
          <Crown className="w-7 h-7 text-white" />
        </motion.div>
        <h1 className="text-xl font-bold text-white mb-1">
          Invista em você{profile.name ? `, ${profile.name}` : ''}.
        </h1>
        <p className="text-lg text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-semibold mb-1">
          Você merece.
        </p>
        <p className="text-purple-200/50 text-sm">Escolha o plano que cabe no seu momento.</p>
      </div>

      {/* Garantia */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="flex items-center justify-center gap-2 mb-5 py-2 px-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 mx-auto"
      >
        <Shield className="w-4 h-4 text-emerald-400" />
        <span className="text-emerald-400 text-sm font-medium">7 dias de garantia total</span>
      </motion.div>

      {/* Seletor de Planos */}
      <div className="space-y-3 mb-6">
        {plans.map((plan, index) => (
          <motion.button
            key={plan.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + index * 0.1 }}
            onClick={() => setSelectedPlan(plan.id)}
            className={`w-full p-4 rounded-2xl border-2 transition-all relative text-left ${
              selectedPlan === plan.id 
                ? plan.isPopular 
                  ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-amber-400' 
                  : 'bg-purple-500/20 border-purple-500' 
                : 'bg-white/5 border-white/10'
            }`}
          >
            {/* Badge Melhor Custo-Benefício */}
            {plan.isPopular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold whitespace-nowrap">
                ⭐ Melhor Custo-Benefício
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Radio */}
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedPlan === plan.id 
                    ? plan.isPopular ? 'border-amber-400 bg-amber-400' : 'border-purple-500 bg-purple-500'
                    : 'border-white/30'
                }`}>
                  {selectedPlan === plan.id && <Check className="w-3 h-3 text-white" />}
                </div>
                
                {/* Info */}
                <div>
                  <p className={`font-semibold ${selectedPlan === plan.id ? 'text-white' : 'text-white/80'}`}>
                    {plan.name}
                  </p>
                  <p className="text-white/50 text-xs">{plan.description}</p>
                </div>
              </div>
              
              {/* Preço */}
              <div className="text-right">
                <p className={`text-lg font-bold ${plan.isPopular && selectedPlan === plan.id ? 'text-amber-400' : 'text-white'}`}>
                  R$ {plan.price.toFixed(2).replace('.', ',')}
                  <span className="text-sm font-normal text-white/50">{plan.period}</span>
                </p>
                {plan.monthlyEquivalent && (
                  <p className="text-emerald-400 text-xs font-medium">
                    = R$ {plan.monthlyEquivalent.toFixed(2).replace('.', ',')}/mês
                  </p>
                )}
              </div>
            </div>
            
            {/* Highlight */}
            {plan.highlight && selectedPlan === plan.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-3 pt-3 border-t border-amber-400/20"
              >
                <p className="text-amber-300 text-xs text-center">
                  💰 {plan.highlight} em relação ao mensal
                </p>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      {/* Social Proof */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 0.4 }} 
        className="p-3 rounded-xl bg-white/5 mb-4"
      >
        <div className="flex items-center justify-center gap-2">
          <div className="flex -space-x-2">
            {['👩🏻', '👩🏽', '👩🏿'].map((emoji, i) => (
              <div key={i} className="w-7 h-7 rounded-full bg-purple-500/30 flex items-center justify-center text-sm border-2 border-[#0a0612]">
                {emoji}
              </div>
            ))}
          </div>
          <p className="text-purple-200/60 text-xs">
            <span className="text-white font-medium">+2.847 mulheres</span> se inscreveram
          </p>
        </div>
      </motion.div>

      {/* Footer Fixo */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.5 }} 
        className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0a0612] via-[#0a0612]/95 to-transparent z-40"
      >
        {/* Preço selecionado */}
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-white/60 text-sm">Plano {selectedPlanData?.name}</span>
          <div className="text-right">
            <span className="text-white font-bold text-lg">
              R$ {selectedPlanData?.price.toFixed(2).replace('.', ',')}
            </span>
            <span className="text-white/50 text-sm">{selectedPlanData?.period}</span>
            {selectedPlanData?.monthlyEquivalent && (
              <p className="text-emerald-400 text-xs">R$ {selectedPlanData.monthlyEquivalent.toFixed(2).replace('.', ',')}/mês</p>
            )}
          </div>
        </div>

        {/* CTA */}
        <motion.button 
          onClick={handleContinue}
          disabled={isProcessing}
          animate={isProcessing ? {} : { scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white font-bold text-base shadow-xl shadow-purple-500/30 disabled:opacity-70 flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Processando...
            </>
          ) : (
            <>
              Começar Minha Transformação
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </motion.button>

        {/* Badges de Pagamento */}
        <div className="flex items-center justify-center flex-wrap gap-x-2 gap-y-1 mt-3 text-white/40 text-xs">
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3" />
            <span>Seguro via Cakto</span>
          </div>
          <span>•</span>
          <span>💠 Pix</span>
          <span>•</span>
          <span>💳 Cartão</span>
          <span>•</span>
          <span className="text-emerald-400 font-medium">✂️ Pix Parcelado</span>
        </div>
        
        <p className="text-center text-white/30 text-xs mt-2">
          Cancele quando quiser
        </p>
      </motion.div>
    </motion.div>
  )
}

// ============================================
// TELA: SUCCESS
// ============================================

const SuccessScreen = ({ profile, onEnterApp }: { profile: UserProfile; onEnterApp?: () => void }) => (
  <motion.div className="min-h-screen flex flex-col items-center justify-center p-6 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5 }} className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mb-6 shadow-2xl shadow-green-500/30">
      <Check className="w-12 h-12 text-white" />
    </motion.div>
    <h1 className="text-3xl font-bold text-white mb-3">Bem-vinda, {profile.name}! 🎉</h1>
    <p className="text-purple-200/70 text-lg max-w-sm mb-8">Sua jornada de transformação começa agora. A Lev.IA está ansiosa para te conhecer!</p>
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="w-full max-w-sm">
      <button 
        onClick={onEnterApp}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white font-semibold text-lg shadow-xl shadow-purple-500/30 active:scale-[0.98]"
      >
        Entrar no app
        <Sparkles className="inline-block ml-2 w-5 h-5" />
      </button>
    </motion.div>
  </motion.div>
)

// ============================================
// COMPONENTE PRINCIPAL
// ============================================

interface OnboardingQuizProps {
  onComplete?: (profile: UserProfile) => void
}

export default function OnboardingQuiz({ onComplete }: OnboardingQuizProps) {
  const router = useRouter()
  const [step, setStep] = useState<QuizStep>('welcome')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswer[]>([])
  const [profile, setProfile] = useState<UserProfile>({
    name: '', age: '', goal: '', painPoints: [], energyLevel: '', sleepQuality: '',
    stressLevel: '', supportSystem: '', timeAvailable: '', yesCount: 0, archetype: 'visionaria'
  })

  const handleAnswer = useCallback((answer: string | boolean) => {
    const question = questions[currentQuestionIndex]
    setAnswers(prev => [...prev, { questionId: question.id, answer }])
    
    setProfile(prev => {
      const updated = { ...prev }
      switch (question.id) {
        case 'name': updated.name = answer as string; break
        case 'age': updated.age = answer as string; break
        case 'main-goal': updated.goal = answer as string; break
        case 'energy-level': updated.energyLevel = answer as string; break
        case 'sleep-quality': updated.sleepQuality = answer as string; break
        case 'stress-level': updated.stressLevel = answer as string; break
        case 'time-available': updated.timeAvailable = answer as string; break
        case 'support-system': updated.supportSystem = answer as string; break
        default: if (question.type === 'yesno' && answer === true) updated.yesCount += 1
      }
      return updated
    })

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    } else {
      setProfile(prev => {
        let archetype: UserProfile['archetype'] = 'visionaria'
        if (prev.goal === 'ansiedade' || prev.stressLevel === 'high') archetype = 'guerreira'
        else if (prev.goal === 'autoestima' || prev.supportSystem === 'weak') archetype = 'musa'
        else if (prev.goal === 'equilibrio' || prev.supportSystem === 'strong') archetype = 'guardia'
        return { ...prev, archetype }
      })
      setStep('analyzing')
      setTimeout(() => setStep('diagnosis'), 9000)
    }
  }, [currentQuestionIndex])

  return (
    <div className="min-h-screen bg-[#0f0a15] text-white overflow-x-hidden">
      <div className="fixed inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-pink-900/20 pointer-events-none" />
      <FloatingParticles />
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
      
      <AnimatePresence mode="wait">
        {step === 'welcome' && <WelcomeScreen key="welcome" onStart={() => setStep('questions')} />}
        {step === 'questions' && <QuestionScreen key={`q-${currentQuestionIndex}`} question={questions[currentQuestionIndex]} onAnswer={handleAnswer} currentIndex={currentQuestionIndex} totalQuestions={questions.length} userName={profile.name} />}
        {step === 'analyzing' && <AnalyzingScreen key="analyzing" userName={profile.name} />}
        {step === 'diagnosis' && <DiagnosisScreen key="diagnosis" profile={profile} onContinue={() => setStep('contract')} />}
        {step === 'contract' && <ContractScreen key="contract" profile={profile} onComplete={() => {
          // Salvar profile no localStorage para o paywall usar
          localStorage.setItem('levia_quiz_profile', JSON.stringify(profile))
          localStorage.setItem('levia_user_name', profile.name)
          
          // IMPORTANTE: Chamar onComplete para atualizar o estado no app/page.tsx
          if (onComplete) {
            onComplete(profile)
          }
          
          // Redirecionar para o paywall externo
          router.push('/paywall')
        }} />}
        {step === 'future-letter' && <FutureLetterScreen key="future-letter" profile={profile} onContinue={() => setStep('features')} />}
        {step === 'features' && <FeaturesScreen key="features" profile={profile} onContinue={() => setStep('paywall')} />}
        {step === 'paywall' && <PaywallScreen key="paywall" profile={profile} onSelectPlan={(plan) => { console.log('Plano:', plan); setStep('success') }} />}
        {step === 'success' && <SuccessScreen key="success" profile={profile} onEnterApp={() => onComplete?.(profile)} />}
      </AnimatePresence>
    </div>
  )
}
