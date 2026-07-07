'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'

const tabs    = ['Заказчик','Подрядчик','Партнёр']
const contacts = [
  { icon:Phone,  label:'Телефон', value:'+7 (495) 000-00-00'        },
  { icon:Mail,   label:'Email',   value:'info@nsp-association.ru'   },
  { icon:MapPin, label:'Адрес',   value:'г. Москва, ул. Строителей, д. 1' },
]

export default function ContactCTA() {
  const [tab,setTab] = useState(0)
  const [busy,setBusy] = useState(false)
  const [done,setDone] = useState(false)

  const submit = (e:React.FormEvent) => {
    e.preventDefault(); setBusy(true)
    setTimeout(()=>{ setBusy(false); setDone(true) },1400)
  }

  return (
    <section id="contact" className="py-28 bg-page">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:.6 }}
          className="text-center mb-16">
          <SectionLabel className="justify-center">Контакты</SectionLabel>
          <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] text-t1 mt-4 mb-5">
            ГОТОВЫ К<br /><span className="text-gradient">СОТРУДНИЧЕСТВУ?</span>
          </h2>
          <p className="text-t2 text-lg max-w-xl mx-auto">Станьте участником Ассоциации НСП или свяжитесь с нами для консультации</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <motion.div initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-60px' }} transition={{ duration:.7, delay:.1 }}
            className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-[#E8D5C0] shadow-card p-8">
              {/* Tabs */}
              <div className="flex gap-1 p-1 bg-raised rounded-xl mb-8">
                {tabs.map((t,i)=>(
                  <button key={t} onClick={()=>setTab(i)}
                    className={`flex-1 py-2 font-sans text-sm font-medium rounded-lg transition-all duration-250 ${tab===i?'bg-white text-t1 shadow-card':'text-t3 hover:text-t2'}`}>
                    {t}
                  </button>
                ))}
              </div>
              {done ? (
                <motion.div initial={{ opacity:0, scale:.95 }} animate={{ opacity:1, scale:1 }} className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-jade-bg flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={28} className="text-jade" />
                  </div>
                  <div className="font-sans font-semibold text-t1 text-lg mb-2">Заявка отправлена</div>
                  <p className="text-t3 text-sm">Свяжемся в течение 1 рабочего дня</p>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] text-t3 uppercase tracking-widest mb-1.5">Ваше имя</label>
                      <input required className="input" type="text" placeholder="Иван Иванов" />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] text-t3 uppercase tracking-widest mb-1.5">Компания</label>
                      <input required className="input" type="text" placeholder="ООО «СтройГрупп»" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] text-t3 uppercase tracking-widest mb-1.5">Email</label>
                    <input required className="input" type="email" placeholder="mail@company.ru" />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] text-t3 uppercase tracking-widest mb-1.5">Телефон</label>
                    <input className="input" type="tel" placeholder="+7 (___) ___-__-__" />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] text-t3 uppercase tracking-widest mb-1.5">Сообщение</label>
                    <textarea className="input resize-none" rows={4} placeholder="Опишите вашу задачу..." />
                  </div>
                  <button type="submit" disabled={busy}
                    className="btn-primary w-full justify-center font-sora text-sm uppercase tracking-widest disabled:opacity-60">
                    {busy ? 'Отправляем...' : 'Отправить заявку'}
                    {!busy && <ArrowRight size={16} />}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity:0, x:28 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true, margin:'-60px' }} transition={{ duration:.7, delay:.25 }}
            className="lg:col-span-2 flex flex-col gap-6">
            <div className="space-y-3">
              <div className="font-mono text-[10px] text-t3 uppercase tracking-widest mb-4">Реквизиты связи</div>
              {contacts.map(c=>{
                const Icon=c.icon
                return (
                  <div key={c.label} className="group flex items-center gap-4 p-4 bg-white rounded-xl border border-[#E8D5C0] hover:border-gold/40 hover:shadow-card transition-all duration-300">
                    <div className="w-9 h-9 rounded-lg bg-gold-bg flex items-center justify-center shrink-0 group-hover:bg-brown transition-colors duration-300">
                      <Icon size={16} className="text-brown group-hover:text-[#FAF7F2] transition-colors" />
                    </div>
                    <div>
                      <div className="font-mono text-[9px] text-t4 uppercase tracking-wider">{c.label}</div>
                      <div className="font-sans text-sm font-medium text-t1">{c.value}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="p-6 bg-white rounded-xl border border-[#E8D5C0] shadow-card">
              <div className="font-mono text-[10px] text-t3 uppercase tracking-widest mb-4">График работы</div>
              {[['Пн – Пт','09:00 – 18:00'],['Сб – Вс','Выходной']].map(([d,t])=>(
                <div key={d} className="flex justify-between text-sm py-1.5 border-b last:border-0 border-[#E8D5C0]">
                  <span className="text-t3">{d}</span>
                  <span className="font-medium text-t1">{t}</span>
                </div>
              ))}
              <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-jade animate-pulse-slow" />
                <span className="font-mono text-xs text-t3">Принимаем заявки онлайн</span>
              </div>
            </div>

            <div className="p-5 rounded-xl text-[#FAF7F2]"
              style={{ background:'linear-gradient(135deg, #7C4B2A, #5A3320)' }}>
              <div className="font-mono text-[9px] uppercase tracking-widest opacity-60 mb-3">Реквизиты</div>
              <div className="space-y-1.5 font-mono text-xs opacity-80">
                <div>ОГРН 1109999999999</div>
                <div>ИНН 9999999999</div>
                <div>Россия, г. Москва</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
