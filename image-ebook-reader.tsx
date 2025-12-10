"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 📖 IMAGE EBOOK READER
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Leitor de e-books baseado em imagens PNG do Supabase Storage
 * Design premium com glassmorphism e transições suaves
 */

import { useState, useEffect, useCallback, useRef } from "react"
import { 
  ArrowLeft, ChevronLeft, ChevronRight, X, 
  ZoomIn, ZoomOut, Maximize2, Minimize2,
  BookOpen, Sparkles
} from "lucide-react"
import { cn } from "@/lib/utils"
import { supabase } from "@/lib/supabaseClient"

interface ImageEbookReaderProps {
  ebookId: string
  title: string
  bucket: "ebooks" | "premium-content"
  folder: string
  totalPages: number
  onClose: () => void
  coverColor?: string
}

export function ImageEbookReader({ 
  ebookId, 
  title, 
  bucket, 
  folder, 
  totalPages, 
  onClose,
  coverColor = "from-purple-500 to-pink-500"
}: ImageEbookReaderProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [pages, setPages] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [imageLoading, setImageLoading] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  
  // Carregar URLs das páginas do Supabase
  useEffect(() => {
    async function loadPages() {
      try {
        const pageUrls: string[] = []
        
        for (let i = 1; i <= totalPages; i++) {
          const { data } = supabase.storage
            .from(bucket)
            .getPublicUrl(`${folder}/${i}.png`)
          
          if (data?.publicUrl) {
            pageUrls.push(data.publicUrl)
          }
        }
        
        setPages(pageUrls)
      } catch (error) {
        console.error("Erro ao carregar páginas:", error)
      } finally {
        setLoading(false)
      }
    }
    
    loadPages()
  }, [bucket, folder, totalPages])
  
  // Navegação por teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault()
        goToNextPage()
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        goToPrevPage()
      } else if (e.key === "Escape") {
        if (isFullscreen) {
          setIsFullscreen(false)
        } else {
          onClose()
        }
      }
    }
    
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentPage, totalPages, isFullscreen])
  
  // Touch gestures para mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX)
  }
  
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return
    
    const touchEnd = e.changedTouches[0].clientX
    const diff = touchStart - touchEnd
    
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goToNextPage()
      } else {
        goToPrevPage()
      }
    }
    
    setTouchStart(null)
  }
  
  const goToNextPage = useCallback(() => {
    if (currentPage < totalPages) {
      setImageLoading(true)
      setCurrentPage(prev => prev + 1)
    }
  }, [currentPage, totalPages])
  
  const goToPrevPage = useCallback(() => {
    if (currentPage > 1) {
      setImageLoading(true)
      setCurrentPage(prev => prev - 1)
    }
  }, [currentPage])
  
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }
  
  const progress = (currentPage / totalPages) * 100
  
  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 relative">
            <div className="absolute inset-0 rounded-full border-2 border-purple-500/30" />
            <div className="absolute inset-0 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
            <BookOpen className="absolute inset-0 m-auto w-6 h-6 text-purple-400" />
          </div>
          <p className="text-white/60 text-sm">Carregando e-book...</p>
          <p className="text-purple-400 text-xs mt-1">{title}</p>
        </div>
      </div>
    )
  }
  
  return (
    <div 
      ref={containerRef}
      className={cn(
        "fixed inset-0 z-50 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950",
        isFullscreen && "bg-black"
      )}
    >
      {/* Header */}
      <header className={cn(
        "sticky top-0 z-20 transition-all duration-300",
        isFullscreen ? "opacity-0 hover:opacity-100" : "opacity-100"
      )}>
        <div className="bg-slate-950/90 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
            {/* Left: Back & Title */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors shrink-0"
              >
                <ArrowLeft className="w-5 h-5 text-white/70" />
              </button>
              <div className="min-w-0">
                <h1 className="text-sm font-semibold text-white truncate">{title}</h1>
                <p className="text-xs text-white/50">Página {currentPage} de {totalPages}</p>
              </div>
            </div>
            
            {/* Right: Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoom(z => Math.max(0.5, z - 0.25))}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                disabled={zoom <= 0.5}
              >
                <ZoomOut className="w-4 h-4 text-white/70" />
              </button>
              <span className="text-xs text-white/50 w-12 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => setZoom(z => Math.min(2, z + 0.25))}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                disabled={zoom >= 2}
              >
                <ZoomIn className="w-4 h-4 text-white/70" />
              </button>
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors ml-2"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4 text-white/70" />
                ) : (
                  <Maximize2 className="w-4 h-4 text-white/70" />
                )}
              </button>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="h-0.5 bg-white/5">
            <div 
              className={cn("h-full transition-all duration-300 bg-gradient-to-r", coverColor)}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>
      
      {/* Main Reader Area */}
      <main 
        className="flex-1 overflow-auto flex items-center justify-center p-4"
        style={{ height: isFullscreen ? '100vh' : 'calc(100vh - 140px)' }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative max-w-3xl w-full">
          {/* Navigation Arrows - Desktop */}
          <button
            onClick={goToPrevPage}
            disabled={currentPage <= 1}
            className={cn(
              "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10",
              "w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm",
              "flex items-center justify-center transition-all",
              "hover:bg-white/20 hover:scale-110",
              "disabled:opacity-30 disabled:hover:scale-100",
              "hidden md:flex"
            )}
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          
          <button
            onClick={goToNextPage}
            disabled={currentPage >= totalPages}
            className={cn(
              "absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10",
              "w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm",
              "flex items-center justify-center transition-all",
              "hover:bg-white/20 hover:scale-110",
              "disabled:opacity-30 disabled:hover:scale-100",
              "hidden md:flex"
            )}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
          
          {/* Page Image */}
          <div 
            className="relative bg-white rounded-lg shadow-2xl overflow-hidden"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
          >
            {imageLoading && (
              <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center z-10">
                <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            
            {pages[currentPage - 1] && (
              <img
                src={pages[currentPage - 1]}
                alt={`Página ${currentPage}`}
                className="w-full h-auto"
                onLoad={() => setImageLoading(false)}
                draggable={false}
              />
            )}
            
            {/* Page Turn Effect */}
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/10 to-transparent pointer-events-none" />
          </div>
          
          {/* Mobile Navigation Hint */}
          <div className="md:hidden text-center mt-4">
            <p className="text-white/30 text-xs">
              ← Deslize para navegar →
            </p>
          </div>
        </div>
      </main>
      
      {/* Bottom Navigation - Mobile */}
      <footer className={cn(
        "fixed bottom-0 left-0 right-0 z-20 transition-all duration-300",
        isFullscreen ? "opacity-0 hover:opacity-100" : "opacity-100"
      )}>
        <div className="bg-slate-950/90 backdrop-blur-xl border-t border-white/10 px-4 py-3">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            {/* Page Selector */}
            <div className="flex items-center gap-2 flex-1">
              <input
                type="range"
                min={1}
                max={totalPages}
                value={currentPage}
                onChange={(e) => {
                  setImageLoading(true)
                  setCurrentPage(parseInt(e.target.value))
                }}
                className="flex-1 h-1 bg-white/10 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-500
                  [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-purple-500/50"
              />
            </div>
            
            {/* Mobile Nav Buttons */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={goToPrevPage}
                disabled={currentPage <= 1}
                className={cn(
                  "w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center",
                  "disabled:opacity-30"
                )}
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={goToNextPage}
                disabled={currentPage >= totalPages}
                className={cn(
                  "w-10 h-10 rounded-xl bg-gradient-to-r text-white flex items-center justify-center",
                  coverColor,
                  "disabled:opacity-30"
                )}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Completion Celebration */}
      {currentPage === totalPages && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30 animate-bounce">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 shadow-lg shadow-purple-500/30">
            <Sparkles className="w-4 h-4" />
            Você chegou ao fim! 🎉
          </div>
        </div>
      )}
    </div>
  )
}

export default ImageEbookReader
