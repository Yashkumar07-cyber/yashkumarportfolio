'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: '11+', label: 'GitHub Repos' },
  { value: '6+', label: 'Projects Shipped' },
  { value: '5+', label: 'Tech Stacks' },
  { value: '∞', label: 'Curiosity' },
]

const skills = [
  'Ethical Hacking', 'Web Development', 'Python',
  'Network Security', 'JavaScript / React', 'Penetration Testing',
  'Kali Linux', 'Node.js', 'MongoDB',
]

const projects = [
  {
    id: '01',
    title: 'BloodConnect',
    category: 'Health Tech · Full Stack',
    description:
      'Emergency blood donor finder app — locate verified donors by blood group & GPS in real-time. Interactive Leaflet map, Socket.io alerts, JWT auth with role-based access.',
    tags: ['React 18', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind', 'Leaflet'],
    year: '2025',
    accent: '#ff6b6b',
    href: 'https://github.com/Yashkumar07-cyber/blood-donor',
  },
  {
    id: '02',
    title: 'Quack Jump 🦆',
    category: 'Health Tech · Game Dev',
    description:
      'Browser-based voice therapy game for Parkinson\'s & vocal cord disorder patients. Speak louder → duck jumps farther. Real-time Web Audio API biofeedback.',
    tags: ['HTML5 Canvas', 'Web Audio API', 'Vanilla JS'],
    year: '2025',
    accent: '#f5c842',
    href: 'https://github.com/Yashkumar07-cyber/Quack_Jump',
  },
  {
    id: '03',
    title: 'Crisis Shield',
    category: 'Hackathon · Web App',
    description:
      'Crisis response and emergency management web app built for rapid deployment and real-world scenarios.',
    tags: ['JavaScript', 'Web App', 'Hackathon'],
    year: '2025',
    accent: '#c8f560',
    href: 'https://github.com/Yashkumar07-cyber/crisis-shield-HACKTHON',
  },
  {
    id: '04',
    title: 'Minecraft Clone',
    category: 'Game Dev · 3D',
    description:
      'Fan-made browser 3D voxel game inspired by Minecraft, built entirely in HTML & JavaScript. Runs in-browser, no install needed.',
    tags: ['HTML5', 'Three.js', 'JavaScript'],
    year: '2025',
    accent: '#a78bfa',
    href: 'https://github.com/Yashkumar07-cyber/minecraft-clone--game',
  },
  {
    id: '05',
    title: 'Edu Platform',
    category: 'Ed Tech · Frontend',
    description:
      'Educational web platform project — clean frontend built with HTML/CSS for delivering structured learning content.',
    tags: ['HTML', 'CSS', 'Frontend'],
    year: '2025',
    accent: '#00d4ff',
    href: 'https://github.com/Yashkumar07-cyber/edu',
  },
]

export default function Projects() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section className="relative bg-void px-6 sm:px-10 md:px-16 py-28 md:py-40">
      {/* Section header */}
      <div ref={headerRef} className="mb-20 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="h-px flex-1 bg-smoke max-w-[60px]" />
          <span
            className="text-[10px] tracking-ultra text-lime uppercase"
            style={{ fontFamily: 'var(--font-syne-mono)' }}
          >
            Selected Work
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold leading-none tracking-tighter"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          The Work.
        </motion.h2>
      </div>

      {/* Projects grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-20 flex justify-center"
      >
        
        <a
          href="#contact"
          className="group relative inline-flex items-center gap-3 px-8 py-4 border border-wire text-silk text-sm tracking-widest uppercase overflow-hidden transition-colors duration-300 hover:text-void hover:border-lime"
          style={{ fontFamily: 'var(--font-syne-mono)' }}
        >
          <span className="absolute inset-0 bg-lime translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          <span className="relative">Let&apos;s build something</span>
          <span className="relative">→</span>
        </a>
      </motion.div>
    </section>
  )
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0]
  index: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="glass-card group block rounded-none p-7 md:p-8 relative overflow-hidden cursor-pointer"
        style={{ textDecoration: 'none' }}
      >
        {/* Top row */}
        <div className="flex justify-between items-start mb-8">
          <span
            className="text-[11px] tracking-ultra text-wire"
            style={{ fontFamily: 'var(--font-syne-mono)' }}
          >
            {project.id}
          </span>
          <span
            className="text-[10px] tracking-widest text-mist uppercase"
            style={{ fontFamily: 'var(--font-syne-mono)' }}
          >
            {project.year}
          </span>
        </div>

        {/* Category */}
        <div
          className="text-[10px] tracking-ultra uppercase mb-3 transition-colors duration-300"
          style={{
            fontFamily: 'var(--font-syne-mono)',
            color: project.accent,
          }}
        >
          {project.category}
        </div>

        {/* Title */}
        <h3
          className="text-3xl md:text-4xl font-bold text-snow mb-4 leading-tight tracking-tight group-hover:text-snow transition-colors"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          className="text-sm text-mist leading-relaxed mb-6"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="tag-pill"
              style={{ borderColor: `${project.accent}30`, color: project.accent }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Arrow */}
        <div
          className="absolute bottom-8 right-8 text-wire group-hover:text-lime transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-lg"
        >
          ↗
        </div>

        {/* Glow accent line */}
        <div
          className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
          style={{ background: project.accent }}
        />
      </a>
    </motion.div>
  )
}