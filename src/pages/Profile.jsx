import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

function Profile() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const [isLoaded, setIsLoaded] = useState(false)
  const [hoveredSection, setHoveredSection] = useState(null)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  if (!user) {
    navigate('/login')
    return null
  }

  return (
    <div className="min-h-screen bg-black text-white px-8 py-10 max-w-xl mx-auto">
      <p
        onClick={() => navigate('/')}
        className={`text-xs tracking-[6px] uppercase text-gray-500 text-center mb-8 cursor-pointer hover:text-white transition-all duration-300 transform hover:scale-105 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4'
        }`}
      >
        Scentara
      </p>

      <div className={`text-center mb-10 transition-all duration-1000 delay-300 ${
        isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
      }`}>
        <p className="text-xs tracking-[4px] uppercase text-gray-500 mb-2">
          Your Account
        </p>
        <h1 className="text-4xl font-light tracking-widest uppercase mb-2">
          Profile
        </h1>
        <div className={`w-12 h-px bg-gray-700 mx-auto transition-all duration-1000 delay-500 ${
          isLoaded ? 'opacity-100 transform scaleX-100' : 'opacity-0 transform scaleX-0'
        }`} />
      </div>

      <div 
        className={`border border-gray-800 p-6 mb-4 transition-all duration-300 ${
          hoveredSection === 'account' ? 'border-white bg-gray-900/50' : ''
        } transition-all duration-1000 delay-700 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}
        onMouseEnter={() => setHoveredSection('account')}
        onMouseLeave={() => setHoveredSection(null)}
      >
        <p className="text-xs tracking-[3px] uppercase text-gray-600 mb-4 transition-colors duration-300">
          Account Details
        </p>
        <div className="flex justify-between items-center">
          <p className="text-xs text-gray-500 tracking-wide transition-colors duration-300">Email</p>
          <p className="text-sm text-gray-300 transition-colors duration-300">{user.email}</p>
        </div>
      </div>

      <div 
        className={`border border-gray-800 p-6 mb-8 transition-all duration-300 ${
          hoveredSection === 'journey' ? 'border-white bg-gray-900/50' : ''
        } transition-all duration-1000 delay-900 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}
        onMouseEnter={() => setHoveredSection('journey')}
        onMouseLeave={() => setHoveredSection(null)}
      >
        <p className="text-xs tracking-[3px] uppercase text-gray-600 mb-4 transition-colors duration-300">
          Your Journey
        </p>
        <p className="text-sm text-gray-500 leading-relaxed transition-colors duration-300">
          Take the quiz to discover your signature scent and it will be saved to your profile.
        </p>
        <button
          onClick={() => navigate('/quiz')}
          className="mt-4 border border-gray-700 px-6 py-2 text-xs tracking-[3px] uppercase text-gray-400 hover:border-white hover:text-white transition-all duration-300 transform hover:scale-105"
        >
          Take the Quiz
        </button>
      </div>

      <div className={`grid grid-cols-2 gap-3 transition-all duration-1000 delay-1100 ${
        isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
      }`}>
        <button
          onClick={() => navigate('/collection')}
          className="border border-gray-700 py-3 text-xs tracking-[3px] uppercase text-gray-400 hover:border-white hover:text-white transition-all duration-300 transform hover:scale-105"
        >
          Browse Collection
        </button>
        <button
          onClick={handleSignOut}
          className="border border-white py-3 text-xs tracking-[3px] uppercase hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-white/20"
        >
          Sign Out
        </button>
      </div>

    </div>
  )
}

export default Profile