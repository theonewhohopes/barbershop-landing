import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Masters from './components/Masters'
import Gallery from './components/Gallery'
import Contacts from './components/Contacts'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Masters />
      <Gallery />
      <Contacts />
      <Footer />
    </main>
  )
}