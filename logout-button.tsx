"use client"

import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { useState } from "react"

interface LogoutButtonProps {
  variant?: "default" | "outline" | "ghost"
  className?: string
}

export function LogoutButton({ variant = "outline", className = "" }: LogoutButtonProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleLogout = async () => {
    if (!confirm("Tem certeza que deseja sair?")) return

    setIsLoading(true)
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
      localStorage.clear()
      router.push("/login")
    } catch (error) {
      console.error("Erro ao fazer logout:", error)
      alert("Erro ao fazer logout. Tente novamente.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button variant={variant} onClick={handleLogout} disabled={isLoading} className={className}>
      <LogOut className="w-4 h-4 mr-2" />
      {isLoading ? "Saindo..." : "Sair"}
    </Button>
  )
}
