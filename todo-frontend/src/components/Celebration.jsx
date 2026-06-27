import React, { useState, useEffect } from 'react';

const BALLOON_COLORS = [
  'bg-pink-400/90 border-pink-500 shadow-pink-300/40 text-pink-700',
  'bg-violet-400/90 border-violet-500 shadow-violet-300/40 text-violet-700',
  'bg-blue-400/90 border-blue-500 shadow-blue-300/40 text-blue-700',
  'bg-emerald-400/90 border-emerald-500 shadow-emerald-300/40 text-emerald-700',
  'bg-amber-400/90 border-amber-500 shadow-amber-300/40 text-amber-700',
  'bg-red-400/90 border-red-500 shadow-red-300/40 text-red-700',
];

const Celebration = ({ trigger }) => {
  const [balloons, setBalloons] = useState([]);

  useEffect(() => {
    if (!trigger) return;

    // Generate random balloons rising from the bottom
    const count = 10;
    const batchId = Date.now();
    const newBalloons = Array.from({ length: count }).map((_, index) => {
      const id = `${batchId}-${index}`;
      const left = Math.random() * 80 + 10; // 10% to 90%
      const size = Math.random() * 20 + 36; // 36px to 56px
      const duration = Math.random() * 1.2 + 2.4; // 2.4s to 3.6s
      const delay = Math.random() * 0.3; // Staggered entry
      const color = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
      const popped = false;

      return { id, left, size, duration, delay, color, popped };
    });

    setBalloons((prev) => [...prev, ...newBalloons]);

    // Cleanup balloons that have floated off-screen after 4s
    const timeout = setTimeout(() => {
      const cutOff = Date.now() - 4000;
      setBalloons((prev) => prev.filter((b) => {
        const timestamp = parseInt(b.id.split('-')[0]);
        return timestamp > cutOff;
      }));
    }, 4000);

    return () => clearTimeout(timeout);
  }, [trigger]);

  const handlePop = (id) => {
    setBalloons((prev) =>
      prev.map((b) => {
        if (b.id === id) {
          return { ...b, popped: true, poppedAtHeight: Math.random() * 40 + 20 }; // save pop height
        }
        return b;
      })
    );
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {balloons.map((b) => {
        if (b.popped) {
          // Render a particle pop effect
          const particleColor = b.color.split(' ')[0];
          return (
            <div
              key={b.id}
              className="absolute"
              style={{
                left: `${b.left}%`,
                bottom: `${b.poppedAtHeight || 50}%`,
              }}
            >
              {/* Generate 8 burst particles */}
              {Array.from({ length: 8 }).map((_, idx) => {
                const angle = (idx * Math.PI) / 4;
                const distance = 45 + Math.random() * 25;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                return (
                  <span
                    key={idx}
                    className={`absolute h-2.5 w-2.5 rounded-full ${particleColor} border border-white/20 animate-particle`}
                    style={{
                      '--x': `${x}px`,
                      '--y': `${y}px`,
                    }}
                  />
                );
              })}
            </div>
          );
        }

        return (
          <div
            key={b.id}
            onClick={() => handlePop(b.id)}
            className={`pointer-events-auto absolute cursor-pointer rounded-full border shadow-md transition-transform hover:scale-105 active:scale-95 animate-float-balloon ${b.color}`}
            style={{
              left: `${b.left}%`,
              width: `${b.size}px`,
              height: `${b.size * 1.2}px`,
              '--duration': `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          >
            {/* Balloon String & Tie Knot */}
            <div 
              className="absolute bottom-[-4px] left-1/2 h-0 w-0 -translate-x-1/2 border-x-[4px] border-b-[5px] border-x-transparent" 
              style={{ borderBottomColor: 'currentColor' }}
            />
            <div className="absolute bottom-[-20px] left-1/2 h-4 w-0.5 -translate-x-1/2 bg-[#37352f]/15" />
          </div>
        );
      })}
    </div>
  );
};

export default Celebration;
