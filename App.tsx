import React, { useState } from 'react';
import { HeartBackground } from './components/HeartBackground';
import { ProposalCard } from './components/ProposalCard';
import { SuccessView } from './components/SuccessView';
import { AnimatePresence, motion } from 'framer-motion';

export default function App() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-pink-50 flex items-center justify-center">
      {/* Background Animation */}
      <HeartBackground />

      <div className="z-10 w-full max-w-md px-4">
        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.div
              key="proposal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <ProposalCard onYes={() => setAccepted(true)} />
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <SuccessView />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}