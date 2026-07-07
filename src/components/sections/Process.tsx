'use client'

import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'

const steps = [
  { n:'01', title:'Анализ задачи',             tag:'INTAKE',   desc:'Изучаем потребность. Определяем оптимальную стратегию работы с рынком.' },
  { n:'02', title:'Подбор исполнителей',        tag:'MATCHING', desc:'База 500+ проверенных участников. Формируем шортлист под задачу.' },
  { n:'03', title:'Верификация',                tag:'VERIFY',   desc:'Финансовая проверка сторон. Анализ истории контрактов и компетенций.' },
  { n:'04', title:'Юридическое сопровождение',  tag:'LEGAL',    desc:'Чистота торгов по требованиям 44-ФЗ и 223-ФЗ.' },
  { n:'05', title:'Контроль исполнения',         tag:'CONTROL',  desc:'Защита интересов на протяжении всего контракта.' },
]

export default function Process() {
  return (
    <section id="process" className="py-28 bg-page">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:.6 }}>
            <SectionLabel>Процесс</SectionLabel>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.93] text-t1 mt-3">
              ОТ ЗАПРОСА<br /><span className="text-gradient">ДО РЕЗУЛЬТАТА</span>
            </h2>
          </motion.div>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-[38px] left-[52px] right-[52px] h-px bg-[#E8D5C0] overflow-hidden">
            <motion.div className="h-full" style={{ background:'linear-gradient(90deg, #C9A84C, #A88930, #C9A84C40)', transformOrigin:'left' }}
              initial={{ scaleX:0 }} whileInView={{ scaleX:1 }} viewport={{ once:true }}
              transition={{ duration:1.4, delay:.3, ease:[0.22,1,0.36,1] }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((s,i) => (
              <motion.div key={s.n}
                initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true, margin:'-50px' }}
                transition={{ duration:.55, delay:.15+i*.1, ease:[0.22,1,0.36,1] }}
                className="group"
              >
                <div className="relative w-[76px] h-[76px] mb-6 mx-auto lg:mx-0">
                  <div className="absolute inset-0 rounded-full bg-white border-2 border-[#E8D5C0] group-hover:border-gold transition-colors duration-300 shadow-card" />
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity bg-gold-bg" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-2xl text-t3 group-hover:text-gold transition-colors leading-none">{s.n}</span>
                  </div>
                </div>
                <div className="font-mono text-[9px] text-gold-dark tracking-[0.2em] uppercase mb-2 text-center lg:text-left">{s.tag}</div>
                <h3 className="font-sans font-semibold text-t1 text-sm mb-2 group-hover:text-brown transition-colors text-center lg:text-left">{s.title}</h3>
                <p className="text-t3 text-xs leading-relaxed text-center lg:text-left">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:.6, delay:.4 }}
          className="mt-16 flex flex-col sm:flex-row items-center gap-6 p-8 bg-white rounded-xl border border-[#E8D5C0] shadow-card">
          <div className="flex-1">
            <div className="font-sans font-semibold text-t1 mb-1">Готовы начать работу?</div>
            <div className="text-t3 text-sm">Оставьте заявку — эксперты свяжутся в течение 1 рабочего дня.</div>
          </div>
          <a href="#contact" className="btn-primary shrink-0 font-sora text-sm uppercase tracking-widest">Оставить заявку</a>
        </motion.div>
      </div>
    </section>
  )
}
