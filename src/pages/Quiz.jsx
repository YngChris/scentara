import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const questions = [
  {
    text: "How would you describe your current mood?",
    options: [
      { emoji: "🌙", label: "Mysterious & contemplative", value: "mysterious" },
      { emoji: "☀️", label: "Bright & energetic", value: "energetic" },
      { emoji: "🌿", label: "Calm & grounded", value: "calm" },
      { emoji: "🔥", label: "Passionate & intense", value: "intense" },
    ],
  },
  {
    text: "Which environment speaks to your soul?",
    options: [
      { emoji: "🌲", label: "Deep forest at dawn", value: "forest" },
      { emoji: "🌊", label: "Ocean breeze at dusk", value: "ocean" },
      { emoji: "🏙️", label: "City lights at night", value: "city" },
      { emoji: "🌸", label: "Garden in full bloom", value: "garden" },
    ],
  },
  {
    text: "How do people often describe you?",
    options: [
      { emoji: "💫", label: "Enigmatic & magnetic", value: "enigmatic" },
      { emoji: "🤝", label: "Warm & approachable", value: "warm" },
      { emoji: "⚡", label: "Bold & confident", value: "bold" },
      { emoji: "🕊️", label: "Gentle & thoughtful", value: "gentle" },
    ],
  },
  {
    text: "What time of day do you feel most yourself?",
    options: [
      { emoji: "🌅", label: "Golden morning hour", value: "morning" },
      { emoji: "☀️", label: "Productive afternoon", value: "afternoon" },
      { emoji: "🌆", label: "Electric evening", value: "evening" },
      { emoji: "🌌", label: "Still midnight", value: "midnight" },
    ],
  },
  {
    text: "Which of these best describes your style?",
    options: [
      { emoji: "🖤", label: "Minimalist & modern", value: "minimalist" },
      { emoji: "🌺", label: "Romantic & flowing", value: "romantic" },
      { emoji: "🪨", label: "Earthy & natural", value: "earthy" },
      { emoji: "✨", label: "Luxurious & opulent", value: "luxurious" },
    ],
  },
  {
    text: "What feeling do you want your scent to leave?",
    options: [
      { emoji: "🫂", label: "Comforting & familiar", value: "comforting" },
      { emoji: "👁️", label: "Unforgettable & striking", value: "striking" },
      { emoji: "🍃", label: "Fresh & uplifting", value: "fresh" },
      { emoji: "🕯️", label: "Warm & sensual", value: "sensual" },
    ],
  },
]

function Quiz() {
  const navigate = useNavigate()
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({})
  const [isAnimating, setIsAnimating] = useState(false)
  const [hoveredOption, setHoveredOption] = useState(null)
  const [perfumes, setPerfumes] = useState([])
  const [loadingPerfumes, setLoadingPerfumes] = useState(true)

  const progress = ((currentQ + 1) / questions.length) * 100
  const question = questions[currentQ]
  const selected = answers[currentQ]

  // Fetch perfumes on component mount
  useEffect(() => {
    supabase
      .from('perfumes')
      .select('*')
      .then(({ data, error }) => {
        if (error) console.error('Error fetching perfumes:', error)
        else setPerfumes(data || [])
      })
      .finally(() => setLoadingPerfumes(false))
  }, [])

  // Perfume matching algorithm
  function findBestPerfume() {
    if (!perfumes.length) return null

    const scores = perfumes.map(perfume => {
      let score = 0
      const traits = perfume.family?.toLowerCase() || ''
      const notes = [
        ...(perfume.top_notes || []),
        ...(perfume.heart_notes || []),
        ...(perfume.base_notes || [])
      ].join(' ').toLowerCase()

      // Mood matching
      if (answers[0] === 'mysterious' && (traits.includes('oriental') || traits.includes('woody'))) score += 3
      if (answers[0] === 'energetic' && (traits.includes('citrus') || traits.includes('fresh'))) score += 3
      if (answers[0] === 'calm' && (traits.includes('floral') || traits.includes('green'))) score += 3
      if (answers[0] === 'intense' && (traits.includes('spicy') || traits.includes('oriental'))) score += 3

      // Environment matching
      if (answers[1] === 'forest' && notes.includes('wood')) score += 2
      if (answers[1] === 'ocean' && (notes.includes('marine') || notes.includes('aquatic'))) score += 2
      if (answers[1] === 'city' && (traits.includes('modern') || notes.includes('amber'))) score += 2
      if (answers[1] === 'garden' && notes.includes('flower')) score += 2

      // Personality matching
      if (answers[2] === 'enigmatic' && traits.includes('oriental')) score += 2
      if (answers[2] === 'warm' && traits.includes('floral')) score += 2
      if (answers[2] === 'bold' && (traits.includes('woody') || traits.includes('spicy'))) score += 2
      if (answers[2] === 'gentle' && (traits.includes('fresh') || traits.includes('floral'))) score += 2

      // Time of day matching
      if (answers[3] === 'morning' && (traits.includes('fresh') || traits.includes('citrus'))) score += 1
      if (answers[3] === 'afternoon' && traits.includes('floral')) score += 1
      if (answers[3] === 'evening' && (traits.includes('oriental') || traits.includes('spicy'))) score += 1
      if (answers[3] === 'midnight' && (traits.includes('woody') || traits.includes('amber'))) score += 1

      // Style matching
      if (answers[4] === 'minimalist' && traits.includes('fresh')) score += 1
      if (answers[4] === 'romantic' && traits.includes('floral')) score += 1
      if (answers[4] === 'earthy' && traits.includes('woody')) score += 1
      if (answers[4] === 'luxurious' && traits.includes('oriental')) score += 1

      // Desired feeling matching
      if (answers[5] === 'comforting' && (notes.includes('vanilla') || notes.includes('amber'))) score += 2
      if (answers[5] === 'striking' && (notes.includes('spice') || traits.includes('oriental'))) score += 2
      if (answers[5] === 'fresh' && (traits.includes('citrus') || traits.includes('green'))) score += 2
      if (answers[5] === 'sensual' && (notes.includes('musk') || traits.includes('amber'))) score += 2

      return { perfume, score }
    })

    // Sort by score and return the best match
    scores.sort((a, b) => b.score - a.score)
    return scores[0]?.perfume || perfumes[0]
  }

  function selectOption(value) {
    setAnswers({ ...answers, [currentQ]: value })
    // Auto-advance after selection with a delay
    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        nextQuestion()
      }
    }, 800)
  }

  function nextQuestion() {
    if (currentQ < questions.length - 1) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentQ(currentQ + 1)
        setIsAnimating(false)
      }, 300)
    } else {
      // Find the best matching perfume
      const matchedPerfume = findBestPerfume()
      navigate('/result', { state: { answers, questions, matchedPerfume } })
    }
  }

  function prevQuestion() {
    if (currentQ > 0) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentQ(currentQ - 1)
        setIsAnimating(false)
      }, 300)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col px-6 py-10 max-w-xl mx-auto">

      {/* Brand */}
      <p className="text-xs tracking-[6px] uppercase text-gray-500 text-center mb-8">
        Scentara
      </p>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-800 mb-8 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-gray-600 to-white transition-all duration-700 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* Animated Step Counter */}
      <div className="flex justify-center gap-2 mb-6">
        {questions.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentQ
                ? 'bg-white w-8'
                : index < currentQ
                ? 'bg-gray-600'
                : 'bg-gray-800'
            }`}
          />
        ))}
      </div>

      {/* Step Label */}
      <p className={`text-xs tracking-[3px] uppercase text-gray-500 text-center mb-6 transition-all duration-300 ${
        isAnimating ? 'opacity-0 transform -translate-y-2' : 'opacity-100 transform translate-y-0'
      }`}>
        Step {currentQ + 1} of {questions.length}
      </p>

      {/* Question */}
      <h2 className={`text-2xl font-light italic text-center text-gray-200 mb-12 leading-relaxed transition-all duration-500 ${
        isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'
      }`}>
        {question.text}
      </h2>

      {/* Options */}
      <div className={`grid grid-cols-2 gap-4 mb-12 transition-all duration-500 ${
        isAnimating ? 'opacity-0 transform translate-y-4' : 'opacity-100 transform translate-y-0'
      }`}>
        {question.options.map((opt, index) => (
          <button
            key={opt.value}
            onClick={() => selectOption(opt.value)}
            onMouseEnter={() => setHoveredOption(opt.value)}
            onMouseLeave={() => setHoveredOption(null)}
            className={`flex flex-col items-start p-5 border text-left transition-all duration-300 transform
              ${selected === opt.value
                ? 'border-white bg-white text-black scale-105 shadow-lg shadow-white/20'
                : hoveredOption === opt.value
                ? 'border-gray-500 text-white bg-gray-900 scale-102'
                : 'border-gray-700 text-gray-400 hover:border-gray-600'
              }`}
            style={{
              transitionDelay: `${index * 50}ms`
            }}
          >
            <span className={`text-2xl mb-3 transition-transform duration-300 ${
              hoveredOption === opt.value ? 'transform scale-110' : ''
            }`}>{opt.emoji}</span>
            <span className="text-xs tracking-wide leading-relaxed">{opt.label}</span>
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={prevQuestion}
          className={`text-xs tracking-[3px] uppercase text-gray-500 hover:text-white transition-all duration-300 transform hover:scale-105
            ${currentQ === 0 ? 'invisible opacity-0' : 'opacity-100'}`}
        >
          ← Back
        </button>

        <div className="flex items-center gap-3">
          {!selected && currentQ < questions.length - 1 && (
            <p className="text-xs text-gray-600 tracking-wide animate-pulse">
              Select an option to continue
            </p>
          )}
          <button
            onClick={nextQuestion}
            disabled={!selected}
            className={`border px-12 py-3 text-xs tracking-[4px] uppercase transition-all duration-300 transform
              ${selected
                ? 'border-white text-white hover:bg-white hover:text-black hover:scale-105 shadow-lg shadow-white/20'
                : 'border-gray-700 text-gray-600 cursor-not-allowed'
              }`}
          >
            {currentQ === questions.length - 1 ? 'Get My Scent' : 'Continue'}
          </button>
        </div>
      </div>

    </div>
  )
}

export default Quiz