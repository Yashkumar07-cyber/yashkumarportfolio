import dynamic from 'next/dynamic'
import Navbar       from '@/components/Navbar'
import Projects     from '@/components/Projects'
import About        from '@/components/About'
import Certificates from '@/components/Certificates'
import Footer       from '@/components/Footer'

// Dynamic import for canvas component (client-only, heavy WebGL)
const ScrollyCanvas = dynamic(() => import('@/components/ScrollyCanvas'), {
  ssr: false,
  loading: () => (
    <div
      style={{ height: '500vh', background: '#080808' }}
      className="relative"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-12 h-12 border border-[#c8f560] border-t-transparent rounded-full animate-spin"
          />
          <span
            className="text-[10px] tracking-[0.2em] uppercase text-[#888880]"
            style={{ fontFamily: 'Syne Mono, monospace' }}
          >
            Loading
          </span>
        </div>
      </div>
    </div>
  ),
})

export default function Home() {
  return (
    <main className="bg-[#080808]">
      <Navbar />

      {/* ── Scrollytelling Hero ── */}
      <ScrollyCanvas />

      {/* ── Selected Work ── */}
      <div id="work">
        <Projects />
      </div>

      {/* ── About ── */}
      <About />

      {/* ── Certificates ── */}
      <Certificates />

      {/* ── Contact + Footer ── */}
      <Footer />
    </main>
  )
}