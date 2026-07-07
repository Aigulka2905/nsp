'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'

const cats = ['Все','Генподрядчики','Застройщики','Субподрядчики','Проектировщики','Производители']

const members = [
  { name:'СтройГрупп',     type:'Генподрядчики',  abbr:'СГ', color:'#7C4B2A', bg:'#F5EDE3' },
  { name:'МетроСтрой',     type:'Генподрядчики',  abbr:'МС', color:'#7C4B2A', bg:'#F5EDE3' },
  { name:'РесурсСтрой',    type:'Генподрядчики',  abbr:'РС', color:'#7C4B2A', bg:'#F5EDE3' },
  { name:'ГарантСтрой',    type:'Генподрядчики',  abbr:'ГС', color:'#7C4B2A', bg:'#F5EDE3' },
  { name:'СтройДевелопмент',type:'Застройщики',   abbr:'СД', color:'#C9A84C', bg:'#FBF5E0' },
  { name:'ИнвестРегион',   type:'Застройщики',    abbr:'ИР', color:'#C9A84C', bg:'#FBF5E0' },
  { name:'КапитальСтрой',  type:'Застройщики',    abbr:'КС', color:'#C9A84C', bg:'#FBF5E0' },
  { name:'МонтажПро',      type:'Субподрядчики',  abbr:'МП', color:'#A88930', bg:'#FBF5E0' },
  { name:'ИнжСервис',      type:'Субподрядчики',  abbr:'ИС', color:'#A88930', bg:'#FBF5E0' },
  { name:'ТехноМонтаж',    type:'Субподрядчики',  abbr:'ТМ', color:'#A88930', bg:'#FBF5E0' },
  { name:'АрхПроект',      type:'Проектировщики', abbr:'АП', color:'#5A3320', bg:'#F5EDE3' },
  { name:'ГенПлан',        type:'Проектировщики', abbr:'ГП', color:'#5A3320', bg:'#F5EDE3' },
  { name:'ИзыскСервис',    type:'Проектировщики', abbr:'ИС', color:'#5A3320', bg:'#F5EDE3' },
  { name:'СтройМатериал',  type:'Производители',  abbr:'СМ', color:'#8B6B5A', bg:'#F5EDE3' },
  { name:'БетонГрупп',     type:'Производители',  abbr:'БГ', color:'#8B6B5A', bg:'#F5EDE3' },
  { name:'МеталлПром',     type:'Производители',  abbr:'МП', color:'#8B6B5A', bg:'#F5EDE3' },
]
const marqueeList = [...members, ...members]

export default function Members() {
  const [active, setActive] = useState('Все')
  const filtered = active==='Все' ? members : members.filter(m=>m.type===active)

  return (
    <section id="members" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:.6 }}>
            <SectionLabel>Участники</SectionLabel>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.93] text-t1 mt-3">
              ВЕДУЩИЕ ИГРОКИ<br /><span className="text-gradient">РЫНКА</span>
            </h2>
          </motion.div>
        </div>

        {/* Filter */}
        <motion.div initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:.5, delay:.1 }}
          className="flex flex-wrap gap-2 mb-10">
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)}
              className={`px-4 py-2 font-mono text-xs tracking-wider rounded-full border transition-all duration-300 ${
                active===c
                  ? 'text-[#FAF7F2] border-transparent shadow-button'
                  : 'bg-white text-t3 border-[#E8D5C0] hover:border-[#D4BAA0] hover:text-brown'
              }`}
              style={active===c ? { background:'linear-gradient(135deg,#7C4B2A,#5A3320)' } : {}}>
              {c}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 min-h-40">
          <AnimatePresence mode="popLayout">
            {filtered.map(m => (
              <motion.div key={`${m.name}-${m.type}`} layout
                initial={{ opacity:0, scale:.88 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0, scale:.88 }}
                transition={{ duration:.28, ease:[0.22,1,0.36,1] }}
                className="group card p-4 flex flex-col items-center justify-center aspect-video cursor-default">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-2 font-display text-lg transition-transform group-hover:scale-110 duration-300"
                  style={{ background:m.bg, color:m.color }}>{m.abbr}</div>
                <span className="font-sans text-[10px] text-t3 text-center leading-tight group-hover:text-t1 transition-colors">{m.name}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="mt-16 border-t border-b border-[#E8D5C0] bg-page py-5 overflow-hidden relative">
        <div className="absolute left-0 inset-y-0 w-20 z-10 bg-gradient-to-r from-page to-transparent pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-20 z-10 bg-gradient-to-l from-page to-transparent pointer-events-none" />
        <div className="marquee-track flex whitespace-nowrap">
          {marqueeList.map((m,i) => (
            <div key={i} className="flex items-center gap-6 px-8">
              <span className="font-mono text-xs text-t3 tracking-wider">{m.name}</span>
              <span className="w-1 h-1 rounded-full bg-gold/50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
