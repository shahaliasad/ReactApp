import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { RunningButton } from './RunningButton';

interface ProposalCardProps {
  onYes: () => void;
}

export const ProposalCard: React.FC<ProposalCardProps> = ({ onYes }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/50 text-center relative overflow-visible">
      
      {/* Decorative top icon */}
      <motion.div 
        className="absolute -top-8 left-1/2 transform -translate-x-1/2"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="bg-rose-500 p-4 rounded-full shadow-lg">
          <Heart className="w-8 h-8 text-white" fill="currentColor" />
        </div>
      </motion.div>

      <div className="mt-6 mb-8">
        <h1 className="font-cursive text-6xl text-rose-600 mb-4 drop-shadow-sm">
          Will you marry me?
        </h1>
        <p className="text-rose-400 text-lg font-semibold">
          You are my everything... <span className="text-2xl">🌹</span>
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 min-h-[100px] relative">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onYes}
          className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-10 rounded-full text-xl shadow-lg shadow-rose-500/30 transition-colors z-20"
        >
          Yes! 💖
        </motion.button>
        
        {/* The button that runs away */}
        <RunningButton />
      </div>

      <div className="mt-8 text-sm text-gray-400 italic">
        (Only one right answer)
      </div>
    </div>
  );
};