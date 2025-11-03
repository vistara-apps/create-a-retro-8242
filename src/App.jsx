import React, { useState, useEffect } from 'react'
import Counter from './components/Counter'
import Background from './components/Background'

function App() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-cyber-dark text-neon-cyan overflow-hidden relative crt-effect">
      <Background />
      <div className="scanline"></div>
      
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 sm:p-8">
        <div className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold text-center mb-8 sm:mb-12 animate-glow text-neon-cyan">
            CYBER COUNTER
          </h1>
          <div className="text-xs sm:text-sm text-center mb-6 sm:mb-8 text-neon-pink animate-flicker">
            &gt; RETRO_FUTURISTIC_INTERFACE_v2.1 &lt;
          </div>
          
          <Counter />
          
          <div className="text-center mt-8 sm:mt-12 text-xs sm:text-sm text-neon-green opacity-60">
            [ SYSTEM_STATUS: OPERATIONAL ]
          </div>
        </div>
      </div>
    </div>
  )
}

export default App