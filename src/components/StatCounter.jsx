import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useCounter } from '../hooks/useCounter'
import { useInView } from '../hooks/useScrollPosition'
import { scaleIn } from '../utils/animations'

export default function StatCounter({ value, suffix = '', label }) {
  const [ref, isInView] = useInView(0.3)
  const [count, setIsActive] = useCounter(value, 2000)

  useEffect(() => {
    if (isInView) setIsActive(true)
  }, [isInView, setIsActive])

  return (
    <motion.div
      ref={ref}
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  )
}
