import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

function Cart() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart()
  const [isLoaded, setIsLoaded] = useState(false)
  const [hoveredItem, setHoveredItem] = useState(null)
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  function handleCheckout() {
    if (!user) {
      navigate('/login')
      return
    }
    if (cart.length === 0) return

    setIsCheckingOut(true)

    const handler = window.PaystackPop.setup({
      key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
      email: 'customer@email.com',
      amount: total * 100,
      currency: 'GHS',
      callback: function (response) {
        clearCart()
        setIsCheckingOut(false)
        navigate('/order-success', { state: { reference: response.reference } })
      },
      onClose: function () {
        setIsCheckingOut(false)
        console.log('Payment closed')
      },
    })
    handler.openIframe()
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <p className={`text-xs tracking-[4px] uppercase text-gray-500 mb-4 transition-all duration-1000 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4'
        }`}>
          Your Cart
        </p>
        <h1 className={`text-3xl font-light tracking-widest uppercase mb-4 transition-all duration-1000 delay-300 ${
          isLoaded ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-95'
        }`}>
          Your cart is empty
        </h1>
        <div className={`w-12 h-px bg-gray-700 mb-8 transition-all duration-1000 delay-500 ${
          isLoaded ? 'opacity-100 transform scaleX-100' : 'opacity-0 transform scaleX-0'
        }`} />
        <button
          onClick={() => navigate('/collection')}
          className={`border border-white px-12 py-4 text-xs tracking-[4px] uppercase hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-white/20 transition-all duration-1000 delay-700 ${
            isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
          }`}
        >
          Browse Collection
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white px-8 py-10 max-w-2xl mx-auto">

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
          Your Cart
        </p>
        <h1 className="text-4xl font-light tracking-widest uppercase">
          Your Order
        </h1>
      </div>

      <div className={`border-t border-gray-800 mb-8 transition-all duration-1000 delay-500 ${
        isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
      }`}>
        {cart.map((item, index) => (
          <div
            key={item.id}
            className={`flex items-center justify-between py-6 border-b border-gray-800 transition-all duration-300 hover:bg-gray-900/30 ${
              hoveredItem === item.id ? 'bg-gray-900/50' : ''
            }`}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
            style={{
              animationDelay: `${index * 100}ms`,
              animation: isLoaded ? 'slideIn 0.5s ease-out forwards' : ''
            }}
          >
            <div className="flex-1">
              <h2 className="text-sm tracking-widest uppercase font-light mb-1 transition-colors duration-300">
                {item.name}
              </h2>
              <p className="text-xs italic text-gray-500">{item.family}</p>
              <p className="text-xs text-gray-600 mt-1">{item.size} Eau de Parfum</p>
            </div>

            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-3 border px-3 py-1 transition-all duration-300 ${
                hoveredItem === item.id ? 'border-white bg-white/10' : 'border-gray-700'
              }`}>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-125 text-lg"
                >
                  −
                </button>
                <span className="text-sm w-4 text-center font-light">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-125 text-lg"
                >
                  +
                </button>
              </div>

              <p className="text-sm font-light w-24 text-right transition-colors duration-300">
                GH₵ {(item.price * item.quantity).toFixed(2)}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                className={`text-xs tracking-widest transition-all duration-300 transform ${
                  hoveredItem === item.id ? 'text-red-400 hover:text-red-300 scale-110' : 'text-gray-600 hover:text-white'
                }`}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className={`flex justify-between items-center mb-8 py-4 border-t border-gray-800 transition-all duration-1000 delay-700 ${
        isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
      }`}>
        <p className="text-xs tracking-[3px] uppercase text-gray-400">Total</p>
        <p className="text-2xl font-light">GH₵ {total.toFixed(2)}</p>
      </div>

      <button
        onClick={handleCheckout}
        disabled={isCheckingOut}
        className={`w-full py-4 text-xs tracking-[4px] uppercase transition-all duration-300 transform mb-4 ${
          isCheckingOut
            ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
            : 'bg-white text-black hover:bg-gray-200 hover:scale-105 hover:shadow-lg hover:shadow-white/20'
        } transition-all duration-1000 delay-900 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}
      >
        {isCheckingOut ? 'Processing...' : 'Proceed to Payment'}
      </button>

      <button
        onClick={() => navigate('/collection')}
        className={`w-full border border-gray-700 py-4 text-xs tracking-[3px] uppercase text-gray-400 hover:border-white hover:text-white transition-all duration-300 transform hover:scale-105 transition-all duration-1000 delay-1100 ${
          isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
        }`}
      >
        Continue Shopping
      </button>

    </div>
  )
}

export default Cart