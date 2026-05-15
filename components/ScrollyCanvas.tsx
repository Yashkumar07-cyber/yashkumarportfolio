'use client'

import { useEffect, useRef, useCallback } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'
import Overlay from './Overlay'

const TOTAL_FRAMES = 120
const FRAME_PATH = (i: number) =>
  `/sequence/frame_${String(i).padStart(3, '0')}_delay-0.066s.png`

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const currentFrameRef = useRef(0)
  const rafRef = useRef<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  /* ─── Draw a single frame with cover logic ─── */
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current
    const img = imagesRef.current[index]
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width: cw, height: ch } = canvas
    const { naturalWidth: iw, naturalHeight: ih } = img

    const scale = Math.max(cw / iw, ch / ih)
    const sw = iw * scale
    const sh = ih * scale
    const sx = (cw - sw) / 2
    const sy = (ch - sh) / 2

    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, sx, sy, sw, sh)
  }, [])

  /* ─── Resize handler — retina-aware ─── */
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    const ctx = canvas.getContext('2d')
    if (ctx) ctx.scale(dpr, dpr)
    canvas.style.width = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`
    drawFrame(currentFrameRef.current)
  }, [drawFrame])

  /* ─── Preload all frames ─── */
  useEffect(() => {
    const images: HTMLImageElement[] = []
    let loaded = 0

    const onLoad = () => {
      loaded++
      if (loaded === TOTAL_FRAMES) {
        drawFrame(0)
      }
    }

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = FRAME_PATH(i)
      img.onload = onLoad
      images.push(img)
    }
    imagesRef.current = images
  }, [drawFrame])

  /* ─── Set up canvas size + resize listener ─── */
  useEffect(() => {
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [handleResize])

  /* ─── Scroll → frame ─── */
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const rawIndex = Math.round(latest * (TOTAL_FRAMES - 1))
    const newIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, rawIndex))

    if (newIndex === currentFrameRef.current) return
    currentFrameRef.current = newIndex

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => drawFrame(newIndex))
  })

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: '500vh' }}
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0"
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            imageRendering: 'auto',
          }}
        />

        {/* Vignette overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 40%, rgba(8,8,8,0.6) 100%)',
          }}
        />

        {/* Bottom gradient fade into void */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent, #080808)',
          }}
        />

        {/* Overlay text */}
        <Overlay scrollYProgress={scrollYProgress} />

        {/* Scroll cue */}
        <ScrollCue scrollYProgress={scrollYProgress} />
      </div>
    </div>
  )
}

/* ─── Animated scroll cue ─── */
function ScrollCue({ scrollYProgress }: { scrollYProgress: any }) {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
      <span
        className="font-mono text-[10px] tracking-ultra text-mist uppercase"
        style={{ fontFamily: 'var(--font-syne-mono)' }}
      >
        scroll
      </span>
      <div className="w-px h-12 bg-gradient-to-b from-lime to-transparent animate-bounce" />
    </div>
  )
}
