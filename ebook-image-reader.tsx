"use client"

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * 📖 E-BOOK IMAGE READER
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Leitor de e-books baseado em imagens PNG do Supabase
 * Com transições suaves, zoom e navegação intuitiva
 */

import { useState, useEffect, useRef, useCallback } from "react"
import { 
  ArrowLeft, ArrowRight, ZoomIn, ZoomOut, 
  Maximize2, Minimize2, X, ChevronLeft, ChevronRight,
  BookOpen, Download
} from "lucide-react"
import { cn } from "@/lib/utils"

interface EbookImageReaderProps {
  title: string
  pages: string[] // Array de URLs das imagens
  downloadUrl?: string // URL do PDF para download
  onClose?: () => void
}

export function EbookImageReader({ title, pages, downloadUrl, onClose }: EbookImageReaderProps) {
  const [currentPage, setCurrentPage] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())
  const [showControls, setShowControls] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Pré-carregar imagens adjacentes
  useEffect(() => {
    const preloadImages = [currentPage - 1, currentPage, currentPage + 1]
      .filter(i => i >= 0 && i < pages.length)
    
    preloadImages.forEach(index => {
      if (!loadedImages.has(index)) {
        const img = new Image()
        img.onload = () => {
          setLoadedImages(prev => new Set([...prev, index]))
          if (index === currentPage) setIsLoading(false)
        }
        img.src = pages[index]
      }
    })
  }, [currentPage, pages, loadedImages])

  // Navegação por teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowLeft":
          goToPrevPage()
          break
        case "ArrowRight":
          goToNextPage()
          break
        case "Escape":
          if (isFullscreen) toggleFullscreen()
          break
        case "+":
        case "=":
          handleZoomIn()
          break
        case "-":
          handleZoomOut()
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentPage, isFullscreen])

  // Auto-hide controls
  const resetControlsTimeout = useCallback(() => {
    setShowControls(true)
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current)
    }
    controlsTimeoutRef.current = setTimeout(() => {
      setShowControls(false)
    }, 3000)
  }, [])

  useEffect(() => {
    resetControlsTimeout()
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current)
      }
    }
  }, [currentPage])

  const goToNextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(prev => prev + 1)
      setIsLoading(!loadedImages.has(currentPage + 1))
      setZoom(1)
    }
  }

  const goToPrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1)
      setIsLoading(!loadedImages.has(currentPage - 1))
      setZoom(1)
    }
  }

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.25, 3))
  }

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.25, 0.5))
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  // Swipe para mobile
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isSwipe = Math.abs(distance) > 50

    if (isSwipe) {
      if (distance > 0) {
        goToNextPage()
      } else {
        goToPrevPage()
      }
    }
  }

  return (
    <div 
      ref={containerRef}
      className="relative w-full bg-gradient-to-b from-slate-950 via-[#0a0a12] to-slate-950 min-h-screen"
      onMouseMove={resetControlsTimeout}
      onClick={resetControlsTimeout}
    >
      {/* Header */}
      <div className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        showControls ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
      )}>
        <div className="bg-gradient-to-b from-slate-950/95 via-slate-950/80 to-transparent backdrop-blur-xl">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {onClose && (
                  <button
                    onClick={onClose}
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                  >
                    <ArrowLeft className="w-5 h-5 text-white/70" />
                  </button>
                )}
                <div>
                  <h1 className="text-lg font-semibold text-white truncate max-w-[200px] sm:max-w-none">
                    {title}
                  </h1>
                  <p className="text-xs text-purple-300/60 flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    Página {currentPage + 1} de {pages.length}
                  </p>
                </div>
              </div>
              
              {/* Controles desktop */}
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={handleZoomOut}
                  disabled={zoom <= 0.5}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-30 transition-all"
                >
                  <ZoomOut className="w-4 h-4 text-white/70" />
                </button>
                <span className="text-white/50 text-sm min-w-[50px] text-center">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={handleZoomIn}
                  disabled={zoom >= 3}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-30 transition-all"
                >
                  <ZoomIn className="w-4 h-4 text-white/70" />
                </button>
                <button
                  onClick={toggleFullscreen}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all ml-2"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4 text-white/70" />
                  ) : (
                    <Maximize2 className="w-4 h-4 text-white/70" />
                  )}
                </button>
                {downloadUrl && (
                  <a
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 transition-all ml-2"
                  >
                    <Download className="w-4 h-4 text-purple-300" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Área da imagem com touch support */}
      <div 
        className="relative flex items-center justify-center pt-20 pb-32 px-4 min-h-screen"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Botão anterior (desktop) */}
        <button
          onClick={goToPrevPage}
          disabled={currentPage === 0}
          className={cn(
            "hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-30",
            "w-12 h-12 items-center justify-center rounded-full",
            "bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xl",
            "disabled:opacity-20 disabled:cursor-not-allowed transition-all",
            showControls ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
          <ChevronLeft className="w-6 h-6 text-white/70" />
        </button>

        {/* Container da imagem */}
        <div className="relative max-w-3xl w-full flex items-center justify-center">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-2 border-purple-500/50 border-t-purple-500 rounded-full animate-spin" />
                <p className="text-white/40 text-sm">Carregando página...</p>
              </div>
            </div>
          )}
          
          {/* Imagem com efeitos */}
          <div className={cn(
            "relative transition-all duration-300 ease-out",
            isLoading ? "opacity-0 scale-95" : "opacity-100 scale-100"
          )}>
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 rounded-3xl blur-2xl" />
            
            {/* Imagem principal */}
            <img
              src={pages[currentPage]}
              alt={`Página ${currentPage + 1}`}
              className={cn(
                "relative max-h-[75vh] w-auto rounded-xl shadow-2xl",
                "border border-white/10 transition-transform duration-200"
              )}
              style={{ transform: `scale(${zoom})` }}
              onLoad={() => {
                setLoadedImages(prev => new Set([...prev, currentPage]))
                setIsLoading(false)
              }}
              draggable={false}
            />
            
            {/* Glass frame effect */}
            <div className="absolute inset-0 rounded-xl border border-white/5 pointer-events-none" />
          </div>
        </div>

        {/* Botão próximo (desktop) */}
        <button
          onClick={goToNextPage}
          disabled={currentPage === pages.length - 1}
          className={cn(
            "hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30",
            "w-12 h-12 items-center justify-center rounded-full",
            "bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xl",
            "disabled:opacity-20 disabled:cursor-not-allowed transition-all",
            showControls ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
          <ChevronRight className="w-6 h-6 text-white/70" />
        </button>
      </div>

      {/* Footer com navegação */}
      <div className={cn(
        "fixed bottom-0 left-0 right-0 z-50 transition-all duration-300",
        showControls ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full pointer-events-none"
      )}>
        <div className="bg-gradient-to-t from-slate-950/95 via-slate-950/80 to-transparent backdrop-blur-xl">
          <div className="max-w-4xl mx-auto px-4 py-4">
            {/* Progress bar */}
            <div className="mb-4">
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                  style={{ width: `${((currentPage + 1) / pages.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Navegação mobile */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 0}
                className={cn(
                  "flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2",
                  "bg-white/5 border border-white/10 transition-all",
                  currentPage === 0 ? "opacity-30" : "hover:bg-white/10 active:scale-95"
                )}
              >
                <ArrowLeft className="w-5 h-5 text-white/70" />
                <span className="text-white/70 text-sm font-medium">Anterior</span>
              </button>

              {/* Page selector */}
              <div className="flex items-center gap-1">
                {pages.length <= 10 ? (
                  pages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentPage(index)
                        setIsLoading(!loadedImages.has(index))
                      }}
                      className={cn(
                        "w-2 h-2 rounded-full transition-all",
                        index === currentPage 
                          ? "w-6 bg-gradient-to-r from-purple-500 to-pink-500" 
                          : "bg-white/20 hover:bg-white/40"
                      )}
                    />
                  ))
                ) : (
                  <span className="text-white/50 text-sm px-3">
                    {currentPage + 1} / {pages.length}
                  </span>
                )}
              </div>

              <button
                onClick={goToNextPage}
                disabled={currentPage === pages.length - 1}
                className={cn(
                  "flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2",
                  "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 transition-all",
                  currentPage === pages.length - 1 ? "opacity-30" : "hover:from-purple-500/30 hover:to-pink-500/30 active:scale-95"
                )}
              >
                <span className="text-white/90 text-sm font-medium">Próxima</span>
                <ArrowRight className="w-5 h-5 text-white/90" />
              </button>
            </div>

            {/* Dica mobile */}
            <p className="text-center text-white/30 text-xs mt-3 md:hidden">
              👆 Deslize para navegar entre páginas
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EbookImageReader
