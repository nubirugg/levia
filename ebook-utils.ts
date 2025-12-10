import { supabase } from "@/lib/supabaseClient"

export interface EbookData {
  id: string
  title: string
  description: string
  file_url: string
  access_type: "free" | "premium" | "streak"
  streak_required?: number
  created_at: string
}

export async function getEbooks() {
  const { data, error } = await supabase.from("ebooks").select("*").order("created_at", { ascending: false })

  if (error) throw error
  return data as EbookData[]
}

export async function getEbookById(id: string) {
  const { data, error } = await supabase.from("ebooks").select("*").eq("id", id).single()

  if (error) throw error
  return data as EbookData
}

export async function createEbook(ebook: Omit<EbookData, "id" | "created_at">) {
  const { data, error } = await supabase.from("ebooks").insert([ebook]).select().single()

  if (error) throw error
  return data as EbookData
}

export async function updateEbook(id: string, updates: Partial<EbookData>) {
  const { data, error } = await supabase.from("ebooks").update(updates).eq("id", id).select().single()

  if (error) throw error
  return data as EbookData
}

export async function deleteEbook(id: string) {
  const { error } = await supabase.from("ebooks").delete().eq("id", id)

  if (error) throw error
}

export async function checkEbookAccess(userId: string, ebookId: string) {
  const { data, error } = await supabase
    .from("user_ebook_access")
    .select("*")
    .eq("user_id", userId)
    .eq("ebook_id", ebookId)
    .single()

  if (error && error.code !== "PGRST116") throw error // 'PGRST116' means no rows found
  return !!data
}

export async function recordEbookAccess(userId: string, ebookId: string) {
  const { data, error } = await supabase
    .from("user_ebook_access")
    .insert([{ user_id: userId, ebook_id: ebookId }])
    .select()
    .single()

  if (error && error.code !== "23505") throw error // '23505' means duplicate
  return data
}
