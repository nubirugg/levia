"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🏠 MEU ESPAÇO - Santuário Digital / Inventário
 * ═══════════════════════════════════════════════════════════════════════════
 */

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { 
  Crown, Lock, Unlock, Check, ChevronRight,
  Bell, Moon, Shield, HelpCircle, LogOut, Sparkles,
  Trophy, Star, Heart, Gift, BookOpen, Music, Image as ImageIcon, Flame
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useUserStore } from "@/lib/store"
import { ForceUpdateButton, APP_VERSION } from "./update-prompt"
import { ContractDisplay } from "./commitment-contract"
import { getCommitmentContract } from "@/lib/behavior-system"

interface MySpacePageProps {
  onShowPaywall: () => void
  onNavigateToMarketplace?: () => void
}

// Conquistas do sistema
const ACHIEVEMENTS = [
  { id: "first_ritual", name: "Primeiro Ritual", description: "Complete seu primeiro ritual", emoji: "✨", condition: "rituals", target: 1 },
  { id: "week_streak", name: "Chama de 7 Dias", description: "Mantenha sua chama acesa por 7 dias", emoji: "🔥", condition: "streak", target: 7 },
  { id: "month_streak", name: "Guardiã da Chama", description: "30 dias consecutivos", emoji: "👑", condition: "streak", target: 30 },
  { id: "first_ebook", name: "Leitora Curiosa", description: "Leia seu primeiro e-book", emoji: "📖", condition: "ebooks", target: 1 },
  { id: "first_frequency", name: "Sintonia Inicial", description: "Ouça sua primeira frequência", emoji: "🎵", condition: "frequencies", target: 1 },
  { id: "levia_friend", name: "Amiga da Lev.IA", description: "Converse 10x com a Lev.IA", emoji: "💜", condition: "chats", target: 10 },
  { id: "collector", name: "Colecionadora", description: "Desbloqueie 5 itens na loja", emoji: "🎁", condition: "items", target: 5 },
  { id: "consistent", name: "Consistente", description: "Complete 50 rituais", emoji: "⭐", condition: "rituals", target: 50 },
]

// Fases de evolução
const PHASES = [
  { name: "Semente", emoji: "🌱", days: 0 },
  { name: "Broto", emoji: "🌿", days: 7 },
  { name: "Flor", emoji: "🌸", days: 21 },
  { name: "Árvore", emoji: "🌳", days: 45 },
  { name: "Jardim", emoji: "🌺", days: 90 },
  { name: "Floresta", emoji: "🌲", days: 180 },
  { name: "Universo", emoji: "✨", days: 365 },
]

export function MySpacePage({ onShowPaywall, onNavigateToMarketplace }: MySpacePageProps) {
  const router = useRouter()
  const { user, loadUser, getMaxStreak, getTotalHabitsCompleted } = useUserStore()
  const [activeSection, setActiveSection] = useState<"conquistas" | "inventario" | "config">("conquistas")
  const [name, setName] = useState("")
  const [darkMode, setDarkMode] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [progress, setProgress] = useState({
    rituals: 0,
    streak: 0,
    ebooks: 0,
    frequencies: 0,
    chats: 0,
    items: 0,
    totalDays: 0,
  })
  const [contract, setContract] = useState<ReturnType<typeof getCommitmentContract>>(null)
  
  // Marcar como montado para evitar erros de hidratação
  useEffect(() => {
    setMounted(true)
  }, [])
  
  // Carregar dados do localStorage de forma segura
  useEffect(() => {
    if (!mounted) return
    
    try {
      const maxStreak = getMaxStreak()
      const totalRituals = getTotalHabitsCompleted()
      
      setProgress({
        rituals: totalRituals || 0,
        streak: maxStreak || 0,
        ebooks: parseInt(localStorage.getItem("levia_ebooks_read") || "0") || 0,
        frequencies: parseInt(localStorage.getItem("levia_frequencies_played") || "0") || 0,
        chats: parseInt(localStorage.getItem("levia_chat_count") || "0") || 0,
        items: parseInt(localStorage.getItem("levia_items_bought") || "0") || 0,
        totalDays: parseInt(localStorage.getItem("levia_days_used") || "1") || 1,
      })
      
      // Carregar contrato de compromisso
      setContract(getCommitmentContract())
    } catch (e) {
      console.error("Error loading progress:", e)
    }
  }, [mounted, getMaxStreak, getTotalHabitsCompleted])
  
  useEffect(() => {
    loadUser()
  }, [loadUser])
  
  useEffect(() => {
    if (user?.name) setName(user.name)
  }, [user?.name])
  
  // Verificar se conquista está desbloqueada
  const isUnlocked = (condition: string, target: number): boolean => {
    const value = progress[condition as keyof typeof progress] || 0
    return value >= target
  }
  
  // Fase atual
  const currentPhase = PHASES.reduce((acc, phase) => 
    progress.totalDays >= phase.days ? phase : acc
  , PHASES[0])
  
  // Próxima fase
  const nextPhase = PHASES.find(p => p.days > progress.totalDays)
  const daysToNextPhase = nextPhase ? nextPhase.days - progress.totalDays : 0
  
  const isPremium = user?.isPremium || false
  const pearls = user?.pearls || 0

  // Não renderizar até montar (evita erros de hidratação)
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0a0612] via-[#0f0a15] to-[#150a1e] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0612] via-[#0f0a15] to-[#150a1e] pb-24">
      {/* Header com perfil */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-pink-900/20 to-transparent" />
        
        <div className="relative max-w-lg mx-auto px-4 pt-12 pb-6">
          {/* Foto e nome */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-3xl shadow-xl shadow-purple-500/30">
                {currentPhase.emoji}
              </div>
              {isPremium && (
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 flex items-center justify-center shadow-lg">
                  <Crown className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
            
            <div className="flex-1">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
                {user?.name || "Visionária"}
              </h1>
              <p className="text-purple-300 text-sm">{currentPhase.name} • Nível {PHASES.indexOf(currentPhase) + 1}</p>
              
              {nextPhase && (
                <div className="mt-2">
                  <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                    <span>{progress.totalDays} dias</span>
                    <span>{nextPhase.emoji} {nextPhase.name} em {daysToNextPhase}d</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all"
                      style={{ width: `${Math.min(100, ((progress.totalDays - currentPhase.days) / (nextPhase.days - currentPhase.days)) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Stats rápidos */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/5 rounded-2xl p-3 text-center border border-white/10">
              <div className="text-2xl mb-1">🔥</div>
              <p className="text-white font-bold">{progress.streak}</p>
              <p className="text-white/50 text-xs">Dias de Brilho</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 text-center border border-white/10">
              <div className="text-2xl mb-1">💎</div>
              <p className="text-white font-bold">{pearls}</p>
              <p className="text-white/50 text-xs">Pérolas</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 text-center border border-white/10">
              <div className="text-2xl mb-1">✨</div>
              <p className="text-white font-bold">{progress.rituals}</p>
              <p className="text-white/50 text-xs">Rituais</p>
            </div>
          </div>
          
          {/* Card Indicar Amigas */}
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: 'Lévia - Autocuidado com IA',
                  text: 'Conheça a Lévia! Seu app de autocuidado com inteligência artificial 💜',
                  url: 'https://levia.app'
                })
              }
            }}
            className="mt-4 w-full p-4 rounded-2xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 flex items-center gap-4 hover:from-pink-500/30 hover:to-purple-500/30 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-white font-semibold">Cupom de Amiga</h3>
              <p className="text-white/60 text-xs">Indique amigas e ganhe benefícios exclusivos</p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/40" />
          </button>
          
          {/* Contrato de Compromisso */}
          {contract && (
            <div className="mt-4">
              <ContractDisplay contract={contract} />
            </div>
          )}
        </div>
      </header>
      
      {/* Tabs de seções */}
      <div className="max-w-lg mx-auto px-4 mb-4">
        <div className="flex gap-2 p-1 bg-white/5 rounded-2xl">
          {[
            { id: "conquistas", label: "Conquistas", icon: Trophy },
            { id: "inventario", label: "Inventário", icon: Gift },
            { id: "config", label: "Preferências", icon: Sparkles },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id as any)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm transition-all",
                activeSection === tab.id
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  : "text-white/60 hover:text-white"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Conteúdo das seções */}
      <main className="max-w-lg mx-auto px-4">
        {activeSection === "conquistas" && (
          <div className="space-y-4">
            {/* Desbloqueadas */}
            <section>
              <h3 className="text-white/50 text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                <Unlock className="w-3 h-3" /> Conquistadas
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {ACHIEVEMENTS.filter(a => isUnlocked(a.condition, a.target)).map(achievement => (
                  <div
                    key={achievement.id}
                    className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30"
                  >
                    <div className="text-3xl mb-2">{achievement.emoji}</div>
                    <h4 className="text-white font-semibold text-sm">{achievement.name}</h4>
                    <p className="text-white/50 text-xs mt-1">{achievement.description}</p>
                    <div className="mt-2 flex items-center gap-1 text-emerald-400 text-xs">
                      <Check className="w-3 h-3" /> Desbloqueada
                    </div>
                  </div>
                ))}
                {ACHIEVEMENTS.filter(a => isUnlocked(a.condition, a.target)).length === 0 && (
                  <div className="col-span-2 p-6 text-center text-white/40">
                    <Trophy className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Nenhuma conquista ainda</p>
                    <p className="text-xs mt-1">Complete rituais para desbloquear!</p>
                  </div>
                )}
              </div>
            </section>
            
            {/* Bloqueadas */}
            <section>
              <h3 className="text-white/50 text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                <Lock className="w-3 h-3" /> Por conquistar
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {ACHIEVEMENTS.filter(a => !isUnlocked(a.condition, a.target)).map(achievement => (
                  <div
                    key={achievement.id}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 opacity-60"
                  >
                    <div className="text-3xl mb-2 grayscale">{achievement.emoji}</div>
                    <h4 className="text-white/70 font-semibold text-sm">{achievement.name}</h4>
                    <p className="text-white/40 text-xs mt-1">{achievement.description}</p>
                    <div className="mt-2 flex items-center gap-1 text-white/30 text-xs">
                      <Lock className="w-3 h-3" /> Bloqueada
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
        
        {activeSection === "inventario" && (
          <div className="space-y-4">
            {/* E-books */}
            <section className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold">Biblioteca</h3>
                  <p className="text-white/50 text-xs">{progress.ebooks} e-books lidos</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/30" />
              </div>
            </section>
            
            {/* Frequências */}
            <section className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <Music className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold">Frequências</h3>
                  <p className="text-white/50 text-xs">{progress.frequencies} sessões</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/30" />
              </div>
            </section>
            
            {/* Wallpapers */}
            <section className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-pink-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold">Wallpapers</h3>
                  <p className="text-white/50 text-xs">2 desbloqueados</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/30" />
              </div>
            </section>
            
            {/* Loja */}
            <button
              onClick={onNavigateToMarketplace}
              className="w-full p-4 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-white font-semibold">Loja de Pérolas</h3>
                <p className="text-emerald-300/70 text-sm">Troque pérolas por itens especiais</p>
              </div>
              <ChevronRight className="w-5 h-5 text-emerald-400" />
            </button>
          </div>
        )}
        
        {activeSection === "config" && (
          <div className="space-y-3">
            {/* Perfil */}
            <section className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-white/50 text-xs uppercase tracking-wider mb-3">Perfil</h3>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="flex-1 bg-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 border border-white/10 focus:border-purple-500/50 outline-none"
                />
                <button
                  onClick={() => {
                    try {
                      const userData = localStorage.getItem("levia_user")
                      if (userData) {
                        const parsed = JSON.parse(userData)
                        parsed.name = name
                        localStorage.setItem("levia_user", JSON.stringify(parsed))
                        window.dispatchEvent(new Event("storage"))
                      }
                    } catch (e) {
                      console.error("Error saving name:", e)
                    }
                  }}
                  className="px-4 py-3 rounded-xl bg-purple-500 text-white font-medium"
                >
                  Salvar
                </button>
              </div>
            </section>
            
            {/* Preferências */}
            <section className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <h3 className="text-white/50 text-xs uppercase tracking-wider">Preferências</h3>
              
              {/* Tema */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Moon className="w-5 h-5 text-purple-400" />
                  <span className="text-white">Modo escuro</span>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={cn(
                    "w-12 h-7 rounded-full p-1 transition-colors",
                    darkMode ? "bg-purple-500" : "bg-white/20"
                  )}
                >
                  <div className={cn(
                    "w-5 h-5 rounded-full bg-white transition-transform",
                    darkMode ? "translate-x-5" : "translate-x-0"
                  )} />
                </button>
              </div>
              
              {/* Notificações */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-purple-400" />
                  <span className="text-white">Sussurros (notificações)</span>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={cn(
                    "w-12 h-7 rounded-full p-1 transition-colors",
                    notifications ? "bg-purple-500" : "bg-white/20"
                  )}
                >
                  <div className={cn(
                    "w-5 h-5 rounded-full bg-white transition-transform",
                    notifications ? "translate-x-5" : "translate-x-0"
                  )} />
                </button>
              </div>
            </section>
            
            {/* Links */}
            <section className="space-y-2">
              <button 
                onClick={() => router.push("/ajuda")}
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3 hover:bg-white/10 transition-colors"
              >
                <HelpCircle className="w-5 h-5 text-white/50" />
                <span className="text-white flex-1 text-left">Central de Ajuda</span>
                <ChevronRight className="w-5 h-5 text-white/30" />
              </button>
              
              <button 
                onClick={() => router.push("/termos")}
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3 hover:bg-white/10 transition-colors"
              >
                <Shield className="w-5 h-5 text-white/50" />
                <span className="text-white flex-1 text-left">Termos e Privacidade</span>
                <ChevronRight className="w-5 h-5 text-white/30" />
              </button>
              
              <button 
                onClick={() => {
                  try {
                    localStorage.clear()
                    window.location.href = "/login"
                  } catch (e) {
                    window.location.href = "/login"
                  }
                }}
                className="w-full p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center gap-3"
              >
                <LogOut className="w-5 h-5 text-red-400" />
                <span className="text-red-400 flex-1 text-left">Sair</span>
              </button>
            </section>
            
            {/* Atualização */}
            <section className="space-y-2">
              <ForceUpdateButton />
            </section>
            
            {/* Versão */}
            <p className="text-center text-white/30 text-xs pt-4">
              Lévia v{APP_VERSION} • Com 💜 por você
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

export default MySpacePage
