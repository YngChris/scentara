import { useLocation, useNavigate } from 'react-router-dom'

function OrderSuccess() {
  const navigate = useNavigate()
  const location = useLocation()
  const { reference } = location.state || {}

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs tracking-[4px] uppercase text-gray-500 mb-4">
        Order Confirmed
      </p>
      <h1 className="text-4xl font-light tracking-widest uppercase mb-4">
        Thank You
      </h1>
      <div className="w-12 h-px bg-gray-700 mb-6" />
      <p className="text-sm text-gray-400 leading-relaxed max-w-sm mb-2">
        Your order has been placed successfully. We will be in touch shortly.
      </p>
      {reference && (
        <p className="text-xs text-gray-600 mb-8">
          Reference: {reference}
        </p>
      )}
      <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
        <button
          onClick={() => navigate('/collection')}
          className="border border-gray-700 py-3 text-xs tracking-[3px] uppercase text-gray-400 hover:border-white hover:text-white transition"
        >
          Shop More
        </button>
        <button
          onClick={() => navigate('/')}
          className="border border-white py-3 text-xs tracking-[3px] uppercase hover:bg-white hover:text-black transition"
        >
          Home
        </button>
      </div>
    </div>
  )
}

export default OrderSuccess