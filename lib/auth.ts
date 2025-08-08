import { supabase } from "./supabase"
import type { Profile } from "./supabase"

export interface AuthUser {
  id: string
  email: string
  profile?: Profile
}

// Mock user data for development
const mockUsers = [
  {
    id: "mock-admin-id",
    email: "admin@stmary.cm",
    password: "admin123",
    profile: {
      id: "mock-admin-id",
      email: "admin@stmary.cm",
      full_name: "Father Administrator",
      role: "admin" as const,
      phone: "+237 6XX XXX XXX",
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
  {
    id: "mock-priest-id",
    email: "priest@stmary.cm",
    password: "priest123",
    profile: {
      id: "mock-priest-id",
      email: "priest@stmary.cm",
      full_name: "Father Peter",
      role: "priest" as const,
      phone: "+237 6XX XXX XXX",
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
  {
    id: "mock-user-id",
    email: "member@stmary.cm",
    password: "member123",
    profile: {
      id: "mock-user-id",
      email: "member@stmary.cm",
      full_name: "John Parishioner",
      role: "parishioner" as const,
      phone: "+237 6XX XXX XXX",
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
]

// Store current user in localStorage for mock auth
const MOCK_USER_KEY = "mock_current_user"

export const signUp = async (email: string, password: string, fullName: string, phone?: string) => {
  if (!supabase) {
    // Mock signup for development
    const newUser = {
      id: `mock-${Date.now()}`,
      email,
      password,
      profile: {
        id: `mock-${Date.now()}`,
        email,
        full_name: fullName,
        role: "parishioner" as const,
        phone: phone,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    }

    mockUsers.push(newUser)

    return {
      user: { id: newUser.id, email: newUser.email },
      session: null,
    }
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone: phone,
      },
    },
  })

  if (error) throw error

  // Create profile
  if (data.user) {
    const { error: profileError } = await supabase.from("profiles").insert({
      id: data.user.id,
      email: data.user.email!,
      full_name: fullName,
      phone: phone,
      role: "parishioner",
    })

    if (profileError) throw profileError
  }

  return data
}

export const signIn = async (email: string, password: string) => {
  if (!supabase) {
    // Mock signin for development
    const user = mockUsers.find((u) => u.email === email && u.password === password)
    if (!user) {
      throw new Error("Invalid email or password")
    }

    // Store in localStorage
    localStorage.setItem(MOCK_USER_KEY, JSON.stringify(user))

    return {
      user: { id: user.id, email: user.email },
      session: { access_token: "mock-token" },
    }
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw error
  return data
}

export const signOut = async () => {
  if (!supabase) {
    // Mock signout for development
    localStorage.removeItem(MOCK_USER_KEY)
    return
  }

  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export const getCurrentUser = async (): Promise<AuthUser | null> => {
  if (!supabase) {
    // Mock getCurrentUser for development
    const mockUserData = localStorage.getItem(MOCK_USER_KEY)
    if (!mockUserData) return null

    const user = JSON.parse(mockUserData)
    return {
      id: user.id,
      email: user.email,
      profile: user.profile,
    }
  }

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  return {
    id: user.id,
    email: user.email!,
    profile: profile || undefined,
  }
}

export const resetPassword = async (email: string) => {
  if (!supabase) {
    // Mock password reset for development
    console.log("Mock password reset for:", email)
    return
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })

  if (error) throw error
}

export const updatePassword = async (password: string) => {
  if (!supabase) {
    // Mock password update for development
    console.log("Mock password update")
    return
  }

  const { error } = await supabase.auth.updateUser({
    password,
  })

  if (error) throw error
}
