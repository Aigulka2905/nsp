'use client'

import { motion } from 'framer-motion'
import AnimatedCounter from '@/components/ui/AnimatedCounter'

const stats = [
  { value:14,  suffix:'+',      label:'лет на рынке',       sub:'с 2010 года'          },
  { value:500, suffix:'+',      label:'участников',         sub:'в составе ассоциации' },
  { value:10,  suffix:' млрд+', label:'объём контрактов',   sub:'суммарно по портфелю' },
  { value:97,  suffix:'%',      label:'успешных торгов',    sub:'из 44-ФЗ и 223-ФЗ'   },
]

export default function Stats() {
  return (
    <section className="py-20 bg-white border-b border-[#E8D5C0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E8D5C0] rounded-xl overflow-hidden shadow-card">
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity:0, y:32 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true, margin:'-60px' }}
              transition={{ duration:0.55, delay:i*0.09, ease:[0.22,1,0.36,1] }}
              className="bg-white px-8 py-10 text-center group hover:bg-raised transition-colors duration-300"
            >
              <div className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-none mb-2 text-gradient">
                <AnimatedCounter target={s.value} suffix={s.suffix} duration={1800} />
              </div>
              <div className="font-sans font-semibold text-t1 text-sm mb-1">{s.label}</div>
              <div className="font-mono text-[10px] text-t3 uppercase tracking-widest">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
