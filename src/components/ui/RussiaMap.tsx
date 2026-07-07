'use client'

import { useState, useRef, useCallback } from 'react'
// @ts-expect-error — no types for react-simple-maps
import { ComposableMap, Geographies, Geography } from 'react-simple-maps'
import { motion, AnimatePresence } from 'framer-motion'

const GEO_URL = '/russia-regions.json'

/* ── Данные по регионам ── */
const REGION_DATA: Record<string, { projects: number; tier: 'main' | 'active' | 'dnr' }> = {
  'Москва':                        { projects: 42, tier: 'main' },
  'Санкт-Петербург':               { projects: 18, tier: 'main' },
  'Татарстан':                     { projects: 15, tier: 'active' },
  'Свердловская область':          { projects: 12, tier: 'active' },
  'Ростовская область':            { projects: 9,  tier: 'active' },
  'Краснодарский край':            { projects: 7,  tier: 'active' },
  'Новосибирская область':         { projects: 8,  tier: 'active' },
  'Красноярский край':             { projects: 5,  tier: 'active' },
  'Приморский край':               { projects: 3,  tier: 'active' },
  'Московская область':            { projects: 11, tier: 'active' },
  'Нижегородская область':         { projects: 6,  tier: 'active' },
  'Самарская область':             { projects: 5,  tier: 'active' },
  'Башкортостан':                  { projects: 7,  tier: 'active' },
  'Пермский край':                 { projects: 4,  tier: 'active' },
  'Волгоградская область':         { projects: 4,  tier: 'active' },
  'Тюменская область':             { projects: 6,  tier: 'active' },
  'Ставропольский край':           { projects: 3,  tier: 'active' },
  'Иркутская область':             { projects: 4,  tier: 'active' },
  'Донецкая Народная Республика':  { projects: 22, tier: 'dnr' },
  'Луганская Народная Республика': { projects: 18, tier: 'dnr' },
  'Запорожская область':           { projects: 8,  tier: 'dnr' },
  'Херсонская область':            { projects: 6,  tier: 'dnr' },
}

function getDefaultFill(name: string, isSelected: boolean): string {
  if (isSelected) return '#7C4B2A'
  const d = REGION_DATA[name]
  if (!d) return '#EFE6D8'
  if (d.tier === 'main')  return '#C9A84C'
  if (d.tier === 'dnr')   return '#A88930'
  return '#DEC9A8'
}

interface Tooltip { name: string; projects?: number; tier?: string; x: number; y: number }

/* ─────────────────────────────────────────────────────────────────────────
   SVG viewBox соответствует width/height, переданным в ComposableMap.
   CSS override (width: 100%; height: 100%) заставляет SVG заполнять контейнер.
   preserveAspectRatio="xMidYMid meet" (дефолт SVG) — вписывает без обрезки.
───────────────────────────────────────────────────────────────────────── */
// viewBox 1000×650 — пропорция, при которой Россия вписывается без пустот.
// scale=625 подобран так, чтобы Чукотка ≈ y=30px, юг России ≈ y=620px.
// translate=[559,361] — горизонтально центрирует Россию в 1000px-широком SVG.
const MAP_W = 1000
const MAP_H = 650

export default function RussiaMap({ className, onRegionClick }: {
  className?: string
  onRegionClick?: (name: string, data: typeof REGION_DATA[string] | undefined) => void
}) {
  const [tooltip, setTooltip] = useState<Tooltip | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  const pos = useCallback((e: MouseEvent) => {
    const r = wrapRef.current?.getBoundingClientRect()
    return r ? { x: e.clientX - r.left, y: e.clientY - r.top } : { x: 0, y: 0 }
  }, [])

  return (
    /* Обёртка: занимает всё пространство, выданное родителем */
    <div ref={wrapRef} className={`relative select-none overflow-hidden ${className ?? ''}`}>

      {/* ComposableMap рендерит <svg width="940" height="520" viewBox="0 0 940 520">
          CSS перекрывает атрибуты: SVG растягивается на 100% / 100% контейнера  */}
      <ComposableMap
        projection="geoAzimuthalEqualArea"
        projectionConfig={{ rotate: [-100, -57, 0], scale: 625, translate: [559, 361] }}
        width={MAP_W}
        height={MAP_H}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }: { geographies: any[] }) =>
            geographies.map((geo: any) => {
              const name = geo.properties.name as string
              const data = REGION_DATA[name]
              const isSel = selected === name

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onMouseEnter={(e: MouseEvent) =>
                    setTooltip({ name, projects: data?.projects, tier: data?.tier, ...pos(e) })
                  }
                  onMouseMove={(e: MouseEvent) =>
                    setTooltip(prev => prev ? { ...prev, ...pos(e) } : null)
                  }
                  onMouseLeave={() => setTooltip(null)}
                  onClick={() => {
                    const next = isSel ? null : name
                    setSelected(next)
                    if (next) onRegionClick?.(name, data)
                  }}
                  style={{
                    default: {
                      fill: getDefaultFill(name, isSel),
                      stroke: '#C4A882',
                      strokeWidth: 0.38,
                      outline: 'none',
                    },
                    hover: {
                      fill: isSel ? '#5A3320' : '#C9A84C',
                      stroke: '#8B6232',
                      strokeWidth: 0.55,
                      outline: 'none',
                      cursor: 'pointer',
                      filter: 'drop-shadow(0 2px 8px rgba(124,75,42,0.30))',
                    },
                    pressed: {
                      fill: '#7C4B2A',
                      stroke: '#5A3320',
                      strokeWidth: 0.55,
                      outline: 'none',
                    },
                  }}
                />
              )
            })
          }
        </Geographies>
      </ComposableMap>

      {/* Тултип */}
      <AnimatePresence>
        {tooltip && (
          <motion.div
            key="tt"
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className="absolute z-30 pointer-events-none"
            style={{ left: tooltip.x + 14, top: tooltip.y - 14 }}
          >
            <div className="bg-white border border-[#E8D5C0] rounded-xl px-3.5 py-2.5 shadow-card-hover">
              <div className="font-sans text-xs font-semibold text-t1 whitespace-nowrap">{tooltip.name}</div>
              {tooltip.projects ? (
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    tooltip.tier === 'main' ? 'bg-[#7C4B2A]' :
                    tooltip.tier === 'dnr'  ? 'bg-[#C9A84C]' : 'bg-[#A88930]'
                  }`}/>
                  <span className="font-mono text-[9px] text-t3">{tooltip.projects} проектов</span>
                </div>
              ) : (
                <div className="font-mono text-[9px] text-t4 mt-0.5">Нет активных проектов</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Выбранный регион */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-[#E8D5C0] rounded-full px-4 py-1.5 shadow-card z-20"
          >
            <div className="w-2 h-2 rounded-full bg-brown"/>
            <span className="font-mono text-[10px] text-t2 tracking-wide">{selected}</span>
            <button className="ml-1 text-[10px] text-t4 hover:text-t2 transition-colors pointer-events-auto"
              onClick={() => setSelected(null)}>✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
