"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Flame, Crown } from "lucide-react"
import { useUserStore } from "@/lib/store"
import Link from "next/link"

export interface Ebook {
  id: string
  title: string
  description: string
  file_url: string
  access_type: "free" | "premium" | "streak"
  streak_required?: number
  created_at: string
}

interface EbookListProps {
  ebooks: Ebook[]
  onShowPaywall: () => void
}

export function EbookList({ ebooks, onShowPaywall }: EbookListProps) {
  const { user, getMaxStreak } = useUserStore()
  const maxStreak = getMaxStreak()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isUnlocked = (ebook: Ebook) => {
    if (ebook.access_type === "free") return true
    if (user?.isPremium) return true
    if (ebook.access_type === "streak" && ebook.streak_required && maxStreak >= ebook.streak_required) return true
    return false
  }

  const getAccessBadge = (ebook: Ebook) => {
    if (ebook.access_type === "free") {
      return (
        <div className="inline-flex items-center gap-1 bg-emerald-100 dark:bg-emerald-900/50 px-3 py-1 rounded-full">
          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">Grátis</span>
        </div>
      )
    }

    if (isUnlocked(ebook)) {
      return (
        <div className="inline-flex items-center gap-1 bg-emerald-100 dark:bg-emerald-900/50 px-3 py-1 rounded-full">
          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">Desbloqueado</span>
        </div>
      )
    }

    if (ebook.access_type === "streak" && ebook.streak_required) {
      return (
        <div className="inline-flex items-center gap-1 bg-orange-100 dark:bg-orange-900/50 px-3 py-1 rounded-full">
          <Flame className="w-3 h-3 text-orange-500" />
          <span className="text-xs font-medium text-orange-700 dark:text-orange-300">
            +{Math.max(0, ebook.streak_required - maxStreak)}
          </span>
        </div>
      )
    }

    return (
      <div className="inline-flex items-center gap-1 bg-amber-100 dark:bg-amber-900/50 px-3 py-1 rounded-full">
        <Crown className="w-3 h-3 text-amber-600 dark:text-amber-400" />
        <span className="text-xs font-medium text-amber-700 dark:text-amber-300">Premium</span>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {ebooks.map((ebook, index) => {
        const unlocked = isUnlocked(ebook)

        return (
          <motion.div
            key={ebook.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`bg-white dark:bg-slate-800 rounded-xl p-6 border transition-all ${
              unlocked
                ? "border-amber-200 dark:border-amber-800 hover:shadow-lg"
                : "border-slate-200 dark:border-slate-700 opacity-75"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{ebook.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">{ebook.description}</p>

                <div className="flex items-center justify-between">
                  {getAccessBadge(ebook)}
                  {unlocked && (
                    <Link href={`/ebook/${ebook.id}`}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
                      >
                        Ler agora
                      </motion.button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
