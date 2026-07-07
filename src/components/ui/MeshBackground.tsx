'use client'

import { useEffect, useRef } from 'react'

interface Orb {
  relX: number
  relY: number
  relR: number
  hue: number
  sat: number
  opacity: number
  phaseX: number
  phaseY: number
  speedX: number
  speedY: number
  ampX: number
  ampY: number
}

const ORBS: Orb[] = [
  { relX:0.18, relY:0.22, relR:0.60, hue:218, sat:90, opacity:0.30, phaseX:0.0, phaseY:0.5, speedX:0.00038, speedY:0.00030, ampX:0.22, ampY:0.18 },
  { relX:0.82, relY:0.28, relR:0.55, hue:198, sat:85, opacity:0.25, phaseX:1.3, phaseY:2.1, speedX:0.00048, speedY:0.00042, ampX:0.18, ampY:0.22 },
  { relX:0.52, relY:0.72, relR:0.65, hue:265, sat:75, opacity:0.20, phaseX:2.6, phaseY:0.9, speedX:0.00032, speedY:0.00055, ampX:0.20, ampY:0.16 },
  { relX:0.72, relY:0.58, relR:0.48, hue:182, sat:80, opacity:0.22, phaseX:3.9, phaseY:0.6, speedX:0.00058, speedY:0.00035, ampX:0.16, ampY:0.24 },
  { relX:0.25, relY:0.62, relR:0.50, hue:238, sat:78, opacity:0.22, phaseX:0.8, phaseY:3.3, speedX:0.00042, speedY:0.00060, ampX:0.24, ampY:0.14 },
  { relX:0.60, relY:0.15, relR:0.42, hue:188, sat:82, opacity:0.18, phaseX:2.1, phaseY:1.6, speedX:0.00052, speedY:0.00038, ampX:0.14, ampY:0.20 },
  { relX:0.38, relY:0.42, relR:0.45, hue:210, sat:88, opacity:0.16, phaseX:4.2, phaseY:2.8, speedX:0.00036, speedY:0.00044, ampX:0.20, ampY:0.18 },
]

export default function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf: number
    let t = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width  = canvas.offsetWidth  * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight

      // Base gradient
      const bg = ctx.createLinearGradient(0, 0, w, h)
      bg.addColorStop(0,   '#F2F6FF')
      bg.addColorStop(0.35,'#EBF1FF')
      bg.addColorStop(0.7, '#F0F5FF')
      bg.addColorStop(1,   '#F4F7FB')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      // Orbs
      ctx.save()
      for (const orb of ORBS) {
        const x = (orb.relX + orb.ampX * Math.sin(t * orb.speedX + orb.phaseX)) * w
        const y = (orb.relY + orb.ampY * Math.cos(t * orb.speedY + orb.phaseY)) * h
        const r = orb.relR * Math.min(w, h) * 0.95

        // Hue slowly shifts over time for iridescence
        const dynamicHue = orb.hue + 18 * Math.sin(t * 0.00025 + orb.phaseX)

        const grd = ctx.createRadialGradient(x, y, 0, x, y, r)
        grd.addColorStop(0,   `hsla(${dynamicHue}, ${orb.sat}%, 72%, ${orb.opacity})`)
        grd.addColorStop(0.35,`hsla(${dynamicHue + 15}, ${orb.sat - 5}%, 80%, ${orb.opacity * 0.75})`)
        grd.addColorStop(0.7, `hsla(${dynamicHue + 30}, ${orb.sat - 15}%, 88%, ${orb.opacity * 0.35})`)
        grd.addColorStop(1,   `hsla(${dynamicHue}, ${orb.sat}%, 95%, 0)`)

        ctx.fillStyle = grd
        ctx.fillRect(0, 0, w, h)
      }
      ctx.restore()

      // Shimmer highlights — small bright orbs that pulse
      const shimmerCount = 6
      for (let i = 0; i < shimmerCount; i++) {
        const sx = (0.15 + 0.7 * (i / shimmerCount)) * w + 40 * Math.sin(t * 0.0006 + i * 1.1)
        const sy = (0.15 + 0.65 * ((i * 1.618) % 1)) * h + 30 * Math.cos(t * 0.0007 + i * 0.9)
        const sr = 80 + 40 * Math.sin(t * 0.001 + i * 2.3)
        const sa = 0.06 + 0.04 * Math.sin(t * 0.0015 + i * 1.7)

        const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr)
        sg.addColorStop(0,   `rgba(255,255,255,${sa})`)
        sg.addColorStop(0.5, `rgba(255,255,255,${sa * 0.4})`)
        sg.addColorStop(1,   'rgba(255,255,255,0)')

        ctx.fillStyle = sg
        ctx.fillRect(0, 0, w, h)
      }

      t++
      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  )
}
