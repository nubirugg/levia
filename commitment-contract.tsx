"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 📜 COMMITMENT CONTRACT - Contrato de Compromisso
 * ═══════════════════════════════════════════════════════════════════════════
 * Técnica: Consistência (Iceberg)
 * 
 * O usuário "assina" digitalmente um contrato consigo mesma.
 * Baseado na pesquisa do Fabulous - aumenta retenção significativamente.
 */

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Heart, Check, Edit3 } from "lucide-react"
import { saveCommitmentContract, CommitmentContract } from "@/lib/behavior-system"
import confetti from "canvas-confetti"

interface CommitmentContractProps {
  name: string
  dailyTime: string
  onComplete: () => void
}

const TIME_TO_MINUTES: Record<string, number> = {
  "5min": 5,
  "10min": 10,
  "15min": 15,
  "20min+": 20,
}

export function CommitmentContractComponent({ 
  name, 
  dailyTime,
  onComplete 
}: CommitmentContractProps) {
  const [signature, setSignature] = useState("")
  const [isSigning, setIsSigning] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  
  const minutes = TIME_TO_MINUTES[dailyTime] || 5
  const displayName = name || "Guerreira"
  
  // Commitment text
  const commitmentText = `Eu, ${displayName}, me comprometo a investir ${minutes} minutos por dia em mim mesma. Sei que não preciso ser perfeita – só preciso aparecer. Um dia de cada vez, um hábito de cada vez.`
  
  const handleSign = async () => {
    if (signature.trim().length < 2) return
    
    setIsSigning(true)
    
    // Salvar contrato
    const contract: CommitmentContract = {
      signedAt: new Date().toISOString(),
      name: displayName,
      commitment: commitmentText,
      dailyMinutes: minutes,
      signature: signature.trim()
    }
    
    saveCommitmentContract(contract)
    
    // Animação de sucesso
    await new Promise(resolve => setTimeout(resolve, 500))
    
    setShowSuccess(true)
    
    // Confetti celebratório
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#EC4899', '#8B5CF6', '#10B981']
    })
    
    // Callback após animação
    setTimeout(() => {
      onComplete()
    }, 2000)
  }
  
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <AnimatePresence mode="wait">
        {!showSuccess ? (
          <motion.div
            key="contract"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            {/* Header */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center shadow-lg shadow-amber-500/30"
              >
                <Heart className="w-8 h-8 text-white" />
              </motion.div>
              <h2 className="text-xl font-bold text-foreground">
                Um Compromisso com Você Mesma
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Esse contrato é seu lembrete nos dias difíceis
              </p>
            </div>
            
            {/* Contract Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative bg-gradient-to-br from-amber-50 to-rose-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 border-2 border-amber-200 dark:border-amber-800 shadow-xl"
            >
              {/* Decorative corners */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-400 rounded-tl" />
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-400 rounded-tr" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-400 rounded-bl" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-400 rounded-br" />
              
              {/* Contract text */}
              <div className="text-center mb-6">
                <p className="text-lg font-serif text-foreground leading-relaxed italic">
                  "{commitmentText}"
                </p>
              </div>
              
              {/* Signature line */}
              <div className="relative">
                <div className="border-b-2 border-dashed border-amber-300 dark:border-amber-700 pb-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Edit3 className="w-4 h-4 text-amber-500" />
                    <input
                      ref={inputRef}
                      type="text"
                      value={signature}
                      onChange={(e) => setSignature(e.target.value)}
                      placeholder="Assine aqui com seu nome..."
                      className="w-full bg-transparent text-center text-lg font-signature text-foreground placeholder:text-muted-foreground/50 outline-none"
                      style={{ fontFamily: "'Caveat', cursive" }}
                    />
                  </div>
                </div>
                <p className="text-xs text-center text-muted-foreground">
                  Sua assinatura digital ✨
                </p>
              </div>
            </motion.div>
            
            {/* Sign button */}
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSign}
              disabled={signature.trim().length < 2 || isSigning}
              className={`
                w-full mt-6 py-4 rounded-xl font-semibold text-white
                flex items-center justify-center gap-2
                transition-all duration-200
                ${signature.trim().length >= 2 
                  ? 'bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 shadow-lg shadow-amber-500/30' 
                  : 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed opacity-50'
                }
              `}
            >
              {isSigning ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-5 h-5" />
                  </motion.div>
                  Selando seu compromisso...
                </>
              ) : (
                <>
                  <Heart className="w-5 h-5" />
                  Assinar Meu Compromisso
                </>
              )}
            </motion.button>
            
            {/* Helper text */}
            <p className="text-xs text-center text-muted-foreground mt-4">
              Este contrato ficará visível no seu perfil como lembrete 💜
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-xl shadow-emerald-500/30"
            >
              <Check className="w-12 h-12 text-white" />
            </motion.div>
            
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-bold text-foreground mb-2"
            >
              Compromisso Selado! 💜
            </motion.h2>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground"
            >
              {displayName}, sua jornada começa agora.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/**
 * Componente para exibir o contrato no perfil
 */
interface ContractDisplayProps {
  contract: CommitmentContract
  className?: string
}

export function ContractDisplay({ contract, className }: ContractDisplayProps) {
  const signedDate = new Date(contract.signedAt).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
  
  return (
    <div className={`relative bg-gradient-to-br from-amber-50 to-rose-50 dark:from-slate-800/50 dark:to-slate-900/50 rounded-2xl p-4 border border-amber-200 dark:border-amber-800/50 ${className}`}>
      {/* Decorative seal */}
      <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center shadow-lg">
        <Heart className="w-6 h-6 text-white" />
      </div>
      
      <h4 className="text-sm font-semibold text-amber-700 dark:text-amber-300 mb-2">
        📜 Meu Compromisso
      </h4>
      
      <p className="text-sm text-foreground/80 italic mb-3 leading-relaxed">
        "{contract.commitment}"
      </p>
      
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Assinado: {contract.signature}</span>
        <span>{signedDate}</span>
      </div>
    </div>
  )
}

export default CommitmentContractComponent
