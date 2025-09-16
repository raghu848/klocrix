'use client'

import { motion } from 'framer-motion'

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

// Client Components for About page
export function AnimatedSection({ children, variants = staggerContainer, viewport = { once: true, margin: "-100px" }, className = "" }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedCard({ children, className = "", ...props }) {
  return (
    <motion.div
      variants={scaleIn}
      className={className}
      whileHover={{ y: -5 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedText({ children, variants = fadeInUp, className = "" }) {
  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  )
}