import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue, animate } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useState } from 'react'
import { navLinks } from '../data/home'
import { useScrollPosition } from '../hooks/useScrollPosition'
import { useTheme } from '../hooks/useTheme'
import kavexLogo from '../assets/kavex-logo.png'
import kavexLogoLight from '../assets/kavex-logo-light.png'

const logoSizes =
  'h-[6rem] sm:h-[6.75rem] md:h-[8rem] lg:h-[8.5rem] w-auto max-w-[380px] sm:max-w-[440px] md:max-w-[500px] lg:max-w-[560px] object-contain object-left'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { isScrolled } = useScrollPosition()
  const { isDark, toggleTheme } = useTheme()
  const location = useLocation()

  const { scrollY } = useScroll()
  const smoothScroll = useSpring(scrollY, { stiffness: 90, damping: 24, mass: 0.65 })
  const hoverBoost = useMotionValue(1)

  const scrollLogoScale = useTransform(smoothScroll, [0, 80, 320], [0.88, 0.96, 1.05])
  const logoScale = useTransform([scrollLogoScale, hoverBoost], ([s, h]) => s * h)
  const logoY = useTransform(smoothScroll, [0, 320], [-4, 6])
  const logoOpacity = useTransform(smoothScroll, [0, 320], [0.94, 1])
  const headerPadding = useTransform(smoothScroll, [0, 320], [22, 40])
  const navScale = useTransform(smoothScroll, [0, 320], [0.9, 1])
  const headerShadow = useTransform(smoothScroll, [0, 120, 280], [0, 0.35, 1])

  const handleLogoHoverStart = () => {
    animate(hoverBoost, 2.15, { type: 'spring', stiffness: 260, damping: 18 })
  }

  const handleLogoHoverEnd = () => {
    animate(hoverBoost, 1, { type: 'spring', stiffness: 260, damping: 20 })
  }

  return (
    <motion.header
      style={{ paddingTop: headerPadding, paddingBottom: headerPadding }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        isScrolled
          ? 'glass shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl"
        style={{ opacity: headerShadow }}
        aria-hidden="true"
      />

      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 relative" aria-label="Main navigation">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center shrink-0 z-10" aria-label="Kavex Infotech Home">
            <motion.div
              style={{ scale: logoScale, y: logoY, opacity: logoOpacity }}
              onHoverStart={handleLogoHoverStart}
              onHoverEnd={handleLogoHoverEnd}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="origin-left cursor-pointer"
            >
              <img
                src={kavexLogo}
                alt="Kavex Infotech"
                className={`${logoSizes} dark:hidden`}
              />
              <img
                src={kavexLogoLight}
                alt="Kavex Infotech"
                className={`hidden ${logoSizes} dark:block`}
              />
            </motion.div>
          </Link>

          <motion.div
            style={{ scale: navScale }}
            className="hidden lg:flex items-center gap-1 origin-center"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-300 ${
                  location.pathname === link.path
                    ? 'text-primary-600 dark:text-primary-400'
                    : 'text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 gradient-bg rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </motion.div>

          <motion.div
            style={{ scale: navScale }}
            className="flex items-center gap-3 origin-right z-10"
          >
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-xl gradient-bg text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary-500/30 transition-shadow duration-300"
              >
                Get Started
              </Link>
            </motion.div>

            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="lg:hidden p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </motion.div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.98 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="lg:hidden overflow-hidden relative z-10"
            >
              <div className="py-4 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        location.pathname === link.path
                          ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                >
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 mt-2 rounded-xl gradient-bg text-white text-sm font-semibold text-center"
                  >
                    Get Started
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
