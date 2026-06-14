import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Result() {
  const location = useLocation()
  const navigate = useNavigate()
  const { answers, questions, matchedPerfume } = location.state || {}

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  function handleAddToCart() {
    if (matchedPerfume) {
      const cartItem = {
        id: matchedPerfume.id,
        name: matchedPerfume.name,
        family: matchedPerfume.family,
        size: matchedPerfume.size,
        price: parseFloat(matchedPerfume.price),
        quantity: 1,
        isCustom: false
      }
      addToCart(cartItem)
      navigate('/cart')
    }
  }

  useEffect(() => {
    if (!answers || !questions || !matchedPerfume) {
      navigate('/')
      return
    }
    setLoading(false)
  }, [answers, questions, matchedPerfume, navigate])

  // Generate match reason based on answers and perfume characteristics
  function generateMatchReason() {
    const reasons = []
    const traits = matchedPerfume.family?.toLowerCase() || ''
    const notes = [
      ...(matchedPerfume.top_notes || []),
      ...(matchedPerfume.heart_notes || []),
      ...(matchedPerfume.base_notes || [])
    ]

    if (answers[0] === 'mysterious' && traits.includes('oriental')) {
      reasons.push('your mysterious nature calls for the deep, enigmatic notes of oriental fragrances')
    }
    if (answers[0] === 'energetic' && traits.includes('citrus')) {
      reasons.push('your energetic personality is perfectly matched with bright, citrus-forward compositions')
    }
    if (answers[0] === 'calm' && traits.includes('floral')) {
      reasons.push('your calm demeanor harmonizes beautifully with gentle floral arrangements')
    }
    if (answers[1] === 'forest' && notes.some(n => n.toLowerCase().includes('wood'))) {
      reasons.push('your connection to forest environments resonates with woody, earthy notes')
    }
    if (answers[1] === 'ocean' && notes.some(n => n.toLowerCase().includes('marine'))) {
      reasons.push('your love of ocean breezes is captured in aquatic, fresh notes')
    }
    if (answers[5] === 'sensual' && notes.some(n => n.toLowerCase().includes('musk'))) {
      reasons.push('your desire for sensual appeal is enhanced by warm, musky undertones')
    }

    if (reasons.length === 0) {
      reasons.push(`the ${traits} characteristics align perfectly with your unique personality and preferences`)
    }

    return `This ${traits} fragrance was chosen for you because ${reasons.join(' and ')}. The carefully selected notes create a scent profile that speaks to your individual essence.`
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <div className="w-12 h-12 border border-gray-700 border-t-white rounded-full animate-spin mb-6" />
        <p className="text-lg font-light italic text-gray-400">
          Finding your perfect match…
        </p>
        <p className="text-xs tracking-[3px] uppercase text-gray-600 mt-2">
          Analysing your preferences
        </p>
      </div>
    )
  }

  if (error || !matchedPerfume) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center">
        <p className="text-xs tracking-[3px] uppercase text-gray-500 mb-4">
          Something went wrong
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
          We could not find your perfect match. Please try again.
        </p>
        <button
          onClick={() => navigate('/quiz')}
          className="border border-gray-600 px-10 py-3 text-xs tracking-[4px] uppercase hover:border-white hover:text-white transition"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10 max-w-xl mx-auto">

      {/* Brand */}
      <p className="text-xs tracking-[6px] uppercase text-gray-500 text-center mb-8">
        Scentara
      </p>

      {/* Perfume Name */}
      <div className="text-center mb-8">
        <p className="text-xs tracking-[4px] uppercase text-gray-500 mb-3">
          Your Signature Scent
        </p>
        <h1 className="text-5xl font-light tracking-widest uppercase mb-2">
          {matchedPerfume.name}
        </h1>
        <p className="text-sm italic text-gray-400">{matchedPerfume.family}</p>
      </div>

      <div className="w-12 h-px bg-gray-700 mx-auto mb-8" />

      {/* Description */}
      <div className="border border-gray-800 p-6 mb-4">
        <p className="text-xs tracking-[3px] uppercase text-gray-600 mb-4">The Story</p>
        <p className="text-lg font-light italic text-gray-300 leading-relaxed">
          {matchedPerfume.description}
        </p>
      </div>

      {/* Scent Notes */}
      <div className="border border-gray-800 p-6 mb-4">
        <p className="text-xs tracking-[3px] uppercase text-gray-600 mb-4">Scent Notes</p>
        {[
          { label: 'Top', notes: Array.isArray(matchedPerfume.top_notes) ? matchedPerfume.top_notes : (matchedPerfume.top_notes?.replace(/[{}"\[\]]/g, '').split(',') || []) },
          { label: 'Heart', notes: Array.isArray(matchedPerfume.heart_notes) ? matchedPerfume.heart_notes : (matchedPerfume.heart_notes?.replace(/[{}"\[\]]/g, '').split(',') || []) },
          { label: 'Base', notes: Array.isArray(matchedPerfume.base_notes) ? matchedPerfume.base_notes : (matchedPerfume.base_notes?.replace(/[{}"\[\]]/g, '').split(',') || []) },
        ].map((tier) => (
          <div key={tier.label} className="mb-4 last:mb-0">
            <p className="text-xs tracking-[2px] uppercase text-gray-600 mb-2">{tier.label}</p>
            <div className="flex flex-wrap gap-2">
              {tier.notes.map((note, index) => (
                <span
                  key={index}
                  className="border border-gray-700 px-3 py-1 text-xs tracking-wide text-gray-300"
                >
                  {note.trim()}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Intensities */}
      <div className="border border-gray-800 p-6 mb-4">
        <p className="text-xs tracking-[3px] uppercase text-gray-600 mb-4">Scent Profile</p>
        <div className="flex items-center gap-4 mb-3">
          <span className="text-xs text-gray-500 w-20">Quality</span>
          <div className="flex-1 h-px bg-gray-800">
            <div className="h-px bg-white" style={{ width: '85%' }} />
          </div>
          <span className="text-xs text-gray-600 w-8 text-right">85%</span>
        </div>
        <div className="flex items-center gap-4 mb-3">
          <span className="text-xs text-gray-500 w-20">Longevity</span>
          <div className="flex-1 h-px bg-gray-800">
            <div className="h-px bg-white" style={{ width: '80%' }} />
          </div>
          <span className="text-xs text-gray-600 w-8 text-right">80%</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-500 w-20">Sillage</span>
          <div className="flex-1 h-px bg-gray-800">
            <div className="h-px bg-white" style={{ width: '75%' }} />
          </div>
          <span className="text-xs text-gray-600 w-8 text-right">75%</span>
        </div>
      </div>

      {/* Match Reason */}
      <div className="border border-gray-800 p-6 mb-8">
        <p className="text-xs tracking-[3px] uppercase text-gray-600 mb-4">
          Why This Matches You
        </p>
        <p className="text-sm text-gray-400 leading-relaxed">{generateMatchReason()}</p>
      </div>

      {/* Price & Actions */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <p className="text-3xl font-light">GH₵ {matchedPerfume.price}</p>
          <p className="text-xs text-gray-600 mt-1">{matchedPerfume.size} Eau de Parfum</p>
        </div>
        <button 
          onClick={handleAddToCart}
          className="bg-white text-black px-8 py-3 text-xs tracking-[4px] uppercase hover:bg-gray-200 transition"
        >
          Add to Cart
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => navigate('/quiz')}
          className="border border-gray-700 py-3 text-xs tracking-[3px] uppercase text-gray-400 hover:border-white hover:text-white transition"
        >
          Retake Quiz
        </button>
        <button
          onClick={() => navigate('/')}
          className="border border-gray-700 py-3 text-xs tracking-[3px] uppercase text-gray-400 hover:border-white hover:text-white transition"
        >
          Home
        </button>
      </div>

    </div>
  )
}

export default Result