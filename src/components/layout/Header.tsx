'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { label:'Услуги',    href:'#services'  },
  { label:'О нас',     href:'#about'     },
  { label:'Участники', href:'#members'   },
  { label:'Проекты',   href:'#geography' },
  { label:'Новости',   href:'#news'      },
  { label:'Контакты',  href:'#contact'   },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 px-8 lg:px-16 py-5 flex items-center justify-between transition-all duration-500',
          scrolled ? 'bg-white/92 backdrop-blur-xl border-b border-[#E8D5C0] shadow-sm py-4' : 'bg-transparent'
        )}
      >
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0 shadow-button"
            style={{ background: 'linear-gradient(135deg, #7C4B2A, #5A3320)' }}>
            <span className="font-display text-[#FAF7F2] text-xs leading-none">НСП</span>
          </div>
          <span className="font-sora font-semibold text-lg tracking-tight text-t1">
            АССОЦИАЦИЯ <span className="text-gradient">«НСП»</span>
          </span>
        </a>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="font-sora text-xs font-medium uppercase tracking-widest text-t2 hover:text-brown transition-colors duration-200">
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#contact"
            className={cn(
              'font-sora text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded-lg transition-all active:scale-[0.97]',
              scrolled ? 'bg-raised text-t1 hover:bg-border' : 'bg-white/80 backdrop-blur-sm text-t1 hover:bg-white border border-[#E8D5C0] shadow-card'
            )}>
            Консультация
          </a>
          <a href="#contact"
            className="font-sora text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded-lg text-[#FAF7F2] transition-all active:scale-[0.97] shadow-button"
            style={{ background: 'linear-gradient(135deg, #7C4B2A, #5A3320)' }}>
            Вступить
          </a>
        </div>

        <button className="md:hidden p-2 text-t2 hover:text-t1" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[68px] z-40 bg-white/95 backdrop-blur-xl border-b border-[#E8D5C0] shadow-card md:hidden"
          >
            <nav className="flex flex-col p-6 gap-1">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className="px-4 py-3 font-sora text-sm font-medium uppercase tracking-widest text-t2 hover:text-brown hover:bg-raised rounded-lg transition-colors">
                  {l.label}
                </a>
              ))}
              <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-[#E8D5C0]">
                <a href="#contact" onClick={() => setOpen(false)}
                  className="px-4 py-3 font-sora text-xs font-semibold uppercase tracking-widest text-center bg-raised text-t1 rounded-lg">
                  Консультация
                </a>
                <a href="#contact" onClick={() => setOpen(false)}
                  className="px-4 py-3 font-sora text-xs font-semibold uppercase tracking-widest text-center text-[#FAF7F2] rounded-lg shadow-button"
                  style={{ background: 'linear-gradient(135deg,#7C4B2A,#5A3320)' }}>
                  Вступить
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
