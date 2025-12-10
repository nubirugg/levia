"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useUserStore } from "@/lib/store"
import { supabase } from "@/lib/supabaseClient"
import { BookOpen, Plus, Edit2, Trash2, Crown, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Ebook as EbookType } from "@/components/ebook-list"
import { EbookAdminForm } from "@/components/ebook-admin-form"
import { useUserRole } from "@/hooks/use-user-role"

export function EbookAdminPage() {
  const [ebooks, setEbooks] = useState<EbookType[]>([])
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const { user } = useUserStore()
  const { isAdmin, loading: roleLoading } = useUserRole()

  const reloadEbooks = async () => {
    try {
      const { data, error } = await supabase.from("ebooks").select("*").order("created_at", { ascending: false })

      if (error) throw error
      setEbooks(data || [])
    } catch (err) {
      console.error("Failed to load ebooks:", err)
    }
  }

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    reloadEbooks()
  }, [mounted])

  if (!mounted) return null

  if (roleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-600 dark:text-slate-400">Acesso restrito a administradores.</p>
      </div>
    )
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja deletar este e-book?")) return

    try {
      const { error } = await supabase.from("ebooks").delete().eq("id", id)

      if (error) throw error
      setEbooks(ebooks.filter((e) => e.id !== id))
    } catch (err) {
      console.error("Failed to delete ebook:", err)
      alert("Erro ao deletar e-book")
    }
  }

  const getAccessBadge = (ebook: EbookType) => {
    switch (ebook.access_type) {
      case "free":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50">
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">Grátis</span>
          </span>
        )
      case "premium":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-100 dark:bg-amber-900/50">
            <Crown className="w-3 h-3 text-amber-600 dark:text-amber-400" />
            <span className="text-xs font-medium text-amber-700 dark:text-amber-300">Premium</span>
          </span>
        )
      case "streak":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-orange-100 dark:bg-orange-900/50">
            <Flame className="w-3 h-3 text-orange-500" />
            <span className="text-xs font-medium text-orange-700 dark:text-orange-300">
              Streak {ebook.streak_required}
            </span>
          </span>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 pb-32">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-amber-100 to-rose-100 dark:from-amber-900/30 dark:to-rose-900/30 rounded-xl">
              <BookOpen className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Gerenciar E-books</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {ebooks.length} e-book{ebooks.length !== 1 ? "s" : ""} cadastrado{ebooks.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            Crie e gerencie e-books com diferentes níveis de acesso: grátis, premium ou desbloqueáveis por streak.
          </p>
        </motion.div>

        {/* Add Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <Button
            onClick={() => setShowForm(true)}
            className="w-full bg-gradient-to-r from-amber-500 to-rose-400 text-white hover:from-amber-600 hover:to-rose-500 py-3 h-auto"
          >
            <Plus className="w-5 h-5 mr-2" />
            Novo E-book
          </Button>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
        >
          {loading ? (
            <div className="p-8 flex justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full"
              />
            </div>
          ) : ebooks.length === 0 ? (
            <div className="p-8 text-center">
              <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <p className="text-slate-600 dark:text-slate-400">Nenhum e-book cadastrado ainda.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 dark:text-slate-300">
                      E-book
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Descrição
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Acesso
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {ebooks.map((ebook) => (
                    <tr key={ebook.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-medium text-slate-900 dark:text-white">{ebook.title}</span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                          {ebook.description || "-"}
                        </p>
                      </td>
                      <td className="px-6 py-4">{getAccessBadge(ebook)}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                            title="Editar"
                          >
                            <Edit2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          </button>
                          <button
                            onClick={() => handleDelete(ebook.id)}
                            className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                            title="Deletar"
                          >
                            <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Form Modal */}
        {showForm && (
          <EbookAdminForm
            onSuccess={() => {
              setShowForm(false)
              reloadEbooks()
            }}
            onClose={() => setShowForm(false)}
          />
        )}

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 grid grid-cols-3 gap-4"
        >
          {[
            {
              icon: <span className="w-2 h-2 bg-emerald-500 rounded-full" />,
              label: "Grátis",
              count: ebooks.filter((e) => e.access_type === "free").length,
            },
            {
              icon: <span className="w-2 h-2 bg-amber-500 rounded-full" />,
              label: "Premium",
              count: ebooks.filter((e) => e.access_type === "premium").length,
            },
            {
              icon: <span className="w-2 h-2 bg-orange-500 rounded-full" />,
              label: "Streak",
              count: ebooks.filter((e) => e.access_type === "streak").length,
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 text-center"
            >
              <div className={`text-2xl font-bold mb-1`}>{stat.count}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
