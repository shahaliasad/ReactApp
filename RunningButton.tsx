import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const RunningButton: React.FC = () => {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  
  const moveButton = () => {
    // Safety margins to keep button within viewport
    const padding = 50;
    const buttonWidth = 150; // Estimate width
    const buttonHeight = 60; // Estimate height
    
    // Viewport dimensions
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Calculate safe max coordinates
    const maxX = width - buttonWidth - padding;
    const maxY = height - buttonHeight - padding;

    // Generate random position
    const newX = Math.max(padding, Math.random() * maxX);
    const newY = Math.max(padding, Math.random() * maxY);

    setPosition({ x: newX, y: newY });
  };

  return (
    <motion.button
      // Use styles to switch to fixed positioning once moved
      style={
        position
          ? {
              position: 'fixed',
              left: 0,
              top: 0,
              zIndex: 50,
            }
          : {}
      }
      // Animate the transform (x, y) to move the button
      animate={position ? { x: position.x, y: position.y } : {}}
      // Fast spring animation for a "dodging" feel
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      
      // Trigger move on hover
      onMouseEnter={moveButton}
      // Also trigger on touch for mobile devices
      onTouchStart={moveButton}
      // Redundant click handler just in case
      onClick={moveButton}
      
      className={`
        bg-blue-500 hover:bg-blue-600 text-white 
        font-bold py-3 px-8 rounded-full text-xl 
        shadow-md transition-colors whitespace-nowrap
        ${position ? 'cursor-default' : 'cursor-pointer'}
      `}
    >
      {position ? "No 😢" : "No"}
    </motion.button>
  );
};