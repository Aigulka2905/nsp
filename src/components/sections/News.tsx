'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'

const news = [
  { cat:'Аналитика',   date:'28 мая 2026', title:'Изменения в 44-ФЗ: что нужно знать подрядчикам в 2026 году',     text:'Обзор ключевых поправок в законодательство о госзакупках. Как адаптировать стратегию участия в торгах.',                          color:'#7C4B2A', bg:'#F5EDE3', large:true  },
  { cat:'Новости',     date:'20 мая 2026', title:'Ассоциация НСП расширяет присутствие в регионах ДНР',             text:'Новые участники из Донецкой республики. Совместная работа по восстановлению инфраструктуры продолжается.',                          color:'#C9A84C', bg:'#FBF5E0', large:false },
  { cat:'Мероприятия', date:'15 мая 2026', title:'Итоги конференции «Строительные контракты 2026»',                 text:'Ключевые выводы ежегодной конференции. Тренды рынка и практики лучших исполнителей.',                                              color:'#A88930', bg:'#FBF5E0', large:false },
]

function TiltCard({ children, className='' }: { children:React.ReactNode; className?:string }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0); const my = useMotionValue(0)
  const rx = useSpring(useTransform(my,[-80,80],[3,-3]),{ stiffness:300, damping:30 })
  const ry = useSpring(useTransform(mx,[-80,80],[-3,3]),{ stiffness:300, damping:30 })
  return (
    <motion.div ref={ref} style={{ rotateX:rx, rotateY:ry, transformStyle:'preserve-3d' }}
      onMouseMove={e=>{ const r=ref.current?.getBoundingClientRect(); if(!r)return; mx.set(e.clientX-(r.left+r.width/2)); my.set(e.clientY-(r.top+r.height/2)) }}
      onMouseLeave={()=>{ mx.set(0); my.set(0) }} className={className}>
      {children}
    </motion.div>
  )
}

export default function News() {
  return (
    <section id="news" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:.6 }}>
            <SectionLabel>Медиа</SectionLabel>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.93] text-t1 mt-3">
              НОВОСТИ И<br /><span className="text-gradient">АНАЛИТИКА</span>
            </h2>
          </motion.div>
          <motion.a href="/news" initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ delay:.2 }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brown hover:text-brown-dark transition-colors group">
            Все публикации <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {news.map((n,i) => (
            <motion.div key={n.title}
              initial={{ opacity:0, y:36 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true, margin:'-60px' }}
              transition={{ duration:.55, delay:i*.1, ease:[0.22,1,0.36,1] }}
              className={n.large?'lg:col-span-2':''}>
              <TiltCard className="h-full">
                <div className="h-full group card flex flex-col cursor-default overflow-hidden">
                  <div className={`relative overflow-hidden ${n.large?'h-44':'h-36'}`} style={{ background:n.bg }}>
                    <div className="absolute inset-0 grid-bg-fine" style={{ backgroundSize:'20px 20px' }} />
                    <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                      style={{ background:`radial-gradient(ellipse at 30% 60%, ${n.color}12 0%, transparent 70%)` }} />
                    <span className="absolute top-4 left-4 font-mono text-[9px] px-3 py-1 rounded-full uppercase tracking-widest bg-white/80"
                      style={{ color:n.color }}>{n.cat}</span>
                  </div>
                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar size={11} className="text-t4" />
                      <span className="font-mono text-[10px] text-t4">{n.date}</span>
                    </div>
                    <h3 className={`font-sans font-semibold text-t1 leading-snug mb-3 group-hover:text-brown transition-colors ${n.large?'text-base':'text-sm'}`}>{n.title}</h3>
                    <p className="text-t3 text-sm leading-relaxed mb-5 flex-1">{n.text}</p>
                    <div className="flex items-center gap-1.5 text-xs font-semibold transition-all duration-300 group-hover:gap-3" style={{ color:n.color }}>
                      Читать <ArrowRight size={12} />
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
