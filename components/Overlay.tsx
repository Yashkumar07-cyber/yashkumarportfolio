'use client'

import { useTransform } from 'framer-motion'
import { motion, MotionValue } from 'framer-motion'

interface OverlayProps {
  scrollYProgress: MotionValue<number>
}

/* Maps a progress range [inStart, inEnd, outStart, outEnd] → opacity 0→1→0 */
function useRangeOpacity(
  progress: MotionValue<number>,
  fadeIn: [number, number],
  fadeOut: [number, number]
) {
  return useTransform(
    progress,
    [fadeIn[0], fadeIn[1], fadeOut[0], fadeOut[1]],
    [0, 1, 1, 0]
  )
}

function useRangeY(
  progress: MotionValue<number>,
  range: [number, number],
  output: [number, number]
) {
  return useTransform(progress, range, output)
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  /* Section 1: 0% → fade in near 0, fade out near 20% */
  const opacity1 = useRangeOpacity(scrollYProgress, [0, 0.04], [0.15, 0.22])
  const y1 = useRangeY(scrollYProgress, [0, 0.22], [0, -60])

  /* Section 2: 25% → 45% - What I do */
  const opacity2 = useRangeOpacity(scrollYProgress, [0.22, 0.3], [0.42, 0.52])
  const y2 = useRangeY(scrollYProgress, [0.22, 0.52], [40, -40])

  /* Section 3: 52% → 72% - The craft */
  const opacity3 = useRangeOpacity(scrollYProgress, [0.52, 0.6], [0.72, 0.82])
  const y3 = useRangeY(scrollYProgress, [0.52, 0.82], [40, -40])

  /* Section 4: 82% → 95% - Skills */
  const opacity4 = useRangeOpacity(scrollYProgress, [0.82, 0.88], [0.92, 0.98])
  const y4 = useRangeY(scrollYProgress, [0.82, 0.98], [30, -20])

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center">
      {/* ─ Section 1: Intro ─ */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Eyebrow */}
        <motion.div
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-px w-12 bg-lime" />
          <span
            className="text-[11px] tracking-ultra text-lime uppercase"
            style={{ fontFamily: 'var(--font-syne-mono)' }}
          >
            Portfolio
          </span>
          <div className="h-px w-12 bg-lime" />
        </motion.div>

        {/* Name */}
        <h1
          className="text-6xl sm:text-8xl md:text-[9rem] font-bold leading-none tracking-tighter text-snow mb-4"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Yash
          <br />
          <span className="shimmer-text">Kumar Kohle</span>
        </h1>

        {/* Role - Updated */}
        <p
          className="text-sm sm:text-base tracking-ultra text-mist uppercase mt-4"
          style={{ fontFamily: 'var(--font-syne-mono)' }}
        >
          Web Developer × Ethical Hacker × Security Architect
        </p>
      </motion.div>

      {/* ─ Section 2: What I Do (Enhanced) ─ */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col justify-center px-8 sm:px-16 md:px-24"
      >
        <div className="max-w-3xl">
          <div
            className="text-[10px] tracking-ultra text-lime uppercase mb-4 flex items-center gap-2"
            style={{ fontFamily: 'var(--font-syne-mono)' }}
          >
            <span className="inline-block w-2 h-2 rounded-full bg-lime animate-pulse"></span>
            What I do
          </div>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-snow mb-6"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            I craft{' '}
            <span
              style={{
                color: 'transparent',
                WebkitTextStroke: '1px rgba(240, 22, 22, 0.8)',
              }}
            >
              secure
            </span>
            <br />
            digital experiences.
          </h2>
          
          {/* Two-column approach description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3
                className="text-xs tracking-ultra text-lime uppercase mb-2"
                style={{ fontFamily: 'var(--font-syne-mono)' }}
              >
                → Frontend Engineering
              </h3>
              <p
                className="text-sm text-mist leading-relaxed"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                Building responsive, performant interfaces with React, TypeScript & modern web technologies. Motion, interactivity, and pixel-perfect design.
              </p>
            </div>
            
            <div>
              <h3
                className="text-xs tracking-ultra text-lime uppercase mb-2"
                style={{ fontFamily: 'var(--font-syne-mono)' }}
              >
                ↳ Security-First Development
              </h3>
              <p
                className="text-sm text-mist leading-relaxed"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                Ethical hacking & vulnerability assessment. Securing applications from concept through production. Penetration testing & secure architecture.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─ Section 3: The Craft (Enhanced) ─ */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col justify-center items-end px-8 sm:px-16 md:px-24"
      >
        <div className="max-w-xl text-right">
          <div
            className="text-[10px] tracking-ultra text-lime uppercase mb-4 flex justify-end items-center gap-2"
            style={{ fontFamily: 'var(--font-syne-mono)' }}
          >
            The craft
            <span className="inline-block w-2 h-2 rounded-full bg-lime animate-pulse"></span>
          </div>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-snow mb-6"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            Where code meets
            <br />
            <span className="shimmer-text">security.</span>
          </h2>
          <p
            className="text-sm text-mist leading-relaxed max-w-sm ml-auto"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          >
            Obsessed with the intersection of beautiful design and bulletproof security. Every pixel, every function, every line of code is built with intention.
          </p>
        </div>
      </motion.div>

      {/* ─ Section 4: Skills (Updated - Left Side Layout) ─ */}
      <motion.div
        style={{ opacity: opacity4, y: y4 }}
        className="absolute inset-0 flex flex-col justify-center items-start px-8 sm:px-16 md:px-24"
      >
        <div className="max-w-2xl">
          <div
            className="text-[10px] tracking-ultra text-lime uppercase mb-6 flex items-center gap-2"
            style={{ fontFamily: 'var(--font-syne-mono)' }}
          >
            <span className="inline-block w-2 h-2 rounded-full bg-lime animate-pulse"></span>
            Tech Stack
          </div>

          {/* Frontend Skills */}
          <div className="mb-8">
            <h3
              className="text-xs tracking-ultra text-cyan-400 uppercase mb-3"
              style={{ fontFamily: 'var(--font-syne-mono)' }}
            >
              Frontend
            </h3>
            <div className="flex gap-3 flex-wrap">
              {['React', 'TypeScript', 'Next.js', 'Framer Motion', 'Three.js'].map((skill) => (
                <span 
                  key={skill} 
                  className="px-3 py-1.5 text-xs bg-cyan-400/10 text-cyan-300 border border-cyan-400/50 rounded-sm hover:bg-cyan-400/20 transition-colors"
                  style={{ fontFamily: 'var(--font-syne-mono)' }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Backend & Security Skills */}
          <div className="mb-8">
            <h3
              className="text-xs tracking-ultra text-red-400 uppercase mb-3"
              style={{ fontFamily: 'var(--font-syne-mono)' }}
            >
              Backend & Security
            </h3>
            <div className="flex gap-3 flex-wrap">
              {['Node.js', 'Express', 'Python', 'Security Audit', 'Penetration Testing'].map((skill) => (
                <span 
                  key={skill} 
                  className="px-3 py-1.5 text-xs bg-red-400/10 text-red-300 border border-red-400/50 rounded-sm hover:bg-red-400/20 transition-colors"
                  style={{ fontFamily: 'var(--font-syne-mono)' }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Other Skills */}
          <div>
            <h3
              className="text-xs tracking-ultra text-lime uppercase mb-3"
              style={{ fontFamily: 'var(--font-syne-mono)' }}
            >
              Specializations
            </h3>
            <div className="flex gap-3 flex-wrap">
              {['Ethical Hacking', 'Web Security', 'Full Stack Dev', 'UI/UX Design'].map((skill) => (
                <span 
                  key={skill} 
                  className="px-3 py-1.5 text-xs bg-lime/10 text-lime border border-lime/50 rounded-sm hover:bg-lime/20 transition-colors"
                  style={{ fontFamily: 'var(--font-syne-mono)' }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}