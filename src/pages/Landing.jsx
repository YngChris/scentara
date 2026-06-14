import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

function Landing() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const [isLoaded, setIsLoaded] = useState(false)
  const [hoveredFeature, setHoveredFeature] = useState(null)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">

      <nav className={`flex justify-between items-center px-8 py-6 transition-all duration-1000 ${
        isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4'
      }`}>
        <span
          onClick={() => navigate('/')}
          className="text-xs tracking-[6px] uppercase text-gray-400 cursor-pointer hover:text-white transition-all duration-300 transform hover:scale-105"
        >
          Scentara
        </span>
        <div className="flex gap-8">
          <a
            onClick={() => navigate('/collection')}
            className="text-xs tracking-[3px] uppercase text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-105 cursor-pointer"
          >
            Collection
          </a>
          <a
            onClick={() => navigate('/quiz')}
            className="text-xs tracking-[3px] uppercase text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-105 cursor-pointer"
          >
            Find My Scent
          </a>
          {user ? (
            <>
              <a
                onClick={() => navigate('/profile')}
                className="text-xs tracking-[3px] uppercase text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                Profile
              </a>
              <a
                onClick={handleSignOut}
                className="text-xs tracking-[3px] uppercase text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                Sign Out
              </a>
            </>
          ) : (
            <>
              <a
                onClick={() => navigate('/login')}
                className="text-xs tracking-[3px] uppercase text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                Sign In
              </a>
              <a
                onClick={() => navigate('/signup')}
                className="text-xs tracking-[3px] uppercase text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                Join
              </a>
            </>
          )}
        </div>
      </nav>

      <div className="flex flex-col items-center justify-center flex-1 text-center px-6">
        <p className={`text-xs tracking-[6px] uppercase text-gray-500 mb-6 transition-all duration-1000 delay-300 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}>
          Digital Scent Guide
        </p>
        <h1 className={`text-6xl md:text-8xl font-light tracking-[12px] uppercase mb-6 transition-all duration-1000 delay-500 ${
          isLoaded ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-95'
        }`}>
          Scentara
        </h1>
        <div className={`w-12 h-px bg-gray-600 mb-6 transition-all duration-1000 delay-700 ${
          isLoaded ? 'opacity-100 transform scaleX-100' : 'opacity-0 transform scaleX-0'
        }`} />
        <p className={`text-2xl md:text-3xl font-light italic text-gray-300 mb-4 max-w-xl leading-relaxed transition-all duration-1000 delay-900 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}>
          Your mood. Your soul. Your perfect scent.
        </p>
        <p className={`text-xs tracking-[2px] text-gray-500 max-w-sm leading-loose mb-10 transition-all duration-1000 delay-1100 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}>
          Answer a few questions and our AI will match you to a fragrance crafted just for you.
        </p>
        <div className={`flex gap-4 transition-all duration-1000 delay-1300 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}>
          <button
            onClick={() => navigate('/quiz')}
            className="border border-white px-12 py-4 text-xs tracking-[4px] uppercase hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-white/20"
          >
            Begin Your Journey
          </button>
          <button
            onClick={() => navigate('/collection')}
            className="border border-gray-600 px-12 py-4 text-xs tracking-[4px] uppercase hover:border-white hover:text-white transition-all duration-300 transform hover:scale-105"
          >
            Our Collection
          </button>
        </div>
      </div>

      <div className={`grid grid-cols-3 border-t border-gray-800 transition-all duration-1000 delay-1500 ${
        isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
      }`}>
        {[
          { icon: '✦', label: 'Mood-Based Matching' },
          { icon: '◈', label: 'AI-Powered Recommendations' },
          { icon: '◇', label: 'Handcrafted Fragrances' },
        ].map((f, i) => (
          <div 
            key={i} 
            className="flex flex-col items-center justify-center py-8 border-r border-gray-800 last:border-r-0 transition-all duration-300 hover:bg-gray-900/50 cursor-pointer group"
            onMouseEnter={() => setHoveredFeature(i)}
            onMouseLeave={() => setHoveredFeature(null)}
          >
            <span className={`text-lg mb-2 text-gray-400 transition-all duration-300 transform ${
              hoveredFeature === i ? 'scale-125 text-white' : ''
            }`}>{f.icon}</span>
            <span className="text-xs tracking-[2px] uppercase text-gray-500 text-center leading-relaxed transition-all duration-300">
              {f.label}
            </span>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Landing