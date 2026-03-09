'use client'
import { motion } from "motion/react";

import React from 'react'

const ATSLoader = () => {
  return (
     <div className="flex items-center justify-center min-h-screen bg-transparent">
      <div className="relative flex flex-col items-center">
        {/* Glow effect background */}
        <div className="absolute inset-0 blur-3xl opacity-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-500 rounded-full" />
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-48 h-48 bg-violet-500 rounded-full" />
        </div>

        {/* Main loader container */}
        <div className="relative bg-neutral-900/50 backdrop-blur-sm rounded-2xl p-12 border border-neutral-800/50">
          <svg
            width="200"
            height="240"
            viewBox="0 0 200 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative z-10"
          >
            {/* Document outline */}
            <motion.path
              d="M50 20 L130 20 L160 50 L160 220 L50 220 Z"
              stroke="url(#docGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            
            {/* Folded corner */}
            <motion.path
              d="M130 20 L130 50 L160 50"
              stroke="url(#docGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            />

            {/* Text lines being scanned */}
            {[70, 90, 110, 130, 150, 170, 190].map((y, index) => (
              <g key={y}>
                {/* Static line */}
                <motion.line
                  x1="70"
                  y1={y}
                  x2={index % 2 === 0 ? "140" : "120"}
                  y2={y}
                  stroke="#525252"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
                />
                
                {/* Scanning highlight overlay */}
                <motion.line
                  x1="70"
                  y1={y}
                  x2={index % 2 === 0 ? "140" : "120"}
                  y2={y}
                  stroke="url(#scanGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ 
                    pathLength: [0, 1, 1, 0],
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    delay: index * 0.15,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                    ease: "easeInOut"
                  }}
                />
              </g>
            ))}

            {/* Scanning beam */}
            <motion.rect
              x="68"
              y="60"
              width="4"
              height="150"
              fill="url(#beamGradient)"
              initial={{ y: 60, opacity: 0 }}
              animate={{ 
                y: [60, 200, 60],
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Gradient definitions */}
            <defs>
              <linearGradient id="docGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
              </linearGradient>
              
              <linearGradient id="scanGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
              
              <linearGradient id="beamGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>

              {/* Glow filter */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
          </svg>
        </div>

        {/* Loading text */}
        <motion.p
          className="mt-6 text-neutral-300 text-sm font-light tracking-wide"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Analyzing resume compatibility…
          It May take a minute
        </motion.p>

        {/* Subtle pulsing dots */}
        <motion.div
          className="flex gap-1.5 mt-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="w-1.5 h-1.5 rounded-full bg-blue-500"
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1, 0.8]
              }}
              transition={{
                duration: 1.5,
                delay: index * 0.2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default ATSLoader