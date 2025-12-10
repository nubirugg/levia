"use client"

import Image from "next/image"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

interface LeviaLogoProps {
  size?: number
  className?: string
  variant?: "default" | "icon-only" | "with-text"
  showGlow?: boolean
}

export function LeviaLogo({ 
  size = 40, 
  className = "", 
  variant = "default",
  showGlow = false 
}: LeviaLogoProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Usar versões WebP otimizadas (128px, ~3KB vs 52KB original = 93% menor)
  const logoSrc = resolvedTheme === "dark" 
    ? "/levia-logo-dark-opt.webp"
    : "/levia-logo-light-opt.webp"

  if (!mounted) {
    return (
      <div 
        className={`rounded-full bg-gradient-to-br from-purple-400 via-rose-400 to-pink-500 ${className}`}
        style={{ width: size, height: size }}
        role="img"
        aria-label="Lévia Logo"
      />
    )
  }

  if (variant === "with-text") {
    return (
      <div className={`flex flex-col items-center gap-1 ${className}`}>
        <div className={`relative ${showGlow ? "drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]" : ""}`}>
          <Image
            src={logoSrc}
            alt="Lévia"
            width={size}
            height={size}
            className="object-contain"
            priority
            fetchPriority="high"
            sizes={`${size}px`}
          />
        </div>
        <span className="text-xs font-medium text-foreground">Lev.IA</span>
      </div>
    )
  }

  return (
    <div 
      className={`relative flex items-center justify-center ${showGlow ? "drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]" : ""} ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={logoSrc}
        alt="Lévia"
        width={size}
        height={size}
        className="object-contain"
        priority
        fetchPriority="high"
        sizes={`${size}px`}
      />
    </div>
  )
}

// Versão menor para uso em botões de navegação
export function LeviaLogoButton({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`relative ${className}`} role="img" aria-label="Lévia">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-rose-500/20 to-pink-500/20 rounded-full blur-md" />
      <LeviaLogo size={size} />
    </div>
  )
}

// Watermark sutil para headers
export function LeviaWatermark({ className = "" }: { className?: string }) {
  return (
    <div className={`opacity-80 ${className}`} role="img" aria-label="Lévia">
      <LeviaLogo size={28} />
    </div>
  )
}
