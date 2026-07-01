import { motion } from 'framer-motion'
import { fadeInUp } from '../utils/animations'

export default function SectionHeading({ badge, title, subtitle, align = 'center', light = false }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`max-w-3xl mb-12 ${alignClass}`}
    >
      {badge && (
        <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-4 ${
          light
            ? 'bg-white/20 text-white'
            : 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
        }`}>
          {badge}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
        light ? 'text-white' : 'text-gray-900 dark:text-white'
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg leading-relaxed ${
          light ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'
        }`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
