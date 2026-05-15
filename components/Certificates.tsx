'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface Cert {
  id: string
  title: string
  issuer: string
  date: string
  category: string
  accent: string
  accentBg: string
  accentBorder: string
  verifyUrl?: string
  imageSrc?: string   // e.g. "/certs/ceh.jpg"  — leave undefined for placeholder
}

const certs: Cert[] = [
  {
    id: '01',
    title: 'Web Development ',
    issuer: 'IBM (Coursera)',
    date: '2026',
    category: 'Development',
    accent: '#1ce3ed',
    accentBg: 'rgba(33, 200, 215, 0.07)',
    accentBorder: 'rgba(33, 200, 215, 0.3)',
    // verifyUrl: 'https://aspen.eccouncil.org/Verify',
     imageSrc: 'certs/web.jpg',
  },
  {
    id: '02',
    title: 'Programming in C',
    issuer: 'University of Michigan (Coursera)',
    date: '2026',
    category: 'Development',
    accent: '#facc15',
    accentBg: 'rgba(250,204,21,0.07)',
    accentBorder: 'rgba(250,204,21,0.3)',
    imageSrc: 'certs/c.jpg',
  },
  {
    id: '03',
    title: 'Object Oriented Programming in Java',
    issuer: 'IBM (Coursera)',
    date: '2024',
    category: 'Development',
    accent: '#f87171',
    accentBg: 'rgba(248,113,113,0.07)',
    accentBorder: 'rgba(248,113,113,0.3)',
    imageSrc: 'certs/java.jpg',
  },
  {
    id: '04',
    title: 'Foundations Data, Data Everywhere',
    issuer: 'Google (Coursera)',
    date: '2026',
    category: 'Data Science',
    accent: '#60a5fa',
    accentBg: 'rgba(96,165,250,0.07)',
    accentBorder: 'rgba(96,165,250,0.3)',
      imageSrc: 'certs/google.jpg',
  },
]

// ── single card ───────────────────────────────────────────────────────────────
function CertCard({ cert, index }: { cert: Cert; index: number }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col border border-[#1e1e1a] rounded-lg overflow-hidden
                 bg-[rgba(255,255,255,0.02)]
                 hover:border-[rgba(200,245,96,0.3)] hover:-translate-y-1
                 transition-all duration-300"
      style={{
        boxShadow: '0 0 0 transparent',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 40px rgba(200,245,96,0.07)'
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 transparent'
      }}
    >
      {/* accent top bar */}
      <div className="h-0.5 w-full" style={{ background: cert.accent }} />

      {/* image / placeholder */}
      {cert.imageSrc ? (
        <div className="w-full h-40 overflow-hidden border-b border-[#1e1e1a] bg-[#1e1e1a]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cert.imageSrc}
            alt={cert.title}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
          />
        </div>
      ) : (
        <div
          className="w-full h-40 flex items-center justify-center border-b border-[#1e1e1a]"
          style={{ background: 'rgba(200,245,96,0.03)' }}
        >
          <span
            className="text-5xl font-extrabold tracking-tight select-none"
            style={{
              fontFamily: 'var(--font-syne, "Syne", sans-serif)',
              color: 'rgba(200,245,96,0.12)',
            }}
          >
            {cert.id}
          </span>
        </div>
      )}

      {/* body */}
      <div className="flex-1 flex flex-col p-5 gap-2">
        {/* meta row */}
        <div className="flex items-center justify-between mb-1">
          <span
            className="text-[9px] tracking-[0.18em] uppercase px-2 py-0.5 rounded-[3px] border"
            style={{
              fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)',
              color: cert.accent,
              background: cert.accentBg,
              borderColor: cert.accentBorder,
            }}
          >
            {cert.category}
          </span>
          <span
            className="text-[10px] text-[#444440]"
            style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
          >
            {cert.id}
          </span>
        </div>

        {/* title */}
        <h3
          className="text-[18px] font-bold text-[#f5f5f0] leading-[1.3] tracking-[-0.02em]"
          style={{ fontFamily: 'var(--font-syne, "Syne", sans-serif)' }}
        >
          {cert.title}
        </h3>

        {/* issuer + date */}
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className="text-[10px] tracking-[0.1em] uppercase text-[#888880]"
            style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
          >
            {cert.issuer}
          </span>
          <span className="text-[#444440]">·</span>
          <span
            className="text-[10px] text-[#444440]"
            style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
          >
            {cert.date}
          </span>
        </div>

        {/* verify link (spacer pushes it to bottom) */}
        <div className="mt-auto pt-4">
          {cert.verifyUrl ? (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.12em] uppercase
                         text-[#c8f560] hover:text-[#f5f5f0] hover:gap-3 transition-all duration-200"
              style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
            >
              Verify Credential →
            </a>
          ) : (
            <span
              className="text-[9px] tracking-[0.12em] uppercase text-[#444440] italic"
              style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
            >
              — certificate earned
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ── section ───────────────────────────────────────────────────────────────────
export default function Certificates() {
  const headRef    = useRef(null)
  const headInView = useInView(headRef, { once: true, margin: '-80px' })

  return (
    <section id="certificates" className="px-6 sm:px-10 md:px-16 py-28 border-t border-[#1e1e1a]">
      {/* label */}
      <motion.div
        ref={headRef}
        initial={{ opacity: 0 }}
        animate={headInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-6"
      >
        <div className="h-px w-14 bg-[#1e1e1a]" />
        <span
          className="text-[10px] tracking-[0.2em] text-[#c8f560] uppercase"
          style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
        >
          Certifications
        </span>
      </motion.div>

      {/* heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="text-[clamp(40px,6vw,80px)] font-extrabold leading-none tracking-tight text-[#f5f5f0] mb-16"
        style={{ fontFamily: 'var(--font-syne, "Syne", sans-serif)', letterSpacing: '-0.03em' }}
      >
        Credentials.
      </motion.h2>

      {/* grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl">
        {certs.map((cert, i) => (
          <CertCard key={cert.id} cert={cert} index={i} />
        ))}
      </div>
    </section>
  )
}