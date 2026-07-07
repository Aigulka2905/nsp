'use client'

import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'

const nodes = [
  { id:1, label:'Генподрядчики',  x:50, y:50, r:9,   color:'#7C4B2A' },
  { id:2, label:'Застройщики',    x:20, y:28, r:7,   color:'#C9A84C' },
  { id:3, label:'Субподрядчики',  x:80, y:24, r:6.5, color:'#A88930' },
  { id:4, label:'Проектировщики', x:15, y:68, r:6.5, color:'#7C4B2A' },
  { id:5, label:'Изыскатели',     x:78, y:70, r:5.5, color:'#C9A84C' },
  { id:6, label:'Производители',  x:44, y:82, r:5.5, color:'#8B6B5A' },
]
const edges = [[1,2],[1,3],[1,4],[1,5],[1,6],[2,4],[3,5]]
const facts  = ['Основана в 2010 году','Опыт работы по 44-ФЗ и 223-ФЗ','Восстановление инфраструктуры ДНР и ЛНР','Полный цикл сопровождения контрактов']

const container = { hidden:{}, show:{ transition:{ staggerChildren:.1 } } }
const item = { hidden:{ opacity:0, x:-24 }, show:{ opacity:1, x:0, transition:{ duration:.5, ease:[0.22,1,0.36,1] } } }

export default function About() {
  return (
    <section id="about" className="py-28 bg-page">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:.6 }}>
              <SectionLabel>Кто мы</SectionLabel>
              <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.93] text-t1 mt-3 mb-6">
                ИНФРАСТРУКТУРА<br /><span className="text-gradient">ДОВЕРИЯ</span><br />В СТРОИТЕЛЬСТВЕ
              </h2>
            </motion.div>
            <motion.p initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:.6, delay:.12 }}
              className="text-t2 text-base leading-relaxed mb-5">
              Ассоциация «НСП» создана в 2010 году для объединения и координации участников строительного рынка. Мы обеспечиваем прозрачность, юридическую чистоту и финансовую надёжность на каждом этапе контракта.
            </motion.p>
            <motion.p initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:.6, delay:.20 }}
              className="text-t2 text-base leading-relaxed mb-10">
              В состав входят генподрядные организации, застройщики, субподрядчики, проектные и изыскательские организации, производители строительных материалов.
            </motion.p>
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once:true }} className="space-y-3">
              {facts.map(f => (
                <motion.div key={f} variants={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-gold-bg flex items-center justify-center shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  </div>
                  <span className="text-t2 text-sm">{f}</span>
                </motion.div>
              ))}
            </motion.div>
            <motion.a href="#services" initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ delay:.6 }}
              className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brown hover:text-brown-dark transition-colors group">
              Наши услуги <span className="group-hover:translate-x-1 transition-transform">→</span>
            </motion.a>
          </div>

          <motion.div initial={{ opacity:0, scale:.93 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:.8, delay:.15 }}>
            <div className="relative aspect-square max-w-lg mx-auto bg-white rounded-2xl border border-[#E8D5C0] shadow-card overflow-hidden">
              <div className="absolute inset-0 grid-bg-fine" style={{ backgroundSize:'20px 20px' }} />
              <div className="absolute inset-0 bg-gradient-to-br from-gold-bg/50 via-transparent to-brown-bg/30" />
              {['00,00','100,00','00,100','100,100'].map((c,i)=>(
                <div key={c} className={`absolute font-mono text-[9px] text-t4 p-3 ${i===0?'top-0 left-0':i===1?'top-0 right-0':i===2?'bottom-0 left-0':'bottom-0 right-0'}`}>{c}</div>
              ))}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                {edges.map(([f,t],i)=>{
                  const a=nodes.find(n=>n.id===f)!; const b=nodes.find(n=>n.id===t)!
                  return <motion.line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                    stroke="#C9A84C" strokeWidth="0.4" strokeOpacity="0.35"
                    initial={{ pathLength:0, opacity:0 }} whileInView={{ pathLength:1, opacity:1 }}
                    viewport={{ once:true }} transition={{ duration:1, delay:.4+i*.1 }} />
                })}
                {nodes.map((node,i)=>(
                  <g key={node.id}>
                    <motion.circle cx={node.x} cy={node.y} r={node.r+5}
                      fill="none" stroke={node.color} strokeWidth="0.4"
                      initial={{ scale:0, opacity:0 }}
                      whileInView={{ scale:[1,1.6,1], opacity:[0.4,0,0.4] }}
                      viewport={{ once:false }}
                      transition={{ duration:2.5, delay:i*.2, repeat:Infinity }}
                      style={{ transformOrigin:`${node.x}px ${node.y}px` }} />
                    <motion.circle cx={node.x} cy={node.y} r={node.r}
                      fill={`${node.color}18`} stroke={node.color} strokeWidth="0.6"
                      initial={{ scale:0 }} whileInView={{ scale:1 }} viewport={{ once:true }}
                      transition={{ duration:.5, delay:.5+i*.1, type:'spring', stiffness:300 }}
                      style={{ transformOrigin:`${node.x}px ${node.y}px` }} />
                    <motion.text x={node.x} y={node.y+node.r+5} textAnchor="middle"
                      fill="#8B6B5A" fontSize="3.2" fontFamily="var(--font-mono)"
                      initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
                      transition={{ delay:.8+i*.1 }}>
                      {node.label}
                    </motion.text>
                  </g>
                ))}
              </svg>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <span className="font-display text-4xl text-gradient opacity-20">НСП</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
