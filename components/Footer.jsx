'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter, 
  Github,
  ArrowUp
} from 'lucide-react'
import { cn } from '../lib/utils'

const footerLinks = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Work', href: '/work' },
    { name: 'Careers', href: '/careers' },
    { name: 'Blog', href: '/blog' },
  ],
  services: [
    { name: 'Custom Software Development', href: '/services#custom-software' },
    { name: 'Data Science & Engineering', href: '/services/data-science' },
    { name: 'Web & Mobile Development', href: '/services#web-mobile' },
    { name: 'ERP Solutions', href: '/services#erp' },
  ],
  support: [
    { name: 'Contact Us', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Support Center', href: '/support' },
  ]
}

const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com/company/klocrix', icon: Linkedin },
  { name: 'Twitter', href: 'https://twitter.com/klocrix', icon: Twitter },
  { name: 'GitHub', href: 'https://github.com/klocrix', icon: Github },
]

const contactInfo = [
  {
    icon: MapPin,
    title: 'Headquarters',
    content: 'Mohali, Punjab, India'
  },
  {
    icon: MapPin,
    title: 'Office',
    content: 'Luton, United Kingdom'
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'hello@klocrix.com',
    href: 'mailto:hello@klocrix.com'
  },
  {
    icon: Phone,
    title: 'Phone',
    content: '+91 98765 43210',
    href: 'tel:+919876543210'
  }
]

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

export default function Footer() {
  return (
    <footer className="relative bg-surface border-t border-gray-800/50">
      {/* Scroll to top button */}
      <motion.button
        className="absolute -top-6 right-8 w-12 h-12 bg-primary hover:bg-indigo-600 rounded-full flex items-center justify-center shadow-lg transition-colors duration-300 cosmic-glow"
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5 text-white" />
      </motion.button>

      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-lg">K</span>
              </div>
              <span className="text-2xl font-bold font-heading cosmic-text">Klocrix</span>
            </Link>
            
            <p className="text-text-secondary mb-6 leading-relaxed">
              Engineering Digital Evolution since 1999. We architect bespoke solutions that transform ambitious companies into market leaders.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-lg flex items-center justify-center transition-colors duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold font-heading mb-6 text-text-primary">
                Company
              </h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-text-secondary hover:text-accent transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold font-heading mb-6 text-text-primary">
                Services
              </h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-text-secondary hover:text-accent transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold font-heading mb-6 text-text-primary">
                Support
              </h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-text-secondary hover:text-accent transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold font-heading mb-6 text-text-primary">
              Contact Info
            </h3>
            <div className="space-y-4">
              {contactInfo.map((contact) => {
                const Icon = contact.icon
                const content = contact.href ? (
                  <a
                    href={contact.href}
                    className="text-text-secondary hover:text-accent transition-colors duration-200"
                  >
                    {contact.content}
                  </a>
                ) : (
                  <span className="text-text-secondary">{contact.content}</span>
                )

                return (
                  <div key={contact.title} className="flex items-start space-x-3">
                    <div className="w-5 h-5 text-accent mt-0.5 flex-shrink-0">
                      <Icon className="w-full h-full" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary mb-1">
                        {contact.title}
                      </div>
                      {content}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800/50 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-text-secondary text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Klocrix Business Solutions Pvt. Ltd. All rights reserved.
            </div>
            <div className="text-text-secondary text-sm">
              <span className="cosmic-text font-medium">Klocrix:</span> Engineering Digital Evolution since 1999.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}