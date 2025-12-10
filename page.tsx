"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 📖 E-BOOK VIEWER PAGE
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Carrega e exibe e-books usando:
 * - Imagens PNG do Supabase Storage
 * - EbookImageReader para navegação
 */

import { useState, useEffect } from "react"
import { ArrowLeft, Lock, Crown, Flame } from "lucide-react"
import Link from "next/link"
import { use } from "react"
import { useUserStore } from "@/lib/store"
import { EbookImageReader } from "@/components/ebook-image-reader"
import { getEbookById, hasAccessToContent, EBOOKS } from "@/lib/content-config"

interface EbookViewerPageProps {
  params: Promise<{
    id: string
  }>
}

export default function EbookViewerPage({ params }: EbookViewerPageProps) {
  const resolvedParams = use(params)
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const { user, getMaxStreak } = useUserStore()
  
  useEffect(() => {
    setMounted(true)
    // Pequeno delay para garantir que tudo carregou
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const maxStreak = mounted ? getMaxStreak() : 0
  const isPremium = user?.isPremium || false

  // Buscar o e-book pelo ID
  const ebook = resolvedParams?.id ? getEbookById(resolvedParams.id) : null

  // Verificar acesso
  const hasAccess = ebook ? hasAccessToContent(ebook, isPremium, maxStreak) : false

  // Loading state
  if (!mounted || loading) {
    return (
      <div data-levia-ready="true" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-950 via-[#0a0a12] to-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-purple-500/50 border-t-purple-500 rounded-full animate-spin" />
          <p className="text-white/40 text-sm">Carregando e-book...</p>
        </div>
      </div>
    )
  }

  // E-book não encontrado
  if (!ebook) {
    return (
      <div data-levia-ready="true" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-950 via-[#0a0a12] to-slate-950 p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">📚</div>
          <h1 className="text-2xl font-bold text-white mb-2">E-book não encontrado</h1>
          <p className="text-white/50 mb-6">
            O e-book que você procura não existe ou foi removido.
          </p>
          <Link href="/">
            <button className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-purple-500/25">
              <ArrowLeft className="w-4 h-4" />
              Voltar para o início
            </button>
          </Link>
        </div>
      </div>
    )
  }

  // Acesso bloqueado
  if (!hasAccess) {
    return (
      <div data-levia-ready="true" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-950 via-[#0a0a12] to-slate-950 p-4">
        {/* Background effects */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px]" />
        </div>
        
        <div className="relative text-center max-w-md">
          {/* Cover preview with blur */}
          <div className="relative w-48 h-64 mx-auto mb-6 rounded-2xl overflow-hidden">
            {ebook.coverUrl && (
              <img 
                src={ebook.coverUrl}
                alt={ebook.title}
                className="w-full h-full object-cover blur-md grayscale-[30%]"
              />
            )}
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center">
              {/* Crystal lock */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/50 to-pink-400/50 rounded-full blur-xl" />
                <div className="relative w-16 h-16 bg-gradient-to-br from-white/30 via-purple-300/20 to-pink-300/20 backdrop-blur-sm border border-white/40 rounded-2xl flex items-center justify-center">
                  <Lock className="w-8 h-8 text-white/90" />
                </div>
                <div className="absolute -top-2 -right-2 w-3 h-3 bg-white rounded-full animate-pulse" />
                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-300 rounded-full animate-pulse delay-300" />
              </div>
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-white mb-2">{ebook.title}</h1>
          <p className="text-white/50 mb-6">{ebook.description}</p>
          
          {/* Access requirement */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 mb-6">
            {ebook.accessType === "premium" ? (
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                  <Crown className="w-6 h-6 text-purple-400" />
                </div>
                <p className="text-white font-medium">Conteúdo Premium</p>
                <p className="text-white/50 text-sm">
                  Este e-book é exclusivo para assinantes Premium.
                </p>
                <Link href="/paywall">
                  <button className="mt-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-purple-500/25">
                    Seja Premium ✨
                  </button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                  <Flame className="w-6 h-6 text-amber-400" />
                </div>
                <p className="text-white font-medium">Desbloqueie com Streak</p>
                <p className="text-white/50 text-sm">
                  Mantenha sua chama acesa por <span className="text-amber-400 font-medium">{ebook.streakRequired} dias</span> para desbloquear.
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="h-2 flex-1 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all"
                      style={{ width: `${Math.min((maxStreak / (ebook.streakRequired || 1)) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-amber-400 text-sm font-medium">
                    {maxStreak}/{ebook.streakRequired}
                  </span>
                </div>
              </div>
            )}
          </div>
          
          <Link href="/">
            <button className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-6 py-3 rounded-xl font-medium transition-all">
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </button>
          </Link>
        </div>
      </div>
    )
  }

  // Renderizar o e-reader com as páginas do e-book
  return (
    <EbookImageReader
      title={ebook.title}
      pages={ebook.pages}
      downloadUrl={ebook.downloadUrl}
      onClose={() => window.history.back()}
    />
  )
}
