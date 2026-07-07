'use client'

import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'

const leaders = [
  { name:'Горностаев\nАлександр Васильевич', role:'Президент Ассоциации «НСП»', tag:'PRESIDENT', initials:'ГАВ', desc:'Основатель и президент Ассоциации. Более 20 лет опыта в координации крупных инфраструктурных проектов и государственных закупках.', color:'#7C4B2A', bg:'#F5EDE3' },
  { name:'Богданов\nСергей Иванович',        role:'Генеральный директор',        tag:'CEO',       initials:'БСИ', desc:'Специализируется на юридическом сопровождении контрактов, работе по 44-ФЗ и 223-ФЗ, развитии партнёрской сети ассоциации.',           color:'#C9A84C', bg:'#FBF5E0' },
]

export default function Leadership() {
  return (
    <section id="leadership" className="py-28 bg-page">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:.6 }} className="mb-14">
          <SectionLabel>Команда</SectionLabel>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.93] text-t1 mt-3">
            РУКОВОДСТВО<br /><span className="text-gradient">АССОЦИАЦИИ</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
          {leaders.map((l,i) => (
            <motion.div key={l.name}
              initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true, margin:'-60px' }}
              transition={{ duration:.6, delay:i*.12, ease:[0.22,1,0.36,1] }}
              className="group card overflow-hidden cursor-default">
              <div className="relative h-52 overflow-hidden" style={{ background:l.bg }}>
                <div className="absolute inset-0 grid-bg-fine" style={{ backgroundSize:'20px 20px' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale:0, opacity:0 }} whileInView={{ scale:1, opacity:1 }} viewport={{ once:true }}
                    transition={{ duration:.5, delay:.2+i*.12, type:'spring', stiffness:300 }}
                    className="w-24 h-24 rounded-2xl flex items-center justify-center border-2 bg-white"
                    style={{ borderColor:`${l.color}30` }}>
                    <span className="font-display text-3xl" style={{ color:l.color }}>{l.initials}</span>
                  </motion.div>
                </div>
                <div className="absolute top-4 right-4 font-mono text-[9px] px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-sm"
                  style={{ color:l.color }}>{l.tag}</div>
                <motion.div className="absolute inset-0" style={{ background:'#FAF7F2', transformOrigin:'top' }}
                  initial={{ scaleY:1 }} whileInView={{ scaleY:0 }} viewport={{ once:true }}
                  transition={{ duration:.7, delay:.1+i*.12, ease:[0.22,1,0.36,1] }} />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-t1 leading-tight mb-1 whitespace-pre-line">{l.name}</h3>
                <div className="font-mono text-xs mb-4 uppercase tracking-wider" style={{ color:l.color }}>{l.role}</div>
                <p className="text-t2 text-sm leading-relaxed">{l.desc}</p>
                <div className="mt-5 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background:`linear-gradient(90deg, ${l.color}50, transparent)` }} />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:.5 }}
          className="mt-10 flex items-start gap-4 max-w-3xl">
          <div className="w-1 h-12 rounded shrink-0 mt-0.5" style={{ background:'linear-gradient(to bottom, #C9A84C60, transparent)' }} />
          <p className="text-t3 text-sm leading-relaxed">
            Команда ассоциации включает юристов, финансовых аналитиков и специалистов по государственным закупкам с многолетним опытом в строительной отрасли.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
