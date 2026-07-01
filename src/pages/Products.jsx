import { motion } from 'framer-motion'
import { ArrowRight, Check, ExternalLink } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { products } from '../data/products'

export default function Products() {
  return (
    <>
      <SEO
        title="Products"
        description="Discover Kavex Infotech's premium products - LiveTraq Store e-commerce platform and LiveTraq CRM dealer management system."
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
              Our Products
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Premium <span className="gradient-text">Products</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Ready-to-deploy platforms built with modern technology, designed to solve real business challenges.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
                className="glass-card overflow-hidden"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 ${i % 2 === 1 ? '' : ''}`}>
                  {/* Image Placeholder */}
                  <div className={`relative aspect-[16/10] lg:aspect-auto ${product.imageColor} ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                      <div className="w-full max-w-sm bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-3 h-3 rounded-full bg-red-400" />
                          <div className="w-3 h-3 rounded-full bg-yellow-400" />
                          <div className="w-3 h-3 rounded-full bg-green-400" />
                        </div>
                        <div className="space-y-3">
                          <div className="h-4 bg-white/20 rounded w-3/4" />
                          <div className="h-4 bg-white/20 rounded w-1/2" />
                          <div className="grid grid-cols-3 gap-2 mt-4">
                            <div className="h-16 bg-white/10 rounded-lg" />
                            <div className="h-16 bg-white/10 rounded-lg" />
                            <div className="h-16 bg-white/10 rounded-lg" />
                          </div>
                          <div className="h-8 bg-white/20 rounded w-full mt-2" />
                        </div>
                      </div>
                      <div className="mt-6 text-white/80 text-sm font-medium">{product.name} Preview</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`p-8 md:p-10 lg:p-12 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <span className="inline-block px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-semibold mb-4">
                      {product.tagline}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                      {product.name}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      {product.description}
                    </p>

                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
                      Features
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {product.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
                      Technology
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {product.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Button to="/contact">
                      View Details
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <SectionHeading
              badge="Custom Products"
              title="Need Something Custom?"
              subtitle="We can build tailored products to meet your unique business requirements."
            />
            <Button to="/contact">
              Discuss Your Project
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}
