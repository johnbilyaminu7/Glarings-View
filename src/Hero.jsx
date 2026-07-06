import {  motion } from "framer-motion"

const hero = () => {
  return (
    <section className='flex flex-col md:flex-row items-center justify-center pt-6 pb-8 gap-2 px-6 md:text-left max-w-7xl mx-auto mt-20'>
        <div className=" flex-1 text-center md:text-left md:pt-0">
      <motion.div
      initial={{opacity:0.7, scale: 0.95}}
      animate={{
        opacity:[0.7, 1, 0.7],
         scale:[ 0.95, 1.05, 0.95] }}
      transition={{
        duration: 3,
        repeat:Infinity,
        ease: "easeInOut"
      }}
      className='inline-block px-3 py-1 mb-6 border border-gray-200 rounded-full text-sm text-gray-600 bg-white  shadow-sm'>where result-oriented planning meets reality</motion.div>
      <motion.h3
       initial={{opacity:0, y: 20}}
      animate={{opacity:1, y: 0 }}
      transition={{duration: 0.8, delay:0.2}}
      className="text-3xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">Building And <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D52B3A] to-orange-600">Transforming Complex Visions</span></motion.h3>
      <motion.p 
       initial={{opacity:0, y: -20}}
      animate={{opacity:1, y: 0 }}
      transition={{duration: 0.8, delay:0.4}}
      className="max-w-2xl text-lg md:text-xl text-gray-600 mb-10">From precision engineering and project management to general contracts and technology development, we deliver top-tier, structure corporate solution within efficient timelines.
      </motion.p>
      </div>

        <div className="flex-1 w-full max-w-sm py-10 px-6 flex  pt-0 justify-center">
          <motion.div 
       initial={{opacity:0, scale: 0.9}}
      whileInView={{opacity:1, scale: 1 }}
      transition={{duration: 0.6}}
      viewport={{once:true}}
      className="max-w-lg w-full shadow-2xl rounded-2xl overflow-hidden border-4 border-red-100">
        <img src="Adobe Express - file-1.png" alt="Company Profile" className="w-full h-25 w-50 object-cover"/>
      </motion.div>
        </div>
        
    </section>
  )
}

export default hero
