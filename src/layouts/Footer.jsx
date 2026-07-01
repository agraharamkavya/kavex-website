import { Link } from 'react-router-dom'
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react'
import { officeInfo } from '../data/contact'
import kavexLogoLight from '../assets/kavex-logo-light.png'

const quickLinks = [
  { name: 'About', path: '/about' },
  { name: 'Solutions', path: '/solutions' },
  { name: 'Products', path: '/products' },
  { name: 'Contact', path: '/contact' },
]

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link to="/" className="inline-block mb-6">
              <img
                src={kavexLogoLight}
                alt="Kavex Infotech"
                className="h-14 sm:h-16 w-auto max-w-[260px] object-contain"
              />
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6">
              Transforming ideas into powerful digital solutions. Your trusted technology partner for web, mobile, and enterprise software.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Solutions</h3>
            <ul className="space-y-3">
              <li><Link to="/solutions" className="text-gray-400 hover:text-primary-400 transition-colors">Web Development</Link></li>
              <li><Link to="/solutions" className="text-gray-400 hover:text-primary-400 transition-colors">E-Commerce</Link></li>
              <li><Link to="/solutions" className="text-gray-400 hover:text-primary-400 transition-colors">App Development</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-primary-400 transition-colors">LiveTraq Store</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-primary-400 transition-colors">LiveTraq CRM</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <a href={`mailto:${officeInfo.email}`} className="text-gray-400 hover:text-primary-400 transition-colors">
                  {officeInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">{officeInfo.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">{officeInfo.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          &copy; 2026 Kavex Infotech Pvt Ltd. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
