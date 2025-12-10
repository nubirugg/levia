"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Camera, User, X, Check, Loader2 } from "lucide-react"
import Image from "next/image"
import { supabase } from "@/lib/supabaseClient"

interface ProfilePhotoProps {
  currentPhotoUrl?: string | null
  userName?: string
  size?: "sm" | "md" | "lg"
  editable?: boolean
  onPhotoChange?: (url: string) => void
}

const sizeClasses = {
  sm: "w-10 h-10",
  md: "w-14 h-14",
  lg: "w-24 h-24",
}

const iconSizes = {
  sm: "w-5 h-5",
  md: "w-7 h-7",
  lg: "w-12 h-12",
}

export function ProfilePhoto({ 
  currentPhotoUrl, 
  userName = "Amiga",
  size = "md",
  editable = true,
  onPhotoChange 
}: ProfilePhotoProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [photoUrl, setPhotoUrl] = useState(currentPhotoUrl)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validar tipo de arquivo
      if (!file.type.startsWith("image/")) {
        alert("Por favor, selecione uma imagem")
        return
      }

      // Validar tamanho (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("A imagem deve ter no máximo 5MB")
        return
      }

      // Criar preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUpload = async () => {
    if (!previewUrl) return

    setIsUploading(true)

    try {
      // Converter base64 para arquivo
      const response = await fetch(previewUrl)
      const blob = await response.blob()
      const file = new File([blob], "profile-photo.jpg", { type: "image/jpeg" })

      // Upload para Supabase Storage (se configurado)
      // Por enquanto, salvar localmente
      localStorage.setItem("levia_profile_photo", previewUrl)
      
      setPhotoUrl(previewUrl)
      onPhotoChange?.(previewUrl)
      
      setIsModalOpen(false)
      setPreviewUrl(null)
    } catch (error) {
      console.error("Erro ao fazer upload:", error)
      alert("Erro ao salvar foto. Tente novamente.")
    } finally {
      setIsUploading(false)
    }
  }

  const handleRemovePhoto = () => {
    localStorage.removeItem("levia_profile_photo")
    setPhotoUrl(null)
    onPhotoChange?.("")
    setIsModalOpen(false)
  }

  // Carregar foto do localStorage na inicialização
  useEffect(() => {
    const savedPhoto = localStorage.getItem("levia_profile_photo")
    if (savedPhoto && !photoUrl) {
      setPhotoUrl(savedPhoto)
    }
  }, [])

  return (
    <>
      {/* Profile Photo Button */}
      <motion.button
        whileHover={editable ? { scale: 1.05 } : {}}
        whileTap={editable ? { scale: 0.95 } : {}}
        onClick={() => editable && setIsModalOpen(true)}
        className={`relative ${sizeClasses[size]} rounded-full overflow-hidden group`}
      >
        {photoUrl ? (
          <Image
            src={photoUrl}
            alt={userName}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center">
            <User className={`${iconSizes[size]} text-white`} />
          </div>
        )}
        
        {/* Camera overlay on hover */}
        {editable && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Camera className="w-5 h-5 text-white" />
          </div>
        )}
      </motion.button>

      {/* Upload Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-sm bg-card rounded-3xl p-6 shadow-2xl border border-border"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-foreground">Foto de Perfil</h2>
                <button
                  onClick={() => {
                    setIsModalOpen(false)
                    setPreviewUrl(null)
                  }}
                  className="p-2 rounded-full hover:bg-muted transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              {/* Preview area */}
              <div className="flex justify-center mb-6">
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-amber-400/30">
                  {previewUrl ? (
                    <Image
                      src={previewUrl}
                      alt="Preview"
                      fill
                      className="object-cover"
                    />
                  ) : photoUrl ? (
                    <Image
                      src={photoUrl}
                      alt={userName}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center">
                      <User className="w-16 h-16 text-white" />
                    </div>
                  )}
                </div>
              </div>

              {/* Action buttons */}
              <div className="space-y-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                
                {previewUrl ? (
                  <>
                    <button
                      onClick={handleUpload}
                      disabled={isUploading}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-medium flex items-center justify-center gap-2"
                    >
                      {isUploading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Salvando...
                        </>
                      ) : (
                        <>
                          <Check className="w-4 h-4" />
                          Salvar Foto
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setPreviewUrl(null)}
                      className="w-full py-3 rounded-xl bg-muted text-muted-foreground font-medium"
                    >
                      Escolher outra
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-medium flex items-center justify-center gap-2"
                    >
                      <Camera className="w-4 h-4" />
                      Escolher Foto
                    </button>
                    
                    {photoUrl && (
                      <button
                        onClick={handleRemovePhoto}
                        className="w-full py-3 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-medium"
                      >
                        Remover Foto
                      </button>
                    )}
                  </>
                )}
              </div>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Formatos aceitos: JPG, PNG, GIF (máx. 5MB)
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
