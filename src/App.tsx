import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Services } from './components/sections/Services'
// import { Process } from './components/sections/Process'
// import { CTABanner } from './components/sections/CTABanner'
import { Contact } from './components/sections/Contact'

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-terracotta focus:px-5 focus:py-3 focus:text-white"
      >
        Vai al contenuto principale
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        {/* <Process /> */}
        {/* <CTABanner /> */}
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
