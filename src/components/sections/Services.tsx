'use client'

import { motion } from 'framer-motion'
import { Database, BookOpen, FileText, Gavel, Shield, BarChart3, ArrowRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'

const services = [
  { icon:Database,   title:'База исполнителей',    desc:'Создание и актуализация базы проверенных исполнителей с верификацией компетенций.',             color:'#7C4B2A', bg:'#F5EDE3', large:true  },
  { icon:BookOpen,   title:'Подготовка к торгам',  desc:'Подготовка к эффективному участию в тендерах и продаже услуг на рынке.',                       color:'#C9A84C', bg:'#FBF5E0'             },
  { icon:FileText,   title:'Помощь заказчикам',    desc:'Составление Технического задания и подбор надёжного подрядчика.',                               color:'#A88930', bg:'#FBF5E0'             },
  { icon:Gavel,      title:'Участие в торгах',     desc:'Сопровождение по 44-ФЗ и 223-ФЗ: документы, заявки, процедуры.',                               color:'#7C4B2A', bg:'#F5EDE3'             },
  { icon:Shield,     title:'Юридическая защита',   desc:'Юридическая чистота торгов и защита интересов при исполнении контрактов.',                      color:'#C9A84C', bg:'#FBF5E0', large:true  },
  { icon:BarChart3,  title:'Финансовая верификация',desc:'Проверка финансовой устойчивости и анализ закупочной конкуренции.',                            color:'#8B6B5A', bg:'#F5EDE3'             },
]

export default function Services() {
  return (
    <section id="services" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:.6 }}>
            <SectionLabel>Что мы делаем</SectionLabel>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.93] text-t1 mt-3">
              ПОЛНЫЙ ЦИКЛ<br /><span className="text-gradient">СОПРОВОЖДЕНИЯ</span>
            </h2>
          </motion.div>
          <motion.p initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:.6, delay:.15 }}
            className="text-t3 text-sm max-w-xs leading-relaxed">
            От поиска исполнителей до защиты интересов — на каждом этапе строительного контракта.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s,i) => {
            const Icon = s.icon
            return (
              <motion.div key={s.title}
                initial={{ opacity:0, y:36 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true, margin:'-60px' }}
                transition={{ duration:.55, delay:i*.08, ease:[0.22,1,0.36,1] }}
                className={`group card p-7 cursor-default ${s.large?'lg:col-span-2':''}`}
              >
                <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background:s.bg }}>
                  <Icon size={20} style={{ color:s.color }} />
                </div>
                <h3 className="font-sans font-semibold text-t1 text-base mb-2.5 group-hover:text-brown transition-colors">{s.title}</h3>
                <p className="text-t3 text-sm leading-relaxed mb-5">{s.desc}</p>
                <div className="flex items-center gap-1.5 text-xs font-semibold opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300"
                  style={{ color:s.color }}>
                  Подробнее <ArrowRight size={12} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
