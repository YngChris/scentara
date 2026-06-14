import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useCart } from '../context/CartContext'

function Collection() {
  const { addToCart, itemCount } = useCart()
  const navigate = useNavigate()
  const [perfumes, setPerfumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedPerfume, setSelectedPerfume] = useState(null)

  useEffect(() => {
    supabase
      .from('perfumes')
      .select('*')
      .then(({ data, error }) => {
        if (error) console.error('Error:', error)
        else setPerfumes(data)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <div className="w-12 h-12 border border-gray-700 border-t-white rounded-full animate-spin mb-6" />
        <p className="text-lg font-light italic text-gray-400">
          Loading collection…
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">

      {/* Perfume Details Popup */}
      {selectedPerfume && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 px-4"
          onClick={() => setSelectedPerfume(null)}
        >
          <div className="relative max-w-2xl w-full bg-black border border-gray-700 p-8">
            <button
              onClick={() => setSelectedPerfume(null)}
              className="absolute top-4 right-4 text-white text-xs tracking-[3px] uppercase hover:text-gray-400 transition z-10"
            >
              Close ✕
            </button>
            
            {/* Perfume Header */}
            <div className="text-center mb-6">
              <h2 className="text-3xl font-light tracking-widest uppercase mb-2">
                {selectedPerfume.name}
              </h2>
              <p className="text-sm italic text-gray-400">{selectedPerfume.family}</p>
              {selectedPerfume.image_url && (
                <img
                  src={selectedPerfume.image_url}
                  alt={selectedPerfume.name}
                  className="w-32 h-32 object-cover mx-auto mb-4 border border-gray-700"
                />
              )}
            </div>
            
            {/* Description */}
            <div className="mb-6">
              <p className="text-xs tracking-[3px] uppercase text-gray-600 mb-3">The Story</p>
              <p className="text-gray-300 leading-relaxed">
                {selectedPerfume.description}
              </p>
            </div>
            
            {/* Scent Notes */}
            <div className="mb-6">
              <p className="text-xs tracking-[3px] uppercase text-gray-600 mb-3">Scent Notes</p>
              {[
                { label: 'Top', notes: Array.isArray(selectedPerfume.top_notes) ? selectedPerfume.top_notes : (selectedPerfume.top_notes?.replace(/[{}"\[\]]/g, '').split(',') || []) },
                { label: 'Heart', notes: Array.isArray(selectedPerfume.heart_notes) ? selectedPerfume.heart_notes : (selectedPerfume.heart_notes?.replace(/[{}"\[\]]/g, '').split(',') || []) },
                { label: 'Base', notes: Array.isArray(selectedPerfume.base_notes) ? selectedPerfume.base_notes : (selectedPerfume.base_notes?.replace(/[{}"\[\]]/g, '').split(',') || []) },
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
            
            {/* Price and Actions */}
            <div className="flex justify-between items-center">
              <div>
                <p className="text-3xl font-light">GH₵ {selectedPerfume.price}</p>
                <p className="text-xs text-gray-600 mt-1">{selectedPerfume.size} Eau de Parfum</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    addToCart(selectedPerfume)
                    setSelectedPerfume(null)
                  }}
                  className="bg-white text-black px-6 py-3 text-xs tracking-[3px] uppercase hover:bg-gray-200 transition"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => navigate('/quiz')}
                  className="border border-gray-700 px-6 py-3 text-xs tracking-[3px] uppercase text-gray-400 hover:border-white hover:text-white transition"
                >
                  Take Quiz
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-gray-800">
        <span
          className="text-xs tracking-[6px] uppercase text-gray-400 cursor-pointer hover:text-white transition"
          onClick={() => navigate('/')}
        >
          Scentara
        </span>
        <div className="flex gap-8">
          <span className="text-xs tracking-[3px] uppercase text-white border-b border-white pb-1">
            Collection
          </span>
          <span
            className="text-xs tracking-[3px] uppercase text-gray-400 hover:text-white transition cursor-pointer"
            onClick={() => navigate('/quiz')}
          >
            Find My Scent
          </span>
          <span
            onClick={() => navigate('/cart')}
            className="text-xs tracking-[3px] uppercase text-gray-400 hover:text-white transition cursor-pointer"
          >
            Cart {itemCount > 0 && `(${itemCount})`}
          </span>
        </div>
      </nav>

      {/* Header */}
      <div className="text-center py-16 px-6">
        <p className="text-xs tracking-[6px] uppercase text-gray-500 mb-4">
          Our Fragrances
        </p>
        <h1 className="text-5xl font-light tracking-widest uppercase mb-4">
          The Collection
        </h1>
        <div className="w-12 h-px bg-gray-700 mx-auto mb-4" />
        <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
          Each fragrance is handcrafted to tell a story. Find yours.
        </p>
      </div>

      {/* Perfume Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-800 border-t border-gray-800 mx-8 mb-16">
        {perfumes.map((perfume) => (
          <div
            key={perfume.id}
            className="bg-black p-8 flex flex-col gap-4 hover:bg-gray-900 transition-all duration-300 group"
          >
            {/* Image + Name Row */}
            <div className="flex items-start gap-3">
              {perfume.image_url ? (
                <img
                  src={perfume.image_url}
                  alt={perfume.name}
                  onClick={() => setSelectedPerfume(perfume)}
                  className="w-14 h-14 object-cover border border-gray-700 cursor-pointer hover:border-white transition flex-shrink-0"
                  title="Click to view details"
                />
              ) : (
                <div className="w-16 h-16 border border-gray-700 flex items-center justify-center mb-2 group-hover:border-gray-500 transition flex-shrink-0 cursor-pointer"
                     onClick={() => setSelectedPerfume(perfume)}
                     title="Click to view details"
                >
                  <span className="text-2xl">◈</span>
                </div>
              )}
              <div>
                <h2 className="text-xl font-light tracking-widest uppercase mb-1">
                  {perfume.name}
                </h2>
                <p className="text-xs italic text-gray-500">{perfume.family}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed flex-1">
              {perfume.description}
            </p>

            {/* Notes */}
            <div>
              <p className="text-xs tracking-[2px] uppercase text-gray-600 mb-2">
                Top Notes
              </p>
              <div className="flex flex-wrap gap-2">
                {(typeof perfume.top_notes === 'string'
                  ? perfume.top_notes.replace(/[{}"]/g, '').split(',')
                  : perfume.top_notes
                ).map((note) => (
                  <span
                    key={note}
                    className="border border-gray-800 px-2 py-1 text-xs text-gray-500"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Price & Button */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-800">
              <div>
                <p className="text-xl font-light">GH₵ {perfume.price}</p>
                <p className="text-xs text-gray-600">{perfume.size} Eau de Parfum</p>
              </div>
              <button
                onClick={() => addToCart(perfume)}
                className="border border-gray-700 px-4 py-2 text-xs tracking-[2px] uppercase text-gray-400 hover:border-white hover:text-white transition"
              >
                Add to Cart
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center py-16 border-t border-gray-800">
        <p className="text-sm text-gray-400 mb-6">
          Not sure which scent is right for you?
        </p>
        <button
          onClick={() => navigate('/quiz')}
          className="border border-white px-12 py-4 text-xs tracking-[4px] uppercase hover:bg-white hover:text-black transition-all duration-300"
        >
          Take the Quiz
        </button>
      </div>

    </div>
  )
}

export default Collection