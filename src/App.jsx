import { useState, useEffect } from 'react';
import './App.css'; // We'll move styles here

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isLoaded, setIsLoaded] = useState(false);
  const [prevTimeLeft, setPrevTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-01-25T00:00:00');
    
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate - now;
      
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        
        const newTimeLeft = { days, hours, minutes, seconds };
        
        // Update previous time left with current values before updating current
        setTimeLeft(prevTime => {
          setPrevTimeLeft(prevTime);
          return newTimeLeft;
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    
    // Graceful load animation
    setTimeout(() => setIsLoaded(true), 300);
    
    return () => clearInterval(timer);
  }, []); // Remove timeLeft from dependency array

  const TimeCard = ({ value, label, hasChanged }) => (
    <div className="group relative">
      <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-700 border border-rose-100/50 hover:bg-white/90 transform hover:-translate-y-1">
        <div className={`text-3xl md:text-4xl font-light text-rose-900 mb-3 transition-all duration-500 ${
          hasChanged ? 'animate-pulse scale-110' : ''
        }`} style={{ fontFamily: 'Georgia, serif' }}>
          {String(value).padStart(2, '0')}
        </div>
        <div className="text-xs md:text-sm text-rose-600/80 uppercase tracking-widest font-medium">
          {label}
        </div>
      </div>
      
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-rose-200/20 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl transform scale-110"></div>
    </div>
  );

  const FloatingHeart = ({ delay, size = "text-2xl", opacity = "opacity-30" }) => (
    <div 
      className={`absolute ${size} ${opacity} text-rose-300 animate-float`}
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${4 + Math.random() * 2}s`
      }}
    >
      ♡
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <FloatingHeart 
            key={i} 
            delay={i * 0.8} 
            size={i % 3 === 0 ? "text-3xl" : "text-xl"}
            opacity={i % 2 === 0 ? "opacity-20" : "opacity-10"}
          />
        ))}
      </div>

      {/* Soft ambient circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-rose-200/20 rounded-full blur-3xl animate-slow-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-pink-200/15 rounded-full blur-3xl animate-slow-pulse animate-delay-2s"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-rose-100/25 rounded-full blur-2xl animate-slow-pulse animate-delay-4s"></div>
      </div>

      <div className={`relative z-10 max-w-5xl mx-auto text-center transform transition-all duration-1000 ${
        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}>
        
        {/* Header Section */}
        <div className="mb-16">
          <div className="mb-8">
            <div className="relative inline-block">
              <h1 className="text-5xl md:text-7xl font-light text-rose-800 mb-6" style={{ fontFamily: 'Georgia, serif' }}>
                Vishnu
              </h1>
              <div className="absolute -top-4 -right-4 text-rose-300 text-2xl animate-spin-slow">✧</div>
            </div>
            
            <div className="flex items-center justify-center mb-6 group">
              <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent flex-1 max-w-24 group-hover:max-w-32 transition-all duration-700"></div>
              <span className="text-xl md:text-2xl text-rose-600 mx-8 font-light italic tracking-wide">
                and
              </span>
              <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent flex-1 max-w-24 group-hover:max-w-32 transition-all duration-700"></div>
            </div>
            
            <div className="relative inline-block">
              <h1 className="text-5xl md:text-7xl font-light text-rose-800" style={{ fontFamily: 'Georgia, serif' }}>
                Sillu
              </h1>
              <div className="absolute -top-4 -left-4 text-rose-300 text-2xl animate-spin-slow animate-delay-1s">✧</div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-rose-700 text-lg md:text-xl font-light italic">
              our hearts become one
            </div>
            <div className="text-rose-500 text-base md:text-lg font-light tracking-wide">
              January 25th, 2026
            </div>
          </div>
        </div>

        {/* Countdown Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-16">
          <TimeCard 
            value={timeLeft.days} 
            label="Days" 
            hasChanged={prevTimeLeft.days !== timeLeft.days}
          />
          <TimeCard 
            value={timeLeft.hours} 
            label="Hours" 
            hasChanged={prevTimeLeft.hours !== timeLeft.hours}
          />
          <TimeCard 
            value={timeLeft.minutes} 
            label="Minutes" 
            hasChanged={prevTimeLeft.minutes !== timeLeft.minutes}
          />
          <TimeCard 
            value={timeLeft.seconds} 
            label="Seconds" 
            hasChanged={prevTimeLeft.seconds !== timeLeft.seconds}
          />
        </div>

        {/* Central heart with gentle animation */}
        <div className="mb-16 flex justify-center">
          <div className="relative">
            <div className="text-4xl text-rose-400 animate-gentle-beat cursor-pointer hover:text-rose-500 transition-colors duration-300">
              ♡
            </div>
            <div className="absolute inset-0 text-4xl text-rose-200 animate-gentle-beat animate-delay-500ms">
              ♡
            </div>
          </div>
        </div>

        {/* Message Section */}
        <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-lg border border-white/50 hover:bg-white/70 transition-all duration-500">
          <div className="text-rose-800 text-lg md:text-xl leading-relaxed font-light mb-8" style={{ fontFamily: 'Georgia, serif' }}>
            "May your love story be as timeless as the stars and as beautiful as this moment. 
            Wishing you both a lifetime filled with joy, laughter, and endless love."
          </div>
          
          <div className="border-t border-rose-200/50 pt-6">
            <div className="text-rose-600 text-base md:text-lg font-light italic">
              With warmest wishes,
            </div>
            <div className="text-rose-800 font-medium text-xl md:text-2xl mt-2 tracking-wide">
              RD1, IOSS
            </div>
          </div>
        </div>

        {/* Elegant decorative elements */}
        <div className="mt-8 flex justify-center items-center space-x-6 text-rose-400/60">
          {['✧', '♡', '✧'].map((symbol, index) => (
            <span 
              key={index}
              className={`text-xl md:text-2xl hover:text-rose-400 transition-all duration-300 cursor-pointer hover:scale-125 animate-gentle-float animate-delay-${index * 500}ms`}
            >
              {symbol}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
