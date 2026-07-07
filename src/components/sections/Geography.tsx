'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import RussiaMap from '@/components/ui/RussiaMap'

const cities = [
  { name: 'Москва',          type: 'main',  region: 'Центр',          projects: 42 },
  { name: 'Санкт-Петербург', type: 'main',  region: 'Северо-Запад',   projects: 18 },
  { name: 'Казань',          type: 'major', region: 'Поволжье',       projects: 15 },
  { name: 'Екатеринбург',    type: 'major', region: 'Урал',           projects: 12 },
  { name: 'Новосибирск',     type: 'major', region: 'Сибирь',         projects: 8  },
  { name: 'Ростов-на-Дону',  type: 'major', region: 'Юг России',      projects: 9  },
  { name: 'Краснодар',       type: 'major', region: 'Юг России',      projects: 7  },
  { name: 'Красноярск',      type: 'major', region: 'Сибирь',         projects: 5  },
  { name: 'Владивосток',     type: 'major', region: 'Дальний Восток', projects: 3  },
  { name: 'Донецк',          type: 'dnr',   region: 'ДНР',            projects: 22 },
  { name: 'Луганск',         type: 'dnr',   region: 'ЛНР',            projects: 18 },
]

const colorOf = (t: string) =>
  t === 'main' ? '#7C4B2A' : t === 'dnr' ? '#C9A84C' : '#A88930'

export default function Geography() {
  const [hov, setHov] = useState<string | null>(null)

  return (
    <section id="geography" className="py-20 bg-page">
      <div className="max-w-7xl mx-auto px-6">

        {/* ── Заголовок + легенда ── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: .6 }}
          >
            <SectionLabel>География</SectionLabel>
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,4rem)] leading-[0.93] text-t1 mt-3">
              МАСШТАБ<br /><span className="text-gradient">ПРИСУТСТВИЯ</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: .2, duration: .5 }}
            className="flex flex-col gap-2 shrink-0"
          >
            {[
              ['#7C4B2A', 'Ключевые центры'],
              ['#A88930', 'Региональное присутствие'],
              ['#C9A84C', 'ДНР / ЛНР — восстановление'],
            ].map(([c, l]) => (
              <div key={l} className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: c }}/>
                <span className="font-mono text-[11px] text-t3">{l}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Карточка с картой ── */}
        <motion.div
          initial={{ opacity: 0, scale: .97 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: .7, delay: .1 }}
          className="rounded-2xl border border-[#E8D5C0] shadow-card overflow-hidden bg-white"
        >
          {/* Топбар */}
          <div className="px-5 py-2.5 flex items-center gap-3 border-b border-[#E8D5C0] bg-raised/70 shrink-0">
            <div className="w-2 h-2 rounded-full bg-jade animate-pulse-slow"/>
            <span className="font-mono text-[9px] text-t3 tracking-widest uppercase">
              NSP MAP · 83 региона
            </span>
            <span className="ml-auto font-mono text-[9px] text-t4 hidden md:block">
              hover — регион · click — выбор
            </span>
          </div>

          {/* ── Контейнер карты ──
              aspect-ratio задаёт пропорцию; max-h ограничивает рост на широких экранах.
              SVG внутри: width/height 100% + viewBox 940×620 + preserveAspectRatio meet.
          ── */}
          {/* aspect-[940/820] точно совпадает с viewBox → нет letterboxing, вся Россия видна */}
          <div className="
            relative w-full overflow-hidden bg-[#FAF7F2]
            h-[250px]
            sm:h-[390px]
            md:h-[490px]
            lg:h-[560px]
          ">
            <div className="absolute inset-0 grid-bg-fine opacity-20 pointer-events-none"/>
            <RussiaMap
              className="absolute inset-0 w-full h-full"
              onRegionClick={(name) => setHov(name)}
            />
          </div>
        </motion.div>

        {/* ── Плитки городов под картой ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: .6, delay: .25 }}
          className="mt-4 flex flex-col gap-3"
        >
          {/* Основные города */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {cities.filter(c => c.type !== 'dnr').map((city, i) => (
              <motion.button
                key={city.name}
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: .05 * i }}
                className={`text-left px-3 py-2.5 rounded-xl border transition-all duration-200 ${
                  hov === city.name
                    ? 'border-gold bg-gold-bg shadow-card'
                    : 'border-[#E8D5C0] bg-white hover:border-[#D4BAA0] hover:bg-raised/50'
                }`}
                onMouseEnter={() => setHov(city.name)}
                onMouseLeave={() => setHov(null)}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: colorOf(city.type) }}/>
                  <span className="font-mono text-[10px] font-semibold text-t3">{city.projects}</span>
                </div>
                <div className="font-sans text-[11px] font-semibold text-t1 leading-tight">{city.name}</div>
                <div className="font-mono text-[9px] text-t4 mt-0.5">{city.region}</div>
              </motion.button>
            ))}
          </div>

          {/* ДНР/ЛНР + спецпроект */}
          <div className="flex flex-col sm:flex-row gap-2">
            {cities.filter(c => c.type === 'dnr').map((city) => (
              <motion.button
                key={city.name}
                initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`text-left flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all duration-200 ${
                  hov === city.name
                    ? 'border-gold bg-gold-bg'
                    : 'border-[#E8D5C0] bg-white hover:border-[#D4BAA0]'
                }`}
                onMouseEnter={() => setHov(city.name)}
                onMouseLeave={() => setHov(null)}
              >
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: colorOf(city.type) }}/>
                <div className="text-left">
                  <div className="font-sans text-[11px] font-semibold text-t1">{city.name}</div>
                  <div className="font-mono text-[9px] text-t4">{city.region}</div>
                </div>
                <span className="ml-auto font-mono text-xs text-gold-dark font-semibold">{city.projects}</span>
              </motion.button>
            ))}

            <div className="flex-1 flex items-center gap-3 px-4 py-2.5 bg-gold-bg border border-gold/25 rounded-xl">
              <div className="w-1 h-7 rounded-full bg-gold/50 shrink-0"/>
              <div>
                <div className="font-mono text-[9px] text-gold-dark uppercase tracking-widest">Спецпроект</div>
                <p className="font-sans text-[11px] text-t2 leading-snug mt-0.5">
                  Восстановление инфраструктуры ДНР и ЛНР — приоритет с 2022 года.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
