import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  async function signUp(email, password) {
    const { data, error } = await supabase.auth.signUp({ email, password })
    return { data, error }
  }

  async function signUpWithVerification(email, password) {
    const sixDigitCode = Math.floor(100000 + Math.random() * 900000).toString().slice(1, 7)
    
    // Store verification code in database
    const { error: insertError } = await supabase
      .from('verification_codes')
      .insert({
        email,
        code: sixDigitCode,
        created_at: new Date().toISOString(),
        expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString() // 10 minutes expiry
      })
    
    if (insertError) {
      console.error('Error storing verification code:', insertError)
      return { error: insertError }
    }
    
    // Create user account but don't sign them in
    const { data, error: signUpError } = await supabase.auth.signUp({ email, password })
    
    if (signUpError) {
      return { error: signUpError }
    }
    
    return { data, error: null }
  }

  async function verifyEmail(email, code) {
    const { data, error } = await supabase
      .from('verification_codes')
      .select('*')
      .eq('email', email)
      .eq('code', code)
      .gt('created_at', new Date(Date.now() - 10 * 60 * 1000).toISOString()) // Not expired
      .single()
    
    if (error) {
      console.error('Error verifying code:', error)
      return { error }
    }
    
    if (!data) {
      return { error: { message: 'Invalid or expired verification code' } }
    }
    
    // Delete the used verification code
    await supabase
      .from('verification_codes')
      .delete()
      .eq('email', email)
      .eq('code', code)
    
    // Sign in the user
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({ email, password })
    
    if (signInError) {
      return { error: signInError }
    }
    
    return { data: signInData, error: null }
  }

  async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut, signUpWithVerification, verifyEmail }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}