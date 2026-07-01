import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { fadeInUp } from '../utils/animations'

export default function TestimonialCard({ name, role, content, rating, index = 0 }) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      whileHover={{ y: -5 }}
      className="glass-card p-8 relative"
    >
      <Quote className="w-10 h-10 text-primary-200 dark:text-primary-800 absolute top-6 right-6" />
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 italic">
        &ldquo;{content}&rdquo;
      </p>
      <div>
        <div className="font-bold text-gray-900 dark:text-white">{name}</div>
        <div className="text-sm text-primary-600 dark:text-primary-400">{role}</div>
      </div>
    </motion.div>
  )
}
