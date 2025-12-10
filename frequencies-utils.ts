import { supabase } from "./supabaseClient"

export interface FrequencyData {
  id: string
  title: string
  hertz: number
  file_url: string
  is_premium: boolean
  created_at: string
  duration?: string // ex: "10min", "30min"
}

export async function getFrequencies(): Promise<FrequencyData[]> {
  const { data, error } = await supabase.from("frequencies").select("*").order("hertz", { ascending: true })

  if (error) {
    console.error("Error loading frequencies:", error)
    return []
  }

  return data || []
}

export async function createFrequency(frequencyData: Omit<FrequencyData, "id" | "created_at">) {
  const { data, error } = await supabase.from("frequencies").insert([frequencyData]).select()

  if (error) throw error
  return data
}

export async function deleteFrequency(id: string) {
  const { error } = await supabase.from("frequencies").delete().eq("id", id)

  if (error) throw error
}
