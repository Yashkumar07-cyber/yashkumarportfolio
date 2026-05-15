'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Work',  href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Certs', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 md:px-16 py-5 transition-all duration-500"
        style={{
          background:    scrolled ? 'rgba(8,8,8,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)'       : 'none',
          borderBottom:  scrolled ? '1px solid #1e1e1a' : '1px solid transparent',
        }}
      >
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div
            className="w-7 h-7 border border-[#c8f560] flex items-center justify-center text-[#c8f560] text-[11px] font-bold
                       group-hover:bg-[#c8f560] group-hover:text-[#080808] transition-all duration-200"
            style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
          >
            YK
          </div>
          <span
            className="hidden sm:block text-[11px] tracking-[0.15em] text-[#d4d0c8] uppercase"
            style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
          >
            Yash Kumar Kohle
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-[11px] tracking-[0.15em] text-[#888880] uppercase
                         hover:text-[#f5f5f0] transition-colors duration-200 group"
              style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#c8f560] group-hover:w-full transition-all duration-300" />
            </a>
          ))}

          <a
            href="#contact"
            className="px-4 py-2 border border-[#c8f560] text-[#c8f560] text-[11px] tracking-[0.12em] uppercase
                       hover:bg-[#c8f560] hover:text-[#080808] transition-all duration-200"
            style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1 z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-px w-6 bg-[#f5f5f0] transition-all duration-300 ${
                i === 0 && menuOpen ? 'rotate-45 translate-y-[10px]'  :
                i === 1 && menuOpen ? 'opacity-0 scale-x-0'           :
                i === 2 && menuOpen ? '-rotate-45 -translate-y-[10px]': ''
              }`}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#080808] flex flex-col items-center justify-center gap-12 md:hidden"
          >
            {/* decorative corner */}
            <div className="absolute top-6 left-6 w-8 h-8 border-l border-t border-[#c8f560] opacity-40" />
            <div className="absolute bottom-6 right-6 w-8 h-8 border-r border-b border-[#c8f560] opacity-40" />

            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl font-extrabold text-[#f5f5f0] tracking-tight leading-none
                           hover:text-[#c8f560] transition-colors duration-200"
                style={{ fontFamily: 'var(--font-syne, "Syne", sans-serif)' }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}

            <motion.a
              href="mailto:yashkumarkohle@gmail.com"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="mt-4 px-6 py-3 bg-[#c8f560] text-[#080808] text-[11px] font-bold tracking-[0.12em] uppercase"
              style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
              onClick={() => setMenuOpen(false)}
            >
              Hire Me →
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}