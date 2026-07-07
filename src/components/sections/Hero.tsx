'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight, ChevronDown } from 'lucide-react'

const GOLD2 = '#A88930'
const CX = 778
const CY = 450
const DOTS = [0, 72, 144, 216, 288].map(deg => {
  const r = (deg * Math.PI) / 180
  return { x: CX + 340 * Math.cos(r), y: CY + 340 * Math.sin(r) }
})
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

export default function Hero() {
  const curtainRef = useRef<HTMLDivElement>(null)
  const ringsRef   = useRef<SVGSVGElement>(null)
  const arcRef     = useRef<SVGCircleElement>(null)
  const tagRef     = useRef<HTMLDivElement>(null)
  const h1Ref      = useRef<HTMLHeadingElement>(null)
  const subRef     = useRef<HTMLDivElement>(null)
  const ctaRef     = useRef<HTMLDivElement>(null)
  const statsRef   = useRef<HTMLDivElement>(null)
  const scrollRef  = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const curtain = curtainRef.current
    const rings   = ringsRef.current
    const arc     = arcRef.current
    const tag     = tagRef.current
    const h1      = h1Ref.current
    const sub     = subRef.current
    const cta     = ctaRef.current
    const stats   = statsRef.current
    const scroll  = scrollRef.current

    // Initial states (curtain covers all — no flash)
    gsap.set(curtain, { scaleX: 1, transformOrigin: 'left' })
    gsap.set([tag, h1, sub, cta, stats, scroll], { opacity: 0, y: 22 })
    gsap.set(rings, { opacity: 0 })
    if (arc) gsap.set(arc, { strokeDashoffset: 2136 })

    const tl = gsap.timeline({ delay: 0.08 })

    // Шторка уходит влево
    tl.to(curtain, { scaleX: 0, duration: 1.1, ease: 'power3.inOut' }, 0)
    tl.set(curtain, { display: 'none' }, 1.15)

    // Кольца проявляются
    tl.to(rings, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.4)

    // Дуга прорисовывается
    if (arc) {
      tl.to(arc, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out' }, 0.55)
    }

    // Каскад контента
    tl.to(tag,   { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 0.90)
    tl.to(h1,    { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 1.05)
    tl.to(sub,   { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 1.35)
    tl.to(cta,   { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 1.55)
    tl.to([stats, scroll], { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 1.75)

    return () => { tl.kill() }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FDFBF7]">

      {/* ── Curtain ── */}
      <div
        ref={curtainRef}
        className="absolute inset-0 z-30 pointer-events-none"
        style={{
          background: 'linear-gradient(105deg, #EDE2CF 0%, #F4EDE0 60%, #E2D4BB 100%)',
          transformOrigin: 'left',
        }}
      />

      {/* ── Layer 2: Dot grid ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle, #D4C3A3 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        opacity: 0.6,
      }}/>

      {/* ── Layer 3: Gold blob top-right ── */}
      <div className="absolute z-[2] pointer-events-none animate-blob-gold" style={{
        width: '55vw', height: '55vw', top: '-15%', right: '-12%',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,146,42,0.13) 0%, rgba(200,146,42,0.04) 50%, transparent 70%)',
        filter: 'blur(40px)', opacity: 0.6,
      }}/>

      {/* ── Layer 3: Brown blob bottom-left ── */}
      <div className="absolute z-[2] pointer-events-none animate-blob-brown" style={{
        width: '40vw', height: '40vw', bottom: '-10%', left: '-8%',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,94,60,0.10) 0%, rgba(139,94,60,0.03) 50%, transparent 70%)',
        filter: 'blur(50px)', opacity: 0.45,
      }}/>

      {/* ── Layer 4: Giant letters НСП ── */}
      <div className="absolute z-[3] pointer-events-none select-none" style={{
        left: '-4vw', top: '50%', transform: 'translateY(-54%)',
        fontFamily: 'var(--font-cormorant), Georgia, serif',
        fontSize: '68vw', fontWeight: 700,
        color: '#5C3D1E', opacity: 0.12, lineHeight: 0.88,
      }}>Н</div>
      <div className="absolute z-[3] pointer-events-none select-none" style={{
        left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-cormorant), Georgia, serif',
        fontSize: '52vw', fontWeight: 700,
        color: '#9E6E1A', opacity: 0.10, lineHeight: 0.88,
      }}>С</div>
      <div className="absolute z-[3] pointer-events-none select-none" style={{
        right: '-6vw', bottom: '5%',
        fontFamily: 'var(--font-cormorant), Georgia, serif',
        fontSize: '42vw', fontWeight: 700,
        color: '#9E6E1A', opacity: 0.09, lineHeight: 0.88,
      }}>П</div>

      {/* ── Layer 5: SVG rings ── */}
      <svg
        ref={ringsRef}
        className="absolute inset-0 z-[4] pointer-events-none w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Нечётные кольца — по часовой 60s */}
        <g className="ring-cw">
          <circle cx={CX} cy={CY} r="340" fill="none" stroke="rgba(200,146,42,0.12)" strokeWidth="0.8"/>
          <line x1={CX-360} y1={CY} x2={CX+360} y2={CY} stroke="rgba(200,146,42,0.07)" strokeWidth="0.5"/>
          <line x1={CX} y1={CY-360} x2={CX} y2={CY+360} stroke="rgba(200,146,42,0.07)" strokeWidth="0.5"/>
          {DOTS.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r="2.5" fill="rgba(200,146,42,0.32)"/>
          ))}
        </g>
        <circle className="ring-cw" cx={CX} cy={CY} r="230"
          fill="none" stroke="rgba(200,146,42,0.16)" strokeWidth="0.6" strokeDasharray="8 6"/>
        <circle className="ring-cw" cx={CX} cy={CY} r="90"
          fill="none" stroke="rgba(200,146,42,0.20)" strokeWidth="1.0"/>

        {/* Чётные кольца — против часовой 45s */}
        <circle className="ring-ccw" cx={CX} cy={CY} r="290"
          fill="none" stroke="rgba(139,94,60,0.10)" strokeWidth="1.2"/>
        <circle className="ring-ccw" cx={CX} cy={CY} r="170"
          fill="none" stroke="rgba(139,94,60,0.15)" strokeWidth="1.5"/>

        {/* Золотая дуга — GSAP управляет strokeDashoffset */}
        <circle
          ref={arcRef}
          cx={CX} cy={CY} r="340"
          fill="none" stroke="rgba(200,146,42,0.28)" strokeWidth="1.5"
          strokeDasharray="2136" strokeDashoffset="2136"
          style={{ transform: `rotate(-90deg)`, transformOrigin: `${CX}px ${CY}px` }}
        />
      </svg>

      {/* ── Layer 6: Grain texture ── */}
      <div className="fixed inset-0 z-[9998] pointer-events-none" style={{
        backgroundImage: GRAIN, backgroundSize: '180px 180px', opacity: 0.025,
      }}/>

      {/* ── Overlay ── */}
      <div className="absolute inset-0 z-[5] pointer-events-none" style={{
        background: 'radial-gradient(ellipse 75% 70% at 50% 50%, rgba(253,251,247,0.88) 0%, rgba(253,251,247,0.60) 45%, rgba(253,251,247,0.20) 70%, transparent 100%)',
      }}/>
      <div className="absolute inset-0 z-[5] pointer-events-none" style={{
        background: 'linear-gradient(to top, rgba(15,10,5,0.38) 0%, transparent 42%)',
      }}/>
      <div className="absolute inset-0 z-[6] pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(124,75,42,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(124,75,42,0.05) 1px,transparent 1px)',
        backgroundSize: '40px 40px',
      }}/>

      {/* ── Content ── */}
      <div className="relative z-[7] pointer-events-none w-full max-w-3xl px-8 md:px-14 pt-28 pb-20 text-center flex flex-col items-center">

        <div ref={tagRef} className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[#E8D5C0] shadow-card">
          <span className="w-2 h-2 rounded-full bg-jade" style={{ boxShadow: '0 0 0 4px rgba(29,175,117,0.20)' }}/>
          <span className="font-mono text-[10px] text-t2 tracking-[0.2em] uppercase">
            Ассоциация строительной отрасли · с 2010 года
          </span>
        </div>

        <h1 ref={h1Ref}
          className="font-display text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.88] tracking-wide uppercase mb-5">
          <span className="text-t1">АССОЦИАЦИЯ</span><br/>
          <span className="text-gradient">«НСП»</span>
        </h1>

        <div ref={subRef}>
          <p className="font-sora text-t1 text-[clamp(1.05rem,2.2vw,1.55rem)] font-light leading-snug mb-4">
            Мы объединяем строительную отрасль России.
          </p>
          <p className="font-sora text-t2 text-[clamp(0.875rem,1.35vw,1rem)] font-light leading-relaxed mb-9 max-w-lg mx-auto">
            Координация участников рынка, юридическая защита и финансовая верификация
            контрактов. Работаем по{' '}
            <span className="font-medium" style={{ color: GOLD2 }}>44-ФЗ</span> и{' '}
            <span className="font-medium" style={{ color: GOLD2 }}>223-ФЗ</span>.
          </p>
        </div>

        <div ref={ctaRef} className="flex flex-col items-center gap-3 pointer-events-auto">
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#contact" className="btn-primary font-sora text-sm uppercase tracking-widest">
              Стать участником <ArrowRight size={15}/>
            </a>
            <a href="#about"
              className="font-sora font-semibold text-sm uppercase tracking-widest bg-white/90 text-t1 border border-[#E8D5C0] px-7 py-3.5 md:px-9 md:py-4 rounded-lg hover:bg-white hover:border-[#D4BAA0] transition-all active:scale-[0.97] shadow-card backdrop-blur-sm">
              Узнать о нас
            </a>
          </div>
          <p className="font-mono text-[10px] tracking-widest uppercase mt-4"
            style={{ color: 'rgba(139,107,90,0.60)' }}>
            14 лет на рынке &nbsp;·&nbsp; 500+ участников &nbsp;·&nbsp; 10 млрд+ контрактов
          </p>
        </div>
      </div>

      {/* Stats */}
      <div ref={statsRef}
        className="absolute bottom-0 right-0 z-[7] hidden lg:flex flex-col items-end gap-5 px-14 pb-16 pointer-events-none">
        {[['14+','лет на рынке'],['500+','участников'],['10 млрд+','контрактов']].map(([v,l]) => (
          <div key={l} className="text-right">
            <div className="font-display text-4xl leading-none text-gradient">{v}</div>
            <div className="font-mono text-[9px] text-t3 uppercase tracking-widest mt-0.5">{l}</div>
          </div>
        ))}
      </div>

      {/* Scroll cue */}
      <a ref={scrollRef} href="#stats"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-[7] flex flex-col items-center gap-1.5 pointer-events-auto"
        style={{ color: 'rgba(139,107,90,0.55)' }}>
        <span className="font-mono text-[9px] tracking-[0.35em] uppercase">Scroll</span>
        <ChevronDown size={13} className="animate-bounce"/>
      </a>
    </section>
  )
}
