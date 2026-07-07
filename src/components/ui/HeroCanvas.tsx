'use client'

import { useEffect, useRef } from 'react'

interface Orb { relX:number; relY:number; relR:number; h:number; sat:number; op:number; px:number; py:number; sx:number; sy:number; ax:number; ay:number }

const ORBS: Orb[] = [
  { relX:.18, relY:.22, relR:.58, h:32,  sat:72, op:.28, px:0.0, py:0.5, sx:.00038, sy:.00030, ax:.22, ay:.18 },
  { relX:.82, relY:.28, relR:.52, h:42,  sat:68, op:.22, px:1.3, py:2.1, sx:.00048, sy:.00042, ax:.18, ay:.22 },
  { relX:.52, relY:.72, relR:.62, h:48,  sat:65, op:.18, px:2.6, py:0.9, sx:.00032, sy:.00055, ax:.20, ay:.16 },
  { relX:.72, relY:.58, relR:.46, h:26,  sat:60, op:.20, px:3.9, py:0.6, sx:.00058, sy:.00035, ax:.16, ay:.24 },
  { relX:.25, relY:.62, relR:.48, h:38,  sat:70, op:.20, px:0.8, py:3.3, sx:.00042, sy:.00060, ax:.24, ay:.14 },
  { relX:.60, relY:.15, relR:.40, h:44,  sat:66, op:.16, px:2.1, py:1.6, sx:.00052, sy:.00038, ax:.14, ay:.20 },
  { relX:.38, relY:.42, relR:.44, h:36,  sat:74, op:.14, px:4.2, py:2.8, sx:.00036, sy:.00044, ax:.20, ay:.18 },
]

export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let raf = 0, t = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width  = canvas.offsetWidth  * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const draw = () => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight

      /* Warm cream base */
      const bg = ctx.createLinearGradient(0, 0, w, h)
      bg.addColorStop(0,   '#FAF7F2')
      bg.addColorStop(.35, '#F7F0E6')
      bg.addColorStop(.7,  '#FAF3E8')
      bg.addColorStop(1,   '#FAF7F2')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      for (const o of ORBS) {
        const x = (o.relX + o.ax * Math.sin(t * o.sx + o.px)) * w
        const y = (o.relY + o.ay * Math.cos(t * o.sy + o.py)) * h
        const r = o.relR * Math.min(w, h)
        const dh = o.h + 10 * Math.sin(t * .00022 + o.px)
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0,   `hsla(${dh},${o.sat}%,72%,${o.op})`)
        g.addColorStop(.4,  `hsla(${dh+8},${o.sat-8}%,82%,${o.op*.7})`)
        g.addColorStop(.75, `hsla(${dh+16},${o.sat-18}%,90%,${o.op*.3})`)
        g.addColorStop(1,   `hsla(${dh},${o.sat}%,96%,0)`)
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }

      /* Warm shimmer highlights */
      for (let i = 0; i < 5; i++) {
        const sx = (.1 + .8*(i/5))*w + 50*Math.sin(t*.0005+i*1.1)
        const sy = (.1 + .7*((i*1.618)%1))*h + 35*Math.cos(t*.0006+i*.9)
        const sr = 90 + 45*Math.sin(t*.0009+i*2.2)
        const sa = .04 + .03*Math.sin(t*.0014+i*1.6)
        const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr)
        sg.addColorStop(0, `rgba(255,248,230,${sa})`)
        sg.addColorStop(.5,`rgba(255,248,230,${sa*.4})`)
        sg.addColorStop(1,  'rgba(255,248,230,0)')
        ctx.fillStyle = sg
        ctx.fillRect(0, 0, w, h)
      }

      t++
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden />
}
