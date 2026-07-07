import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import Process from '@/components/sections/Process'
import Members from '@/components/sections/Members'
import Geography from '@/components/sections/Geography'
import Trust from '@/components/sections/Trust'
import Leadership from '@/components/sections/Leadership'
import News from '@/components/sections/News'
import ContactCTA from '@/components/sections/ContactCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Process />
      <Members />
      <Geography />
      <Trust />
      <Leadership />
      <News />
      <ContactCTA />
    </>
  )
}
