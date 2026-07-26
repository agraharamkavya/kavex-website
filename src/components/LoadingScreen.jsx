import { motion } from 'framer-motion'
import kIcon from '../assets/kavex-k-icon.png'

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-gray-950"
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 flex items-center justify-center"
        >
          <img
            src={kIcon}
            alt="Kavex"
            className="w-full h-full object-contain dark:brightness-0 dark:invert"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl font-bold gradient-text mb-2">Kavex Infotech</h2>
          <div className="flex gap-1 justify-center">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                className="w-2 h-2 rounded-full bg-primary-500"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
