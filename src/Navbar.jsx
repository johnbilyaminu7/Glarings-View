import {useState} from "react"
import { HiMenu, HiX } from "react-icons/hi"
import { Link as ScrollLink } from "react-scroll"
import {motion, AnimatePresence} from "framer-motion"

const Navbar = ({scrollState}) => {
  const[IsOpen, setIsOpen] = useState(false)
  const isScrolled = scrollState === 'scrolled'
  return (
    <nav className={`flex fixed top-0 z-50 w-full items-center justify-between px-4 py-4 transition-all duration-500 ${
      isScrolled 
        ? 'bg-[#0F172A]/95 backdrop-blur-lg border-b border-red-500/20 shadow-[0_8px_32px_0_rgba(239,68,68,0.15)]' 
        : 'bg-[#0F172A]/60 backdrop-blur-md border-b border-gray-100/10'
    }`}>
    <div className='flex  item-center gap-3 min-w-0'>
      <img src="Adobe Express - file-1.png" className="h-8 w-8" alt="Logo" />
      <span className="text-xl font-bold text-white truncate">Glaring View Concepts Ltd</span>
    </div>
    <AnimatePresence>
      {IsOpen && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          className="md:hidden absolute top-16 left-0 w-full h-screen bg-[#0F172A] border-b border-gray-100"
        >
          <div className="flex flex-col text-center text-xl gap-7 p-10">
            <ScrollLink to="Home" smooth={true} duration={500} className="hover:text-red-400 text-white cursor-pointer transition-colors duration-300" onClick={() => setIsOpen(false)}>
              Home
            </ScrollLink>
            <ScrollLink to="About" smooth={true} duration={500} className="hover:text-red-400 text-white cursor-pointer transition-colors duration-300" onClick={() => setIsOpen(false)}>
              About
            </ScrollLink>
            <ScrollLink to="News" smooth={true} duration={500} className="hover:text-red-400 text-white cursor-pointer transition-colors duration-300" onClick={() => setIsOpen(false)}>
              News
            </ScrollLink>
            <ScrollLink to="Our Work" smooth={true} duration={500} className="hover:text-red-400 text-white cursor-pointer transition-colors duration-300" onClick={() => setIsOpen(false)}>
              Our Work
            </ScrollLink>
            <ScrollLink to="Contact" smooth={true} duration={500} className="hover:text-red-400 text-white cursor-pointer transition-colors duration-300" onClick={() => setIsOpen(false)}>
              Contact Us
            </ScrollLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    <div className="flex items-center gap-8">
    <div className="hidden md:flex gap-8 text-lg text-white font-medium ">
<ScrollLink to="Home" smooth={true} duration={500} className="hover:text-red-400 cursor-pointer transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-400 after:transition-all after:duration-300 hover:after:w-full">Home</ScrollLink>
<ScrollLink to="About" smooth={true} duration={500} className="hover:text-red-400 cursor-pointer transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-400 after:transition-all after:duration-300 hover:after:w-full">About</ScrollLink>
<ScrollLink to="News" smooth={true} duration={500} className="hover:text-red-400 cursor-pointer transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-400 after:transition-all after:duration-300 hover:after:w-full">News</ScrollLink>
<ScrollLink to="Our Work" smooth={true} duration={500} className="hover:text-red-400 cursor-pointer transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-400 after:transition-all after:duration-300 hover:after:w-full">Our Work</ScrollLink>
<ScrollLink to="Contact" smooth={true} duration={500} className="hover:text-red-400 cursor-pointer transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-400 after:transition-all after:duration-300 hover:after:w-full">Contact Us</ScrollLink>
    </div>
    <button className="text-3xl focus:outline-none md:hidden  text-white" onClick={()=> setIsOpen(!IsOpen)}>{IsOpen ? <HiX /> : <HiMenu/>} </button>
    </div>
    </nav>
  )
}

export default Navbar
