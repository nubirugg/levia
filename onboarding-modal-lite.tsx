"use client"

/**
 * 👋 ONBOARDING MODAL - CSS PURO
 * Sem Framer Motion para melhor performance
 */

import { useState, useEffect } from "react"
import { useUserStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Heart, Target, ArrowRight } from "lucide-react"
import { LeviaLogo } from "@/components/levia-logo"
import { cn } from "@/lib/utils"

interface OnboardingModalProps {
  onComplete: () => void
}

export function OnboardingModal({ onComplete }: OnboardingModalProps) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState("")
  const [isVisible, setIsVisible] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const { updateUser } = useUserStore()

  // Animação de entrada
  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true))
  }, [])

  const steps = [
    {
      icon: <LeviaLogo size={48} showGlow />,
      title: "Bem-vinda à Lévia ✨",
      description: "Seu espaço de autocuidado e crescimento pessoal",
    },
    {
      icon: <Heart className="w-12 h-12 text-rose-400" />,
      title: "Cuidar de você é prioridade",
      description: "Pequenos hábitos diários transformam sua vida",
    },
    {
      icon: <Target className="w-12 h-12 text-emerald-400" />,
      title: "Sem pressão, só progresso",
      description: "Vamos juntas, no seu ritmo",
    },
  ]

  const handleNext = () => {
    if (step < steps.length) {
      setIsTransitioning(true)
      setTimeout(() => {
        setStep(step + 1)
        setIsTransitioning(false)
      }, 150)
    }
  }

  const handleComplete = () => {
    if (name.trim().length < 2) return
    
    const trimmedName = name.trim()
    
    // Salvar no store
    updateUser({
      name: trimmedName,
      onboardingCompleted: true,
    })
    
    // Salvar também no localStorage (para sincronização imediata)
    localStorage.setItem('levia_user_name', trimmedName)
    
    // Disparar evento para atualizar a home
    window.dispatchEvent(new CustomEvent('levia_name_updated', { detail: trimmedName }))
    
    onComplete()
  }

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 transition-opacity duration-300",
        isVisible ? "opacity-100" : "opacity-0"
      )}
    >
      <div
        className={cn(
          "w-full max-w-md bg-card rounded-3xl p-8 shadow-2xl border border-border transition-all duration-300",
          isVisible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        )}
      >
        {step < steps.length ? (
          <div 
            className={cn(
              "text-center transition-all duration-150",
              isTransitioning ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"
            )}
          >
            <div className="mb-6 flex justify-center">
              <div className="p-4 rounded-full bg-gradient-to-br from-amber-100 to-rose-100 dark:from-amber-900/30 dark:to-rose-900/30 anim-scale-in">
                {steps[step].icon}
              </div>
            </div>

            <h2 className="text-2xl font-bold text-foreground mb-3">{steps[step].title}</h2>
            <p className="text-muted-foreground mb-8">{steps[step].description}</p>

            <div className="flex justify-center gap-2 mb-6">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-2 h-2 rounded-full transition-colors duration-200",
                    i === step ? "bg-amber-500" : "bg-muted"
                  )}
                />
              ))}
            </div>

            <Button
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white rounded-xl py-6"
            >
              Continuar
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        ) : (
          <div 
            className={cn(
              "text-center transition-all duration-150",
              isTransitioning ? "opacity-0" : "opacity-100"
            )}
          >
            <div className="text-6xl mb-6 anim-scale-in">
              💛
            </div>

            <h2 className="text-2xl font-bold text-foreground mb-3">Como posso te chamar?</h2>
            <p className="text-muted-foreground mb-6">
              Quero te chamar pelo nome 💜
            </p>

            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome ou apelido"
              className="mb-2 text-center text-lg py-6 rounded-xl border-2 border-amber-200 dark:border-amber-800 focus:border-amber-400"
              autoFocus
            />
            
            {name.trim().length === 0 && (
              <p className="text-sm text-amber-500/80 mb-4">
                Me conta seu nome para começarmos 😊
              </p>
            )}
            {name.trim().length > 0 && name.trim().length < 2 && (
              <p className="text-sm text-amber-500/80 mb-4">
                Só mais uma letrinha...
              </p>
            )}
            {name.trim().length >= 2 && (
              <p className="text-sm text-emerald-500 mb-4">
                Prazer, {name.trim().split(' ')[0]}! 💜
              </p>
            )}

            <Button
              onClick={handleComplete}
              disabled={name.trim().length < 2}
              className="w-full bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white rounded-xl py-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Começar minha jornada ✨
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default OnboardingModal
