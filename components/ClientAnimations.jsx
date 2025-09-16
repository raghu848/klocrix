'use client'

import { motion, AnimatePresence } from 'framer-motion'

// Animation variants
export const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
}

// Generic client components for animations
export function AnimatedSection({ 
  children, 
  variants = staggerContainer, 
  viewport = { once: true, margin: "-100px" }, 
  className = "",
  initial = "hidden",
  whileInView = "visible"
}) {
  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedCard({ 
  children, 
  className = "", 
  variants = scaleIn,
  whileHover = { y: -5 },
  ...props 
}) {
  return (
    <motion.div
      variants={variants}
      className={className}
      whileHover={whileHover}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedText({ 
  children, 
  variants = fadeInUp, 
  className = "",
  animate = "visible",
  initial = "hidden"
}) {
  return (
    <motion.div 
      variants={variants} 
      className={className}
      initial={initial}
      animate={animate}
    >
      {children}
    </motion.div>
  )
}

export function FilteredGrid({ 
  children, 
  activeFilter, 
  className = "" 
}) {
  return (
    <motion.div
      layout
      className={className}
    >
      <AnimatePresence mode="popLayout">
        {children}
      </AnimatePresence>
    </motion.div>
  )
}