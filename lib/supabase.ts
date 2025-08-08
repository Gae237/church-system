import { createClient } from "@supabase/supabase-js"

// Check if Supabase is configured
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

let supabase: any = null

if (supabaseUrl && supabaseAnonKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey)
  } catch (error) {
    console.warn("Supabase configuration error:", error)
    supabase = null
  }
} else {
  console.warn("Supabase environment variables not configured")
}

export { supabase }

// Server-side client for API routes
export const createServerSupabaseClient = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key) {
    console.warn("Server Supabase configuration missing")
    return null
  }

  try {
    return createClient(url, key)
  } catch (error) {
    console.warn("Server Supabase client creation failed:", error)
    return null
  }
}

// Database types
export interface Profile {
  id: string
  email: string
  full_name: string
  phone?: string
  role: "admin" | "priest" | "parishioner"
  avatar_url?: string
  address?: string
  date_of_birth?: string
  gender?: "male" | "female"
  marital_status?: "single" | "married" | "widowed" | "divorced"
  occupation?: string
  emergency_contact?: string
  emergency_phone?: string
  membership_date?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Sacrament {
  id: string
  type: "baptism" | "confirmation" | "marriage" | "first_communion"
  parishioner_id: string
  spouse_id?: string
  officiant_id: string
  date_performed: string
  location: string
  certificate_url?: string
  notes?: string
  witnesses?: any[]
  payment_status: "pending" | "paid" | "waived"
  payment_amount?: number
  created_at: string
  updated_at: string
}

export interface Donation {
  id: string
  donor_id: string
  amount: number
  currency: string
  type: "tithe" | "offering" | "special" | "campaign"
  campaign_id?: string
  payment_method?: "cash" | "mtn_momo" | "orange_money" | "bank_transfer"
  transaction_id?: string
  status: "pending" | "completed" | "failed" | "refunded"
  receipt_url?: string
  notes?: string
  anonymous: boolean
  created_at: string
  updated_at: string
}

export interface Campaign {
  id: string
  title: string
  description?: string
  goal_amount: number
  current_amount: number
  start_date: string
  end_date?: string
  image_url?: string
  status: "active" | "completed" | "paused" | "cancelled"
  created_by: string
  created_at: string
  updated_at: string
}

export interface Event {
  id: string
  title: string
  description?: string
  event_type: "mass" | "confession" | "meeting" | "celebration" | "retreat" | "other"
  start_datetime: string
  end_datetime?: string
  location: string
  max_attendees?: number
  registration_fee: number
  requires_registration: boolean
  image_url?: string
  created_by: string
  status: "active" | "cancelled" | "completed"
  created_at: string
  updated_at: string
}
