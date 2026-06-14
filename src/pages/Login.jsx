import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
  const navigate = useNavigate()
  const { signIn } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error } = await signIn(email, password)

    if (error) {
      setError(error.message)
    } else {
      navigate('/')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <p
        onClick={() => navigate('/')}
        className="text-xs tracking-[6px] uppercase text-gray-500 mb-12 cursor-pointer hover:text-white transition"
      >
        Scentara
      </p>

      <p className="text-xs tracking-[4px] uppercase text-gray-500 mb-4">
        Welcome Back
      </p>
      <h1 className="text-3xl font-light tracking-widest uppercase mb-2">
        Sign In
      </h1>
      <div className="w-12 h-px bg-gray-700 mb-10" />

      <div className="w-full max-w-sm">
        {error && (
          <div className="border border-red-900 text-red-400 text-xs px-4 py-3 mb-6 tracking-wide">
            {error}
          </div>
        )}

        <div className="mb-6">
          <label className="text-xs tracking-[3px] uppercase text-gray-500 block mb-2">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-transparent border border-gray-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-gray-400 transition"
            placeholder="your@email.com"
          />
        </div>

        <div className="mb-8">
          <label className="text-xs tracking-[3px] uppercase text-gray-500 block mb-2">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full bg-transparent border border-gray-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-gray-400 transition"
            placeholder="your password"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || !email || !password}
          className={`w-full py-4 text-xs tracking-[4px] uppercase transition-all duration-300
            ${loading || !email || !password
              ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
              : 'bg-white text-black hover:bg-gray-200'
            }`}
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </button>

        <p className="text-center text-xs text-gray-600 mt-6">
          Don't have an account?{' '}
          <span
            onClick={() => navigate('/signup')}
            className="text-gray-400 hover:text-white transition cursor-pointer underline"
          >
            Create One
          </span>
        </p>
      </div>
    </div>
  )
}

export default Login