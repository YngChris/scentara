import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'

function SignUp() {
  const navigate = useNavigate()
  const { signUp } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [focusedField, setFocusedField] = useState(null)
  const [verificationCode, setVerificationCode] = useState('')
  const [enteredCode, setEnteredCode] = useState('')
  const [showVerification, setShowVerification] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  function generateCode() {
    return Math.floor(100000 + Math.random() * 900000).toString()
  }

  async function handleSubmit() {
    if (!email || !password) return
    setError('')
    setLoading(true)

    try {
      const generatedCode = generateCode()
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString()

      await supabase.from('verification_codes').delete().eq('email', email)

      const { error: dbError } = await supabase
        .from('verification_codes')
        .insert({ email, code: generatedCode, expires_at: expiresAt })

      if (dbError) throw dbError

      setVerificationCode(generatedCode)
      setShowVerification(true)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleVerifyCode() {
    if (!enteredCode) {
      setError('Please enter the verification code')
      return
    }

    if (enteredCode.length !== 6) {
      setError('Please enter a 6-digit code')
      return
    }

    setError('')
    setLoading(true)

    try {
      const { data, error: fetchError } = await supabase
        .from('verification_codes')
        .select('*')
        .eq('email', email)
        .eq('code', enteredCode)
        .single()

      if (fetchError || !data) {
        setError('Invalid verification code. Please check and try again.')
        setLoading(false)
        return
      }

      if (new Date(data.expires_at) < new Date()) {
        setError('Verification code has expired. Please sign up again.')
        setLoading(false)
        return
      }

      const { error: signUpError } = await signUp(email, password)
      if (signUpError) throw signUpError

      await supabase
        .from('verification_codes')
        .delete()
        .eq('email', email)

      setSuccess(true)
      setShowVerification(false)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleResend() {
    setError('')
    setLoading(true)

    try {
      const generatedCode = generateCode()
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString()

      await supabase.from('verification_codes').delete().eq('email', email)

      await supabase
        .from('verification_codes')
        .insert({ email, code: generatedCode, expires_at: expiresAt })

      setVerificationCode(generatedCode)
      setEnteredCode('')
      setError('')
    } catch {
      setError('Could not resend code. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (showVerification) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
        <p className={`text-xs tracking-[4px] uppercase text-gray-500 mb-4 transition-all duration-1000 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4'
        }`}>
          Verify Your Email
        </p>
        <h1 className={`text-3xl font-light tracking-widest uppercase mb-4 transition-all duration-1000 delay-300 ${
          isLoaded ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-95'
        }`}>
          Enter Code
        </h1>
        <div className={`w-12 h-px bg-gray-700 mb-6 transition-all duration-1000 delay-500 ${
          isLoaded ? 'opacity-100 transform scaleX-100' : 'opacity-0 transform scaleX-0'
        }`} />

        <div className={`text-center mb-8 transition-all duration-1000 delay-700 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}>
          <p className="text-sm text-gray-400 leading-relaxed mb-2">
            A 6-digit verification code has been generated for:
          </p>
          <p className="text-sm text-white mb-6">{email}</p>

          {/* Demo code display */}
          <div className="border border-gray-800 px-6 py-4 mb-4 text-center">
            <p className="text-xs tracking-[3px] uppercase text-gray-600 mb-2">
              Your Verification Code
            </p>
            <p className="text-3xl font-light tracking-[8px] text-amber-400 font-mono">
              {verificationCode}
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Expires in 10 minutes
            </p>
          </div>
          <p className="text-xs text-gray-600">
            (In production this will be sent to your email)
          </p>

          <div className="border border-gray-800 px-6 py-4 mt-4">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 border-2 border-gray-600 rounded-full flex items-center justify-center mr-3">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-2 1.997V13a2 2 0 002 1.997h12a2 2 0 002-1.997V5.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
              </div>
              <p className="text-xs tracking-[3px] uppercase text-gray-600">
                Enter The Code Above
              </p>
            </div>
            <p className="text-sm text-gray-400 text-center">
              Copy the code shown above and enter it in the field below.
            </p>
          </div>

          <div className="bg-gray-900 px-4 py-3 mt-4">
            <p className="text-xs text-gray-500 text-center">
              The verification code expires in 10 minutes.
            </p>
          </div>
        </div>

        <div className={`w-full max-w-sm transition-all duration-1000 delay-900 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}>
          {error && (
            <div className="border border-red-900 text-red-400 text-xs px-4 py-3 mb-6 tracking-wide animate-pulse">
              {error}
            </div>
          )}

          <div className="mb-6">
            <label className="text-xs tracking-[3px] uppercase text-gray-500 block mb-2">
              Enter Verification Code
            </label>
            <input
              type="text"
              value={enteredCode}
              onChange={e => setEnteredCode(e.target.value)}
              maxLength={6}
              className="w-full bg-transparent border border-gray-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition text-center text-2xl tracking-widest"
              placeholder="000000"
            />
          </div>

          <button
            onClick={handleVerifyCode}
            disabled={loading || enteredCode.length !== 6}
            className={`w-full py-4 text-xs tracking-[4px] uppercase transition-all duration-300 transform mb-4 ${
              loading || enteredCode.length !== 6
                ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                : 'bg-white text-black hover:bg-gray-200 hover:scale-105 hover:shadow-lg hover:shadow-white/20'
            }`}
          >
            {loading ? 'Verifying...' : 'Verify Email'}
          </button>

          <button
            onClick={handleResend}
            disabled={loading}
            className="w-full border border-gray-700 py-3 text-xs tracking-[3px] uppercase text-gray-400 hover:border-white hover:text-white transition mb-4"
          >
            Resend Code
          </button>

          <button
            onClick={() => setShowVerification(false)}
            className="w-full border border-gray-700 py-3 text-xs tracking-[3px] uppercase text-gray-400 hover:border-white hover:text-white transition"
          >
            Back
          </button>
        </div>
      </div>
    )
  }

  if (success) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center">
        <p className={`text-xs tracking-[4px] uppercase text-gray-500 mb-4 transition-all duration-1000 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4'
        }`}>
          Success!
        </p>
        <h1 className={`text-3xl font-light tracking-widest uppercase mb-4 transition-all duration-1000 delay-300 ${
          isLoaded ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-95'
        }`}>
          Account Verified
        </h1>
        <div className={`w-12 h-px bg-gray-700 mb-6 transition-all duration-1000 delay-500 ${
          isLoaded ? 'opacity-100 transform scaleX-100' : 'opacity-0 transform scaleX-0'
        }`} />
        <p className={`text-sm text-gray-400 leading-relaxed max-w-sm mb-8 transition-all duration-1000 delay-700 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}>
          Your account has been successfully created and verified.
        </p>
        <button
          onClick={() => navigate('/login')}
          className={`border border-white px-12 py-4 text-xs tracking-[4px] uppercase hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-white/20 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Go to Login
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <p
        onClick={() => navigate('/')}
        className={`text-xs tracking-[6px] uppercase text-gray-500 mb-12 cursor-pointer hover:text-white transition-all duration-300 transform hover:scale-105 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        Scentara
      </p>

      <p className={`text-xs tracking-[4px] uppercase text-gray-500 mb-4 transition-all duration-1000 delay-300 ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        Join Us
      </p>
      <h1 className={`text-3xl font-light tracking-widest uppercase mb-2 transition-all duration-1000 delay-500 ${
        isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}>
        Create Account
      </h1>
      <div className={`w-12 h-px bg-gray-700 mb-10 transition-all duration-1000 delay-700 ${
        isLoaded ? 'opacity-100 scaleX-100' : 'opacity-0 scaleX-0'
      }`} />

      <div className={`w-full max-w-sm transition-all duration-1000 delay-900 ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        {error && (
          <div className="border border-red-900 text-red-400 text-xs px-4 py-3 mb-6 tracking-wide animate-pulse">
            {error}
          </div>
        )}

        <div className="mb-6">
          <label className={`text-xs tracking-[3px] uppercase block mb-2 transition-colors duration-300 ${
            focusedField === 'email' ? 'text-white' : 'text-gray-500'
          }`}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            className={`w-full bg-transparent border px-4 py-3 text-sm text-white focus:outline-none transition-all duration-300 ${
              focusedField === 'email'
                ? 'border-white scale-105 shadow-lg shadow-white/20'
                : 'border-gray-700 hover:border-gray-500'
            }`}
            placeholder="your@email.com"
          />
        </div>

        <div className="mb-8">
          <label className={`text-xs tracking-[3px] uppercase block mb-2 transition-colors duration-300 ${
            focusedField === 'password' ? 'text-white' : 'text-gray-500'
          }`}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField(null)}
            className={`w-full bg-transparent border px-4 py-3 text-sm text-white focus:outline-none transition-all duration-300 ${
              focusedField === 'password'
                ? 'border-white scale-105 shadow-lg shadow-white/20'
                : 'border-gray-700 hover:border-gray-500'
            }`}
            placeholder="minimum 6 characters"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || !email || !password}
          className={`w-full py-4 text-xs tracking-[4px] uppercase transition-all duration-300 transform ${
            loading || !email || !password
              ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
              : 'bg-white text-black hover:bg-gray-200 hover:scale-105 hover:shadow-lg hover:shadow-white/20'
          }`}
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>

        <p className="text-center text-xs text-gray-600 mt-6">
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            className="text-gray-400 hover:text-white transition-all duration-300 cursor-pointer underline"
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  )
}

export default SignUp