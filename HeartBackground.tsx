import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface FloatingHeart {
  id: number;
  x: number;
  scale: number;
  duration: number;
  delay: number;
  color: string;
}

const COLORS = ['text-pink-300', 'text-rose-300', 'text-red-300', 'text-pink-200'];

export const HeartBackground: React.FC = () => {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    // Generate static initial hearts
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      scale: 0.5 + Math.random() * 1, // 0.5 to 1.5
      duration: 10 + Math.random() * 20, // 10s to 30s
      delay: Math.random() * -20, // Negative delay to start mid-animation
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className={`absolute bottom-[-50px] ${heart.color}`}
          style={{ left: `${heart.x}%` }}
          animate={{
            y: [0, -window.innerHeight - 100],
            x: [0, (Math.random() - 0.5) * 100], // Slight horizontal drift
            rotate: [0, (Math.random() - 0.5) * 360],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            ease: "linear",
            delay: heart.delay,
          }}
        >
          <Heart 
            fill="currentColor" 
            style={{ 
              width: `${heart.scale * 30}px`, 
              height: `${heart.scale * 30}px`,
              opacity: 0.6 
            }} 
          />
        </motion.div>
      ))}
    </div>
  );
};