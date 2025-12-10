"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 BIBLIOTECA DRIP - Sistema de Liberação Progressiva
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Sem distinção free/premium - tudo é pago
 * Conteúdo liberado conforme dias de jornada
 * Cria antecipação e engajamento
 */

import { useState, useEffect, useRef, useMemo } from "react"
import { 
  ArrowLeft, Headphones, BookOpen, Play, Pause, 
  Lock, Clock, X, Volume2, VolumeX, Sparkles, Gift,
  ChevronRight, Check
} from "lucide-react"
import { cn } from "@/lib/utils"
import { 
  DRIP_EBOOKS, 
  DRIP_FREQUENCIES,
  getJourneyDay,
  isEbookUnlocked,
  isFrequencyUnlocked,
  getUnlockedEbooks,
  getUnlockedFrequencies,
  getNextEbookToUnlock,
  getNextFrequencyToUnlock,
  hasNewContentToday,
  markEbookAsRead,
  isEbookRead,
  type DripEbook,
  type DripFrequency
} from "@/lib/drip-content-system"
import { playSound } from "@/lib/behavior-system"
import { ImageEbookReader } from "@/components/image-ebook-reader"

// ═══════════════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════════════

interface BibliotecaDripProps {
  onBack: () => void
  initialTab?: "frequencias" | "ebooks"
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════

export function BibliotecaDrip({ onBack, initialTab = "frequencias" }: BibliotecaDripProps) {
  const [activeTab, setActiveTab] = useState<"frequencias" | "ebooks">(initialTab)
  const [mounted, setMounted] = useState(false)
  
  // Player State
  const [playingFreq, setPlayingFreq] = useState<DripFrequency | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  
  // E-book Reader State
  const [openEbook, setOpenEbook] = useState<DripEbook | null>(null)
  
  // Journey day
  const journeyDay = mounted ? getJourneyDay() : 1
  
  // Conteúdo organizado
  const unlockedEbooks = useMemo(() => mounted ? getUnlockedEbooks(journeyDay) : [], [mounted, journeyDay])
  const unlockedFrequencies = useMemo(() => mounted ? getUnlockedFrequencies(journeyDay) : [], [mounted, journeyDay])
  const lockedEbooks = useMemo(() => DRIP_EBOOKS.filter(e => e.unlockDay > journeyDay), [journeyDay])
  const lockedFrequencies = useMemo(() => DRIP_FREQUENCIES.filter(f => f.unlockDay > journeyDay), [journeyDay])
  const nextEbook = useMemo(() => getNextEbookToUnlock(journeyDay), [journeyDay])
  const nextFrequency = useMemo(() => getNextFrequencyToUnlock(journeyDay), [journeyDay])
  const { hasNew, newEbooks, newFrequencies } = useMemo(() => hasNewContentToday(journeyDay), [journeyDay])
  
  useEffect(() => {
    setMounted(true)
  }, [])

  // Audio Player Logic
  const playFrequency = (freq: DripFrequency) => {
    if (!isFrequencyUnlocked(freq, journeyDay)) return
    
    // Se já está tocando essa, pausar
    if (playingFreq?.id === freq.id) {
      if (isPlaying) {
        audioRef.current?.pause()
        setIsPlaying(false)
      } else {
        audioRef.current?.play()
        setIsPlaying(true)
      }
      return
    }
    
    // Trocar frequência
    if (audioRef.current) {
      audioRef.current.pause()
    }
    
    const audioUrl = `https://ownfdojwikvjeyvoircn.supabase.co/storage/v1/object/public/${freq.bucket}/${freq.audioPath}`
    
    audioRef.current = new Audio(audioUrl)
    audioRef.current.loop = true
    audioRef.current.volume = isMuted ? 0 : 0.7
    
    audioRef.current.onended = () => setIsPlaying(false)
    audioRef.current.ontimeupdate = () => {
      if (audioRef.current) {
        const prog = (audioRef.current.currentTime / audioRef.current.duration) * 100
        setProgress(prog || 0)
      }
    }
    
    audioRef.current.play()
    setPlayingFreq(freq)
    setIsPlaying(true)
    playSound('unlock')
  }
  
  const closePlayer = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    setPlayingFreq(null)
    setIsPlaying(false)
    setProgress(0)
  }
  
  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0.7 : 0
    }
    setIsMuted(!isMuted)
  }
  
  // E-book Logic
  const openEbookReader = (ebook: DripEbook) => {
    if (!isEbookUnlocked(ebook, journeyDay)) return
    setOpenEbook(ebook)
    playSound('unlock')
  }
  
  const closeEbookReader = () => {
    if (openEbook) {
      markEbookAsRead(openEbook.id)
    }
    setOpenEbook(null)
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950/20 to-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-white/10">
        <div className="flex items-center gap-4 px-4 py-4">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              Biblioteca
            </h1>
            <p className="text-white/50 text-xs">Frequências e sabedoria para sua evolução</p>
          </div>
        </div>
        
        {/* Journey Day Badge */}
        <div className="px-4 pb-3">
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20">
            <span className="text-purple-300 text-sm">
              🌱 Dia {journeyDay} da Jornada
            </span>
            <span className="text-purple-400 text-sm font-medium">
              {unlockedEbooks.length + unlockedFrequencies.length} conteúdos liberados
            </span>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="px-4 pb-3">
          <div className="flex p-1 bg-white/5 rounded-xl">
            <button
              onClick={() => setActiveTab("frequencias")}
              className={cn(
                "flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2",
                activeTab === "frequencias"
                  ? "bg-purple-500 text-white"
                  : "text-white/60 hover:text-white"
              )}
            >
              <Headphones className="w-4 h-4" />
              Frequências
              {newFrequencies.length > 0 && (
                <span className="w-2 h-2 bg-amber-400 rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("ebooks")}
              className={cn(
                "flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2",
                activeTab === "ebooks"
                  ? "bg-purple-500 text-white"
                  : "text-white/60 hover:text-white"
              )}
            >
              <BookOpen className="w-4 h-4" />
              E-books
              {newEbooks.length > 0 && (
                <span className="w-2 h-2 bg-amber-400 rounded-full" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="px-4 pb-32 pt-4">
        
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* FREQUÊNCIAS */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === "frequencias" && (
          <div className="space-y-6">
            
            {/* Desbloqueadas */}
            {unlockedFrequencies.length > 0 && (
              <section>
                <h2 className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  Disponíveis
                </h2>
                <div className="space-y-3">
                  {unlockedFrequencies.map((freq) => {
                    const isNew = newFrequencies.some(f => f.id === freq.id)
                    const isCurrentlyPlaying = playingFreq?.id === freq.id
                    
                    return (
                      <button
                        key={freq.id}
                        onClick={() => playFrequency(freq)}
                        className={cn(
                          "w-full p-4 rounded-2xl border transition-all flex items-center gap-4",
                          isCurrentlyPlaying
                            ? "bg-purple-500/20 border-purple-500/50"
                            : "bg-white/5 border-white/10 hover:bg-white/10"
                        )}
                      >
                        {/* Play Button */}
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                          `bg-gradient-to-br ${freq.gradient}`
                        )}>
                          {isCurrentlyPlaying && isPlaying ? (
                            <Pause className="w-5 h-5 text-white" />
                          ) : (
                            <Play className="w-5 h-5 text-white ml-0.5" />
                          )}
                        </div>
                        
                        {/* Info */}
                        <div className="flex-1 text-left">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{freq.icon}</span>
                            <span className="text-white font-medium">{freq.title}</span>
                            {isNew && (
                              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs rounded-full">
                                Novo!
                              </span>
                            )}
                          </div>
                          <p className="text-white/50 text-sm line-clamp-1 mt-0.5">
                            {freq.description}
                          </p>
                          <div className="flex items-center gap-3 mt-1 text-xs text-white/40">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {freq.duration} min
                            </span>
                            <span>{freq.bestTime}</span>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>
            )}
            
            {/* Próxima a desbloquear */}
            {nextFrequency && (
              <section>
                <h2 className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
                  <Gift className="w-4 h-4 text-amber-400" />
                  Em breve
                </h2>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 opacity-60">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-white/40" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{nextFrequency.icon}</span>
                        <span className="text-white/70 font-medium">{nextFrequency.title}</span>
                      </div>
                      <p className="text-white/40 text-sm mt-0.5">
                        Desbloqueia no dia {nextFrequency.unlockDay}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full">
                      Dia {nextFrequency.unlockDay}
                    </span>
                  </div>
                </div>
              </section>
            )}
            
            {/* Bloqueadas (preview) */}
            {lockedFrequencies.length > 1 && (
              <section>
                <h2 className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-white/40" />
                  Bloqueadas ({lockedFrequencies.length})
                </h2>
                <div className="space-y-2">
                  {lockedFrequencies.slice(1, 4).map((freq) => (
                    <div
                      key={freq.id}
                      className="p-3 rounded-xl bg-white/5 border border-white/10 opacity-40 flex items-center gap-3"
                    >
                      <Lock className="w-4 h-4 text-white/30" />
                      <span className="text-white/50 text-sm">{freq.title}</span>
                      <span className="ml-auto text-white/30 text-xs">Dia {freq.unlockDay}</span>
                    </div>
                  ))}
                  {lockedFrequencies.length > 4 && (
                    <p className="text-center text-white/30 text-sm py-2">
                      + {lockedFrequencies.length - 4} frequências...
                    </p>
                  )}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* E-BOOKS */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === "ebooks" && (
          <div className="space-y-6">
            
            {/* Desbloqueados */}
            {unlockedEbooks.length > 0 && (
              <section>
                <h2 className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  Disponíveis ({unlockedEbooks.length})
                </h2>
                <div className="space-y-3">
                  {unlockedEbooks.map((ebook) => {
                    const isNew = newEbooks.some(e => e.id === ebook.id)
                    const wasRead = isEbookRead(ebook.id)
                    
                    return (
                      <button
                        key={ebook.id}
                        onClick={() => openEbookReader(ebook)}
                        className={cn(
                          "w-full p-4 rounded-2xl border transition-all flex items-center gap-4",
                          wasRead
                            ? "bg-emerald-500/10 border-emerald-500/20"
                            : "bg-white/5 border-white/10 hover:bg-white/10"
                        )}
                      >
                        {/* Cover */}
                        <div className={cn(
                          "w-14 h-14 rounded-xl flex items-center justify-center",
                          `bg-gradient-to-br ${ebook.coverGradient}`
                        )}>
                          <span className="text-2xl">{ebook.coverEmoji}</span>
                        </div>
                        
                        {/* Info */}
                        <div className="flex-1 text-left">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-medium">{ebook.title}</span>
                            {isNew && (
                              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs rounded-full">
                                Novo!
                              </span>
                            )}
                            {wasRead && (
                              <Check className="w-4 h-4 text-emerald-400" />
                            )}
                          </div>
                          <p className="text-white/50 text-sm">{ebook.subtitle}</p>
                          <div className="flex items-center gap-3 mt-1 text-xs text-white/40">
                            <span>{ebook.pages} páginas</span>
                            <span>•</span>
                            <span>{ebook.readingTime}</span>
                          </div>
                        </div>
                        
                        <ChevronRight className="w-5 h-5 text-white/30" />
                      </button>
                    )
                  })}
                </div>
              </section>
            )}
            
            {/* Próximo a desbloquear */}
            {nextEbook && (
              <section>
                <h2 className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
                  <Gift className="w-4 h-4 text-amber-400" />
                  Amanhã você recebe
                </h2>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-amber-500/20 flex items-center justify-center">
                      <Gift className="w-6 h-6 text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-amber-300 font-medium">{nextEbook.title}</p>
                      <p className="text-white/50 text-sm">{nextEbook.subtitle}</p>
                      <p className="text-amber-400/70 text-xs mt-1">
                        🔓 Desbloqueia no dia {nextEbook.unlockDay}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}
            
            {/* Bloqueados (preview) */}
            {lockedEbooks.length > 1 && (
              <section>
                <h2 className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-white/40" />
                  Em breve ({lockedEbooks.length})
                </h2>
                <div className="space-y-2">
                  {lockedEbooks.slice(1, 5).map((ebook) => (
                    <div
                      key={ebook.id}
                      className="p-3 rounded-xl bg-white/5 border border-white/10 opacity-50 flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                        <Lock className="w-4 h-4 text-white/30" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white/60 text-sm font-medium">{ebook.title}</p>
                        <p className="text-white/30 text-xs">{ebook.benefit}</p>
                      </div>
                      <span className="text-white/30 text-xs">Dia {ebook.unlockDay}</span>
                    </div>
                  ))}
                  {lockedEbooks.length > 5 && (
                    <p className="text-center text-white/30 text-sm py-2">
                      + {lockedEbooks.length - 5} e-books exclusivos...
                    </p>
                  )}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* PLAYER FLUTUANTE */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {playingFreq && (
        <div className="fixed bottom-20 left-4 right-4 z-50">
          <div className={cn(
            "rounded-2xl p-4 border backdrop-blur-xl",
            `bg-gradient-to-r ${playingFreq.gradient} bg-opacity-20 border-white/20`
          )}>
            <div className="flex items-center gap-4">
              {/* Play/Pause */}
              <button
                onClick={() => {
                  if (isPlaying) {
                    audioRef.current?.pause()
                    setIsPlaying(false)
                  } else {
                    audioRef.current?.play()
                    setIsPlaying(true)
                  }
                }}
                className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-white" />
                ) : (
                  <Play className="w-6 h-6 text-white ml-0.5" />
                )}
              </button>
              
              {/* Info */}
              <div className="flex-1">
                <p className="text-white font-medium">{playingFreq.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  {/* Progress Bar */}
                  <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white/80 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
              
              {/* Controls */}
              <button
                onClick={toggleMute}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 text-white/60" />
                ) : (
                  <Volume2 className="w-5 h-5 text-white" />
                )}
              </button>
              
              <button
                onClick={closePlayer}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5 text-white/60" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* E-BOOK READER */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {openEbook && (
        <ImageEbookReader
          ebookId={openEbook.id}
          title={openEbook.title}
          bucket={openEbook.bucket as "ebooks" | "premium-content"}
          folder={openEbook.folderPath}
          totalPages={openEbook.pages}
          onClose={closeEbookReader}
        />
      )}
    </div>
  )
}

export default BibliotecaDrip
