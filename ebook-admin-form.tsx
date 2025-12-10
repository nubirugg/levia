"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X } from "lucide-react"
import { supabase } from "@/lib/supabaseClient"

interface EbookAdminFormProps {
  ebook?: any
  onClose: () => void
  onSuccess: () => void
}

export function EbookAdminForm({ ebook, onClose, onSuccess }: EbookAdminFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: ebook?.title || "",
    description: ebook?.description || "",
    access_type: (ebook?.access_type || "free") as "free" | "premium" | "streak",
    streak_required: ebook?.streak_required?.toString() || "7",
    file: null as File | null,
  })

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFormData({ ...formData, file: e.target.files[0] })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (!formData.title.trim()) {
        throw new Error("Por favor, preencha o título do e-book")
      }

      let file_url = ebook?.file_url || ""

      // Upload file if provided
      if (formData.file) {
        const filePath = `ebooks/${Date.now()}-${formData.file.name}`

        const { error: uploadError } = await supabase.storage.from("ebooks").upload(filePath, formData.file)

        if (uploadError) throw uploadError

        const { data } = supabase.storage.from("ebooks").getPublicUrl(filePath)
        file_url = data.publicUrl
      }

      const ebookData = {
        title: formData.title,
        description: formData.description,
        access_type: formData.access_type,
        streak_required: formData.access_type === "streak" ? Number.parseInt(formData.streak_required) : null,
        file_url,
      }

      if (ebook?.id) {
        // Update existing ebook
        const { error: updateError } = await supabase.from("ebooks").update(ebookData).eq("id", ebook.id)

        if (updateError) throw updateError
      } else {
        // Create new ebook
        const { error: insertError } = await supabase.from("ebooks").insert([ebookData])

        if (insertError) throw insertError
      }

      setFormData({ title: "", description: "", access_type: "free", streak_required: "7", file: null })
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao salvar e-book")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            {ebook ? "Editar E-book" : "Novo E-book"}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Título
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ex: Guia de Autocuidado"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="description" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Descrição
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descreva o conteúdo do e-book..."
              className="mt-1 min-h-24"
            />
          </div>

          <div>
            <Label htmlFor="accessType" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Tipo de Acesso
            </Label>
            <Select
              value={formData.access_type}
              onValueChange={(value) =>
                setFormData({ ...formData, access_type: value as "free" | "premium" | "streak" })
              }
            >
              <SelectTrigger id="accessType" className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="free">
                  <span>Grátis para todos</span>
                </SelectItem>
                <SelectItem value="premium">
                  <span>Premium apenas</span>
                </SelectItem>
                <SelectItem value="streak">
                  <span>Desbloqueável por streak</span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {formData.access_type === "streak" && (
            <div>
              <Label htmlFor="streakRequired" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Streak necessário
              </Label>
              <Input
                id="streakRequired"
                type="number"
                value={formData.streak_required}
                onChange={(e) => setFormData({ ...formData, streak_required: e.target.value })}
                min="1"
                max="365"
                className="mt-1"
              />
            </div>
          )}

          <div>
            <Label htmlFor="file" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Arquivo PDF (opcional)
            </Label>
            <Input id="file" type="file" accept=".pdf" onChange={handleFileChange} className="mt-1" />
            {formData.file && <p className="text-xs text-slate-500 mt-1">{formData.file.name}</p>}
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-amber-500 to-rose-400 text-white hover:from-amber-600 hover:to-rose-500"
            >
              {loading ? "Salvando..." : ebook ? "Atualizar" : "Criar"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
