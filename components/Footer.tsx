'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const FORMSPREE_ID = 'mzdoywzr'   // ← your Formspree endpoint ID

const socials = [
  { label: 'GitHub',   href: 'https://github.com/Yashkumar07-cyber' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/yash-kumar-kohle' },
]

type FormState = 'idle' | 'loading' | 'success' | 'error'

// ── helpers ──────────────────────────────────────────────────────────────────
function Label({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="text-[9px] tracking-[0.18em] uppercase text-[#444440]"
      style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
    >
      {children}
    </span>
  )
}

function Input({
  type = 'text', name, placeholder, required,
}: {
  type?: string; name: string; placeholder: string; required?: boolean
}) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      required={required}
      className="w-full bg-transparent border-b border-[#1e1e1a] focus:border-[#c8f560]
                 text-[#f5f5f0] text-[13px] py-2.5 outline-none placeholder-[#444440]
                 transition-colors duration-200"
      style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
    />
  )
}

// ── contact form ─────────────────────────────────────────────────────────────
function ContactForm() {
  const [state, setState] = useState<FormState>('idle')
  const ref = useRef<HTMLFormElement>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = {
      name:    (form.elements.namedItem('name')    as HTMLInputElement).value.trim(),
      email:   (form.elements.namedItem('email')   as HTMLInputElement).value.trim(),
      subject: (form.elements.namedItem('subject') as HTMLInputElement).value.trim(),
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim(),
    }
    if (!data.name || !data.email || !data.message) return

    setState('loading')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      setState(res.ok ? 'success' : 'error')
    } catch {
      setState('error')
    }
  }

  function reset() {
    ref.current?.reset()
    setState('idle')
  }

  /* ── success state */
  if (state === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
        <div className="w-14 h-14 rounded-full border border-[#c8f560] flex items-center justify-center text-[#c8f560] text-2xl">
          ✓
        </div>
        <h3
          className="text-2xl font-bold text-[#f5f5f0]"
          style={{ fontFamily: 'var(--font-syne, "Syne", sans-serif)' }}
        >
          Message Sent!
        </h3>
        <p
          className="text-[11px] tracking-[0.08em] text-[#888880]"
          style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
        >
          I&apos;ll get back to you within 24 hours.
        </p>
        <button
          onClick={reset}
          className="mt-2 text-[10px] tracking-[0.12em] uppercase text-[#c8f560]
                     hover:text-[#f5f5f0] transition-colors duration-200 cursor-pointer"
          style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
        >
          Send another →
        </button>
      </div>
    )
  }

  /* ── form */
  return (
    <form ref={ref} onSubmit={handleSubmit} noValidate className="p-7 flex flex-col gap-6">
      {/* name + email row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <Label>Name <span className="text-[#c8f560]">*</span></Label>
          <Input name="name" placeholder="Your name" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label>Email <span className="text-[#c8f560]">*</span></Label>
          <Input type="email" name="email" placeholder="your@email.com" required />
        </div>
      </div>

      {/* subject */}
      <div className="flex flex-col gap-2">
        <Label>Subject</Label>
        <Input name="subject" placeholder="What&apos;s this about?" />
      </div>

      {/* message */}
      <div className="flex flex-col gap-2">
        <Label>Message <span className="text-[#c8f560]">*</span></Label>
        <textarea
          name="message"
          placeholder="Tell me about your project or opportunity…"
          required
          rows={5}
          className="w-full bg-transparent border-b border-[#1e1e1a] focus:border-[#c8f560]
                     text-[#f5f5f0] text-[13px] py-2.5 outline-none placeholder-[#444440]
                     resize-none transition-colors duration-200"
          style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
        />
      </div>

      {/* footer row */}
      <div className="flex items-center justify-between pt-3 border-t border-[#1e1e1a]">
        <span
          className="text-[9px] tracking-[0.1em] text-[#444440]"
          style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
        >
          * Required fields
        </span>

        <button
          type="submit"
          disabled={state === 'loading'}
          className="inline-flex items-center gap-2.5 bg-[#c8f560] text-[#080808]
                     px-6 py-3.5 text-[11px] font-bold tracking-[0.12em] uppercase rounded
                     hover:bg-[#b8e550] hover:-translate-y-0.5 active:translate-y-0
                     disabled:opacity-60 disabled:cursor-not-allowed
                     transition-all duration-200 cursor-pointer"
          style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
        >
          {state === 'loading' ? (
            <>
              Sending
              <span className="w-3.5 h-3.5 border-2 border-[#080808] border-t-transparent rounded-full animate-spin" />
            </>
          ) : (
            <>Send Message <span>→</span></>
          )}
        </button>
      </div>

      {/* error */}
      {state === 'error' && (
        <p
          className="text-[10px] tracking-[0.1em] text-[#ff6b6b]"
          style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
        >
          Something went wrong. Please try again or email me directly.
        </p>
      )}
    </form>
  )
}

// ── main footer ───────────────────────────────────────────────────────────────
export default function Footer() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <footer id="contact" ref={ref} className="relative border-t border-[#1e1e1a] overflow-hidden">

      {/* subtle bg glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #c8f560 0%, transparent 70%)' }}
      />

      <div className="px-6 sm:px-10 md:px-16 py-24 md:py-36 max-w-6xl mx-auto">

        {/* section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="h-px w-14 bg-[#1e1e1a]" />
          <span
            className="text-[10px] tracking-[0.2em] text-[#c8f560] uppercase"
            style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
          >
            Get In Touch
          </span>
        </motion.div>

        {/* two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-16 md:gap-24 items-start">

          {/* ── LEFT: CTA copy ── */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(52px,9vw,100px)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#f5f5f0] mb-6"
              style={{ fontFamily: 'var(--font-syne, "Syne", sans-serif)' }}
            >
              Let&apos;s<br />
              <span className="text-[#c8f560]">Talk.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="text-[15px] leading-[1.7] text-[#888880] mb-8 max-w-[340px]"
            >
              Have a project, opportunity, or just want to say hi?
              Fill the form or reach out directly. I respond within 24 hours.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col gap-5"
            >
              <a
                href="mailto:yashkumarkohle@gmail.com"
                className="inline-flex items-center gap-2.5 bg-[#c8f560] text-[#080808]
                           px-6 py-3.5 text-[11px] font-bold tracking-[0.1em] uppercase rounded
                           hover:bg-[#b8e550] hover:-translate-y-0.5
                           transition-all duration-200 w-fit"
                style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
              >
                yashkumarkohle@gmail.com →
              </a>

              <div className="flex items-center gap-6">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] tracking-[0.12em] uppercase text-[#888880]
                               hover:text-[#c8f560] transition-colors duration-200"
                    style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: form card ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[#1e1e1a] rounded-lg overflow-hidden bg-[rgba(255,255,255,0.02)]"
          >
            {/* form header bar */}
            <div
              className="flex items-center justify-between px-6 py-4
                         border-b border-[#1e1e1a] bg-[rgba(255,255,255,0.02)]"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#c8f560] animate-pulse" />
                <span
                  className="text-[10px] tracking-[0.15em] uppercase text-[#c8f560]"
                  style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
                >
                  Send a Message
                </span>
              </div>
              <span
                className="text-[10px] tracking-[0.1em] text-[#444440]"
                style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
              >
                Response within 24h
              </span>
            </div>

            <ContactForm />
          </motion.div>
        </div>
      </div>

      {/* bottom bar */}
      <div
        className="border-t border-[#1e1e1a] px-6 sm:px-10 md:px-16 py-5
                   flex flex-col sm:flex-row items-center justify-between gap-3"
      >
        <span
          className="text-[10px] tracking-[0.12em] uppercase text-[#444440]"
          style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
        >
          © 2025 Yash Kumar Kohle — All rights reserved
        </span>
        <div className="flex items-center gap-6">
          {[
            { label: 'GitHub',   href: 'https://github.com/Yashkumar07-cyber' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/yash-kumar-kohle' },
            { label: 'Email',    href: 'mailto:yashkumarkohle@gmail.com' },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="text-[10px] tracking-[0.12em] uppercase text-[#444440]
                         hover:text-[#c8f560] transition-colors duration-200"
              style={{ fontFamily: 'var(--font-syne-mono, "Syne Mono", monospace)' }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}