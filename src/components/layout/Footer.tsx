'use client'

const links = [
  { title:'Услуги',          items:['База исполнителей','Помощь заказчикам','Участие в торгах','Юридическая защита','Финансовая проверка'] },
  { title:'Ассоциация',      items:['О нас','Руководство','Участники','Проекты','Новости'] },
  { title:'Законодательство',items:['44-ФЗ','223-ФЗ','ДНР / ЛНР','Документы'] },
]

export default function Footer() {
  return (
    <footer style={{ background:'linear-gradient(135deg, #2C1810 0%, #3D2215 100%)' }} className="text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                style={{ background:'linear-gradient(135deg,#C9A84C,#A88930)' }}>
                <span className="font-display text-white text-sm">НСП</span>
              </div>
              <div>
                <div className="font-sans font-semibold text-sm text-[#FAF7F2]">Ассоциация «НСП»</div>
                <div className="font-mono text-[9px] tracking-widest uppercase" style={{ color:'rgba(201,168,76,0.55)' }}>
                  Нац. стратегическое партнёрство
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color:'rgba(250,247,242,0.50)' }}>
              Объединяем участников строительного рынка России с 2010 года. Работаем по 44-ФЗ и 223-ФЗ.
            </p>
            <div className="space-y-2.5">
              {[['Тел.','+7 (495) 000-00-00'],['Email','info@nsp-association.ru'],['Адрес','г. Москва, ул. Строителей, д. 1']].map(([k,v])=>(
                <div key={k} className="flex items-center gap-3 text-sm">
                  <span className="font-mono text-[10px] w-12" style={{ color:'rgba(201,168,76,0.45)' }}>{k}</span>
                  <span style={{ color:'rgba(250,247,242,0.55)' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {links.map(s=>(
            <div key={s.title}>
              <h4 className="font-mono text-[10px] tracking-widest uppercase mb-5" style={{ color:'rgba(201,168,76,0.50)' }}>{s.title}</h4>
              <ul className="space-y-3">
                {s.items.map(l=>(
                  <li key={l}>
                    <a href="#" className="text-sm transition-colors duration-200"
                      style={{ color:'rgba(250,247,242,0.45)' }}
                      onMouseEnter={e=>(e.currentTarget.style.color='#C9A84C')}
                      onMouseLeave={e=>(e.currentTarget.style.color='rgba(250,247,242,0.45)')}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t py-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor:'rgba(201,168,76,0.15)' }}>
          <p className="font-mono text-xs" style={{ color:'rgba(250,247,242,0.30)' }}>
            © {new Date().getFullYear()} Ассоциация «НСП». Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            {['Политика конфиденциальности','Реквизиты'].map(l=>(
              <a key={l} href="#" className="font-mono text-xs transition-colors"
                style={{ color:'rgba(250,247,242,0.30)' }}>{l}</a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-jade animate-pulse" />
            <span className="font-mono text-xs" style={{ color:'rgba(250,247,242,0.30)' }}>Система онлайн</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
