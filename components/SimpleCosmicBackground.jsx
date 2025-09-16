'use client'

export default function SimpleCosmicBackground() {
  return (
    <div className="fixed inset-0 z-0">
      {/* CSS-based cosmic background as fallback */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface to-background">
        {/* Stars using CSS */}
        <div className="stars absolute inset-0">
          {Array.from({ length: 100 }, (_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-80"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/40 pointer-events-none" />
      
      <style jsx>{`
        .stars div {
          animation: twinkle infinite ease-in-out;
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  )
}