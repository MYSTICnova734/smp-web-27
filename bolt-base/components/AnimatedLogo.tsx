'use client'

import { motion } from 'framer-motion'

export default function AnimatedLogo({ size = 60 }: { size?: number }) {
  return (
    <motion.div
      className="flex items-center space-x-2"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        className="relative"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div 
          className="rounded-full border-4 border-saffron bg-gradient-to-br from-saffron via-white to-green shadow-lg"
          style={{ width: size, height: size }}
        >
          <div className="w-full h-full rounded-full flex items-center justify-center">
            <motion.span 
              className="text-black font-bold text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              S
            </motion.span>
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <h1 className="text-2xl font-bold text-black">Samarpana</h1>
        <p className="text-sm text-gray-600">For Our Heroes</p>
      </motion.div>
    </motion.div>
  )
}