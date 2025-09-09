import './index.css'
import Navbar from './components/navbar/Navbar'
import Hero from './components/hero/Hero'
import Companies from './components/companies/Companies'
import Residencies from './components/residencies/Residencies'
import Value from './components/value/Value'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'

function App() {

  return (
    <>
    <div className='relative bg-black/95 '>
    <div className="absolute w-[400px] h-[400px] rounded-full bg-white/30 blur-3xl -top-10 -left-10"></div>
    <Navbar />
    <Hero />
    </div>
    <Companies />
    <Residencies />
    <Value />
    <Contact />
    <Footer />
    </>
  )
}

export default App