import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { DynamicIcon } from '../components/DynamicIcon'
import { solutions } from '../data/solutions'
import { fadeInUp } from '../utils/animations'

export default function Solutions() {
  return (
    <>
      <SEO
        title="Solutions"
        description="Explore Kavex Infotech's digital solutions - web development, e-commerce, and mobile app development services."
      />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-semibold tracking-wide uppercase mb-6">
              Our Solutions
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Digital Solutions for <span className="gradient-text">Every Business</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              From stunning websites to powerful mobile apps and complete e-commerce platforms, we deliver solutions that drive results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Cards */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {solutions.map((solution, i) => (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  i % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${solution.color} flex items-center justify-center mb-6`}>
                    <DynamicIcon name={solution.icon} className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    {solution.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 text-lg">
                    {solution.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {solution.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-primary-600 dark:text-primary-400" />
                        </div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button to="/contact">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>

                <motion.div
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02 }}
                  className={`relative rounded-3xl overflow-hidden aspect-[4/3] ${i % 2 === 1 ? 'lg:order-1' : ''}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-90`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <DynamicIcon name={solution.icon} className="w-32 h-32 text-white/20" />
                  </div>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_50%)]" />
                  <div className="absolute bottom-6 left-6 right-6 glass p-4 rounded-xl">
                    <div className="text-white font-semibold">{solution.title}</div>
                    <div className="text-white/70 text-sm">{solution.features.length} features included</div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Get Started"
            title="Need a Custom Solution?"
            subtitle="We can tailor any of our services to meet your specific business requirements. Contact us for a free consultation."
          />
          <div className="text-center">
            <Button to="/contact">
              Contact Us Today
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
