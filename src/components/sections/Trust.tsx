'use client'

import { motion } from 'framer-motion'
import { Scale, FileCheck, ShieldCheck, TrendingUp, Users, Search } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'

const items = [
  { icon:Scale,       title:'44-ФЗ',                sub:'Государственные закупки',  desc:'Полное сопровождение госзакупок. Подготовка заявок, защита при оспаривании.',              color:'#7C4B2A', bg:'#F5EDE3', stat:'150+', sl:'торгов в год'          },
  { icon:FileCheck,   title:'223-ФЗ',               sub:'Корпоративные закупки',    desc:'Работа с госкорпорациями. Специфика корпоративных закупочных процедур.',                    color:'#C9A84C', bg:'#FBF5E0', stat:'80+',  sl:'процедур в год'        },
  { icon:ShieldCheck, title:'Юридическая чистота',  sub:'Защита сторон',            desc:'Юридическая чистота на всех этапах. Защита заказчиков и подрядчиков.',                      color:'#A88930', bg:'#FBF5E0', stat:'100%', sl:'сделок верифицировано' },
  { icon:TrendingUp,  title:'Фин. верификация',     sub:'Проверка надёжности',      desc:'Комплексная проверка финансовой устойчивости, история контрактов.',                         color:'#7C4B2A', bg:'#F5EDE3', stat:'500+', sl:'компаний проверено'     },
  { icon:Search,      title:'Анализ закупок',       sub:'Аналитика',               desc:'Анализ конкурентной среды и целесообразности участия. Прогнозирование рисков.',              color:'#8B6B5A', bg:'#F5EDE3', stat:'200+', sl:'аналитических отчётов'  },
  { icon:Users,       title:'ДНР / ЛНР',            sub:'Госпроекты',              desc:'Координация при восстановлении инфраструктуры Донецкой и Луганской республик.',             color:'#C9A84C', bg:'#FBF5E0', stat:'40+',  sl:'объектов в работе'     },
]

export default function Trust() {
  return (
    <section id="trust" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:.6 }}>
            <SectionLabel>Надёжность</SectionLabel>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.93] text-t1 mt-3">
              РАБОТАЕМ В<br /><span className="text-gradient">ПРАВОВОМ ПОЛЕ</span>
            </h2>
          </motion.div>
        </div>

        <div className="space-y-2">
          {items.map((item,i)=>{
            const Icon=item.icon
            return (
              <motion.div key={item.title}
                initial={{ opacity:0, x:-28 }} whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true, margin:'-50px' }}
                transition={{ duration:.5, delay:i*.06, ease:[0.22,1,0.36,1] }}
                className="group flex flex-col md:flex-row items-start md:items-center gap-5 md:gap-8 p-6 md:p-7 rounded-xl border border-[#E8D5C0] bg-white hover:border-[#D4BAA0] hover:shadow-card transition-all duration-300 cursor-default">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 duration-300"
                  style={{ background:item.bg }}>
                  <Icon size={20} style={{ color:item.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                    <h3 className="font-sans font-semibold text-t1 text-sm group-hover:text-brown transition-colors">{item.title}</h3>
                    <span className="font-mono text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider"
                      style={{ background:item.bg, color:item.color }}>{item.sub}</span>
                  </div>
                  <p className="text-t3 text-sm leading-relaxed">{item.desc}</p>
                </div>
                <div className="shrink-0 text-right min-w-[90px]">
                  <div className="font-display text-3xl leading-none text-gradient">{item.stat}</div>
                  <div className="font-mono text-[9px] text-t3 mt-1 uppercase tracking-wider">{item.sl}</div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:.5, duration:.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-7 bg-gold-bg border border-gold/25 rounded-xl">
          <div>
            <div className="font-sans font-semibold text-t1 mb-1">Нужна консультация по закупкам?</div>
            <div className="text-t2 text-sm">Эксперты ответят на все вопросы по 44-ФЗ и 223-ФЗ</div>
          </div>
          <a href="#contact" className="btn-primary shrink-0 font-sora text-sm uppercase tracking-widest">Получить консультацию</a>
        </motion.div>
      </div>
    </section>
  )
}
