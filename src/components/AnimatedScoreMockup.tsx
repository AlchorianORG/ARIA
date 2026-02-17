'use client'
import React from 'react'
import {motion} from 'motion/react'
const AnimatedScoreMockup = () =>  {
    const keywords = ['React', 'TypeScript', 'Node.js', 'AWS', 'Python'];
    
    return (
        <div className="relative">
      {/* Main Card */}
      <motion.div
        className="relative bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-2xl p-8 shadow-2xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
        {/* Score Display */}
        <div className="mb-6">
          <div className="text-neutral-400 text-sm mb-2">ATS Compatibility Score</div>
          <div className="flex items-baseline gap-3">
            <motion.span
              className="text-6xl font-light text-blue-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              >
              72
            </motion.span>
            <span className="text-2xl text-neutral-500">%</span>
          </div>
        </div>

        {/* Keyword Matches */}
        <div className="space-y-3">
          <div className="text-neutral-400 text-sm">Keyword Matches</div>
          <div className="flex flex-wrap gap-2">
            {keywords.map((keyword, i) => (
                <motion.div
                key={keyword}
                className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/30 rounded-lg text-sm text-blue-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                >
                <motion.span
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  >
                  {keyword}
                </motion.span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Connection Lines */}
        {/* <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
          {[...Array(3)].map((_, i) => (
            <motion.line
            key={i}
            x1={`${20 + i * 25}%`}
            y1="60%"
            x2={`${30 + i * 20}%`}
            y2="85%"
            stroke="currentColor"
            strokeWidth="1"
            className="text-blue-400"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 1 + i * 0.2 }}
            />
            ))}
            </svg> */}

        {/* Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-violet-500/20 rounded-2xl blur-xl -z-10" />
      </motion.div>
    </div>
  );
}
export default AnimatedScoreMockup