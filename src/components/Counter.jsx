import React, { useState, useEffect } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleIncrement = () => {
    setIsAnimating(true)
    setCount(prev => prev + 1)
    setTimeout(() => setIsAnimating(false), 200)
  }

  const handleDecrement = () => {
    setIsAnimating(true)
    setCount(prev => prev - 1)
    setTimeout(() => setIsAnimating(false), 200)
  }

  const handleReset = () => {
    setIsAnimating(true)
    setCount(0)
    setTimeout(() => setIsAnimating(false), 200)
  }

  return (
    <div className="flex flex-col items-center space-y-6 sm:space-y-8">
      {/* Counter Display */}
      <div className="relative">
        <div className="bg-cyber-blue border-2 border-neon-cyan p-6 sm:p-8 md:p-12 rounded-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-cyan/5 to-transparent animate-pulse"></div>
          <div className={`text-4xl sm:text-6xl md:text-8xl font-bold text-center font-mono transition-all duration-200 ${
            isAnimating ? 'scale-110 text-neon-pink' : 'text-neon-cyan'
          } animate-glow`}>
            {count.toString().padStart(3, '0')}
          </div>
          <div className="absolute top-2 left-2 w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
          <div className="absolute top-2 right-2 w-2 h-2 bg-neon-pink rounded-full animate-pulse"></div>
        </div>
        <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-neon-pink to-neon-cyan rounded-lg opacity-20 blur animate-glow"></div>
      </div>

      {/* Control Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full max-w-md">
        <button
          onClick={handleDecrement}
          className="retro-button border-neon-pink text-neon-pink hover:text-white hover:border-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-lg sm:text-xl transition-all duration-300 hover:scale-105 active:scale-95 flex-1"
        >
          <span className="relative z-10">[ - ]</span>
        </button>
        
        <button
          onClick={handleReset}
          className="retro-button border-neon-green text-neon-green hover:text-white hover:border-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-bold text-sm sm:text-base transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <span className="relative z-10">RESET</span>
        </button>
        
        <button
          onClick={handleIncrement}
          className="retro-button border-neon-cyan text-neon-cyan hover:text-white hover:border-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-lg sm:text-xl transition-all duration-300 hover:scale-105 active:scale-95 flex-1"
        >
          <span className="relative z-10">[ + ]</span>
        </button>
      </div>

      {/* Status Display */}
      <div className="text-center space-y-2">
        <div className="text-xs sm:text-sm text-neon-green">
          &gt; VALUE: {count} &lt;
        </div>
        <div className="text-xs text-neon-pink opacity-60">
          {count > 0 ? 'POSITIVE_RANGE' : count < 0 ? 'NEGATIVE_RANGE' : 'ZERO_STATE'}
        </div>
      </div>
    </div>
  )
}

export default Counter