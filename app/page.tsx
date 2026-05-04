import Hero from '../components/Hero'
import Events from '../components/Events'
import Coach from '../components/Coach'
import Footer from '../components/Footer'
import Offer from '@/components/Offer'
import Contact from '@/components/Contact'
import Sponsors from '@/components/Sponsors'
import Opinions from '@/components/Opinions'


export default function Home() {
  return (
    <div>
      <Hero />
      <Coach />
      <Events />
      <Offer />
      <Sponsors />
      <Opinions />
      <Contact />
      <Footer />
    </div>
  )
}