import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function VerifyEmail() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { verifyEmail } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const email = searchParams.get('email')
  const code = searchParams.get('code')

  useEffect(() => {
    if (!email || !code) {
      setError('Missing email or verification code')
      return
    }
  }, [email, code])

  async function handleVerify() {
    setLoading(true)
    setError('')

    const { data, error } = await verifyEmail(email, code)

    if (error) {
      setError(error.message || 'Verification failed')
    } else if (data) {
      setSuccess(true)
      setTimeout(() => {
        navigate('/login')
      }, 2000)
    }
    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
        <div className="w-12 h-12 border border-gray-700 border-t-white rounded-full mb-6">
          <div className="w-full h-full border-t-white border-r-transparent animate-spin" />
        </div>
        <p className="text-lg font-light italic text-gray-400">
          Email verified successfully!
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Redirecting to login...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <p className="text-xs tracking-[6px] uppercase text-gray-500 mb-8">
        Verify Your Email
      </p>
      <h1 className="text-3xl font-light tracking-widest uppercase mb-4">
        Enter Code
      </h1>
      <div className="w-12 h-px bg-gray-700 mb-8" />

      {error && (
        <div className="border border-red-900 text-red-400 text-xs px-4 py-3 mb-6 tracking-wide animate-pulse">
          {error}
        </div>
      )}

      <div className="mb-8">
        <p className="text-sm text-gray-400 leading-relaxed mb-4">
          We sent a 6-digit verification code to:
        </p>
        <p className="text-lg font-light text-white mb-6">
          {email}
        </p>
      </div>

      <div className="mb-8">
        <label className="text-xs tracking-[3px] uppercase text-gray-500 block mb-2">
          Verification Code
        </label>
        <input
          type="text"
          value={code || ''}
          onChange={(e) => {
            const newParams = new URLSearchParams(searchParams)
            newParams.set('code', e.target.value)
            window.history.replaceState(null, '', `?${newParams.toString()}`)
          }}
          className="w-full bg-transparent border border-gray-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition text-center text-2xl tracking-widest letter-spacing-4"
          placeholder="Enter 6-digit code"
          maxLength={6}
        />
      </div>

      <button
        onClick={handleVerify}
        disabled={loading || !email || !code || code.length !== 6}
        className={`w-full py-4 text-xs tracking-[4px] uppercase transition-all duration-300 ${
          loading || !email || !code || code.length !== 6
            ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
            : 'bg-white text-black hover:bg-gray-200'
        }`}
      >
        {loading ? 'Verifying...' : 'Verify Email'}
      </button>

      <div className="mt-6 text-center">
        <button
          onClick={() => navigate('/signup')}
          className="text-xs text-gray-500 hover:text-white transition"
        >
          ← Back to Sign Up
        </button>
      </div>
    </div>
  )
}

export default VerifyEmail
