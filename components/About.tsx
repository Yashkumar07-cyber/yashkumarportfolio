'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: '100+', label: ' GitHub Repositories' },
  { value: '30+', label: 'Projects Shipped' },
  { value: '15+', label: 'Tech Stacks' },
  { value: '∞', label: 'Curiosity' },
  { value: '10+', label: 'Hackathons participated' },
  { value: '5+', label: 'CTF Competitions' },
]

const skills = [
  'Ethical Hacking',
  'Web Development',
  'Python',
  'Network Security',
  'JavaScript / React',
  'Penetration Testing',
  'Kali Linux',
  'Node.js',
  'MongoDB',
  'TypeScript',
  'Burp Suite',
  'Wireshark',
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-28 md:py-40 px-6 sm:px-10 md:px-16 border-t border-smoke"
    >
      {/* Horizontal rule label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 mb-16 max-w-6xl mx-auto"
      >
        <div className="h-px w-12 bg-smoke" />
        <span
          className="text-[10px] tracking-ultra text-lime uppercase"
          style={{ fontFamily: 'var(--font-syne-mono)' }}
        >
          About Me
        </span>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left: text */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold leading-tight tracking-tighter text-snow mb-6"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            A developer who{' '}
            <span
              style={{
                color: 'transparent',
                WebkitTextStroke: '1px rgba(200,245,96,0.5)',
              }}
            >
              thinks
            </span>
            {' '}in security.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-mist leading-relaxed mb-4"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          >
            I'm a Cybersecurity student from India — passionate about ethical hacking, network security, and building clean, secure web applications. I see every project through a security lens.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-mist leading-relaxed mb-4"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          >
            When I'm not pentesting or doing CTF challenges, I'm building health-tech apps, 3D browser games, and open-source tools. I believe technology should solve real problems — like helping patients recover their voice or connecting people with life-saving blood donors.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lime font-mono text-sm tracking-wide"
            style={{ fontFamily: 'var(--font-syne-mono)' }}
          >
            "Hack to learn, learn to secure."
          </motion.p>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {skills.map((s) => (
              <span
                key={s}
                className="px-3 py-1 text-[11px] border border-smoke text-mist hover:border-lime hover:text-lime transition-colors duration-200 cursor-default"
                style={{ fontFamily: 'var(--font-syne-mono)' }}
              >
                {s}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right: stats */}
        <div className="grid grid-cols-2 gap-px bg-smoke">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="bg-carbon p-8 flex flex-col justify-between"
            >
              <span
                className="text-5xl md:text-6xl font-bold text-snow leading-none"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                {stat.value}
              </span>
              <span
                className="text-[10px] tracking-ultra text-mist uppercase mt-4"
                style={{ fontFamily: 'var(--font-syne-mono)' }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}