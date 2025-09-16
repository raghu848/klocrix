'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { cn } from '../lib/utils'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { 
    name: 'Services', 
    href: '/services',
    submenu: [
      { name: 'Custom Software Development', href: '/services#custom-software' },
      { name: 'Data Science & Engineering', href: '/services/data-science' },
      { name: 'Web & Mobile Development', href: '/services#web-mobile' },
      { name: 'ERP Solutions', href: '/services#erp' },
      { name: 'Digital Marketing', href: '/services#digital-marketing' },
      { name: 'AWS Cloud Services', href: '/services#cloud' },
    ]
  },
  { name: 'Our Work', href: '/work' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    setActiveDropdown(null)
  }

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled 
        ? "glass-effect border-b border-gray-800/50" 
        : "bg-transparent"
    )}>
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 text-2xl font-bold font-heading"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-lg">K</span>
            </div>
            <span className="cosmic-text">Klocrix</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item, index) => (
              <div key={item.name} className="relative group">
                {item.submenu ? (
                  <div
                    className="flex items-center space-x-1 cursor-pointer"
                    onClick={() => handleDropdownToggle(index)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "font-medium transition-colors duration-200 hover:text-accent",
                        pathname === item.href || pathname.startsWith(item.href + '/')
                          ? "text-accent"
                          : "text-text-primary"
                      )}
                    >
                      {item.name}
                    </Link>
                    <ChevronDown 
                      className={cn(
                        "w-4 h-4 transition-transform duration-200",
                        activeDropdown === index ? "rotate-180" : ""
                      )}
                    />
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "font-medium transition-colors duration-200 hover:text-accent",
                      pathname === item.href
                        ? "text-accent"
                        : "text-text-primary"
                    )}
                  >
                    {item.name}
                  </Link>
                )}

                {/* Desktop Dropdown */}
                {item.submenu && (
                  <AnimatePresence>
                    {activeDropdown === index && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 mt-2 w-64 glass-effect rounded-lg shadow-xl border border-gray-700/50"
                      >
                        <div className="py-2">
                          {item.submenu.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className="block px-4 py-2 text-sm text-text-secondary hover:text-accent hover:bg-surface/50 transition-colors duration-200"
                              onClick={() => setActiveDropdown(null)}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link href="/contact" className="btn-primary">
              Start Your Project
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-text-primary hover:text-accent transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden glass-effect border-t border-gray-800/50"
            >
              <div className="py-4 space-y-2">
                {navigation.map((item, index) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className={cn(
                          "block px-4 py-2 font-medium transition-colors duration-200",
                          pathname === item.href || pathname.startsWith(item.href + '/')
                            ? "text-accent"
                            : "text-text-primary hover:text-accent"
                        )}
                        onClick={item.submenu ? undefined : closeMobileMenu}
                      >
                        {item.name}
                      </Link>
                      {item.submenu && (
                        <button
                          className="p-2 text-text-secondary hover:text-accent"
                          onClick={() => handleDropdownToggle(index)}
                        >
                          <ChevronDown 
                            className={cn(
                              "w-4 h-4 transition-transform duration-200",
                              activeDropdown === index ? "rotate-180" : ""
                            )}
                          />
                        </button>
                      )}
                    </div>

                    {/* Mobile Submenu */}
                    {item.submenu && activeDropdown === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-surface/30 border-l-2 border-accent/50 ml-4"
                      >
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-2 text-sm text-text-secondary hover:text-accent transition-colors duration-200"
                            onClick={closeMobileMenu}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </div>
                ))}

                {/* Mobile CTA */}
                <div className="px-4 pt-4 border-t border-gray-800/50">
                  <Link 
                    href="/contact" 
                    className="btn-primary w-full text-center block"
                    onClick={closeMobileMenu}
                  >
                    Start Your Project
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}