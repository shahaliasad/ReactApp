import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, PartyPopper } from 'lucide-react';

export const SuccessView: React.FC = () => {
  return (
    <div className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border-4 border-rose-200 text-center relative overflow-hidden max-w-lg mx-auto">
      
      {/* Background bursts */}
      <motion.div 
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="w-full h-full relative">
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute left-1/2 top-1/2 text-rose-400"
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{ 
                        scale: [0, 1.5, 0], 
                        x: (Math.random() - 0.5) * 500,
                        y: (Math.random() - 0.5) * 500,
                        rotate: Math.random() * 360
                    }}
                    transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        repeatDelay: Math.random() * 2,
                        ease: "easeOut"
                    }}
                >
                    <Heart fill="currentColor" size={24} />
                </motion.div>
            ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
        className="mb-6 inline-block bg-rose-100 p-6 rounded-full"
      >
        <PartyPopper size={64} className="text-rose-600" />
      </motion.div>

      <motion.h1 
        className="font-cursive text-6xl text-rose-600 mb-4"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        She said YES!
      </motion.h1>

      <motion.p 
        className="text-gray-700 text-xl font-medium mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        I promise to make you the happiest person in the world. ❤️
      </motion.p>

      <div className="flex justify-center gap-4 text-rose-500">
        <Sparkles className="animate-pulse" />
        <Heart fill="currentColor" className="animate-bounce" />
        <Sparkles className="animate-pulse" />
      </div>

       <motion.div
            className="mt-8 p-4 bg-rose-50 rounded-xl text-rose-800 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
        >
            Date: {new Date().toLocaleDateString()}
        </motion.div>
    </div>
  );
};