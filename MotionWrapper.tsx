'use client'

import { motion, MotionProps } from 'framer-motion'
import { ReactNode } from 'react'

interface MotionWrapperProps extends MotionProps {
  children: ReactNode
  className?: string
}

export default function MotionWrapper({ children, ...props }: MotionWrapperProps) {
  return (
    <motion.div {...props}>
      {children}
    </motion.div>
  )
}
