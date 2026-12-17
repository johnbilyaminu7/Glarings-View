import { useState, useEffect } from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import About from './About'
import OurWork from './Ourwork'
import News from './News'
import Footer from './Footer'
import Contact from './Contact'
import {Element} from 'react-scroll'

const App = () => {
  const [scrollGlow, setScrollGlow] = useState('top')
  useEffect(() =>
  {
    const handlescroll =() => {
      if (window.scrollY > 500) {
        setScrollGlow('scrolled')
      } else{
        setScrollGlow('top')
      }
    }
    window.addEventListener('scroll', handlescroll)
    return() => window.removeEventListener('scroll', handlescroll)
  }, [])
  return (
    <div className='bg-[#FAFAFA] flex flex-col relative overflow-hidden min-h-screen w-full'>
      <div className=' absolute top-0 left-0 right-0 w-[600px] h-[600px] bg-red-400 rounded-full mix-blend-multiply filter blur-[150px] opacity-40'></div>
      <div className='absolute top-[600px] right-[-100px]  w-[600px] h-[500px] bg-[#ddb785] rounded-full mix-blend-multiply filter blur-[150px] opacity-30'></div>
    <div className='relative z-10'>
        <Navbar scrollState={scrollGlow} />
        <Element name="Home">
          <Hero/>
        </Element>
        <Element name="About">
          <About/>
        </Element>
        <Element name="News">
          <News/>
        </Element>
        <Element name="Our Work">
          <OurWork/>
        </Element>
        <Element name="Contact">
          <Contact/>
        </Element>
        <Footer/>
        </div>
    </div>
  )
}

export default App
