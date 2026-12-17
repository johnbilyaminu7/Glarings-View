import { motion } from "framer-motion"
import { 
  LuLayoutGrid,
  LuCpu,
  LuLightbulb,
  LuClipboardList,
  LuPackage,
  LuTruck,
 } from "react-icons/lu";


const services = [
{ id:1,
  title: "Design & Construction Services", desc:"Turning your unique visions into precise, functional blueprints and executing end-to-end structural construction with expert project management and strict safety oversight across all scales.", icon:<LuLayoutGrid className='w-6 h-6 text-slate-700'/>},
{ id:2,
  title: "ICT", desc:"Providing cutting-edge technology infrastructure, network installations, and digital solutions to  keep your business securely connected and digitally optimized.", icon:<LuCpu className='w-6 h-6 text-slate-700'/>},
{ id:3,
  title: "Consultancy", desc:"Offering expert technical guidance, strategic planning, and professional assessments to steer your multi-industry projects toward complete success.", icon:<LuLightbulb className='w-6 h-6 text-slate-700'/>},
{ id:4,
  title: "Project Manegement", desc:"Overseeing your projects from concepts to completion with strict adherence to timelines, safety, resource budgeting, and expeptional quality standards." , icon:<LuClipboardList className='w-6 h-6 text-slate-700'/>},
{ id:5,
  title: "General Supply", desc:"Delivering premium procurement services, sourcing quality industrial materials, equipments, and tailored corporate assets efficiently." , icon:<LuPackage className='w-6 h-6 text-slate-700'/>},
{ id:6,
  title: "Logistics General Contracts", desc:"Managing seamless supply chain movements, reliable distribution networks, and executing robust contractual agreements with complete transparency." , icon:<LuTruck className='w-6 h-6 text-slate-700'/>},
];


const About = () =>{
  return (
    <div>
      <motion.div
       initial={{opacity:0, y: 50}}
      whileInView={{opacity:1, y: 0 }}
      transition={{duration: 0.8, ease: 'easeOut'}}
      viewport={{once:true}}
      className="max-w-4xl mx-auto px-6 py-16 text-gray-800">
     <div className="text-center mb-12">
     <h1 className="text-4xl font-bold text-[#1a1a2e] mb-2">
      About GVC
     </h1>
     <div className="w-16 h-0.5 bg-red-600 mx-auto"></div>
     <p className="text-gray-600 text-l text-center leading-relaxed ">Glaring View Concepts Limited</p>
     
     </div>
      <div className="mb-10"></div>
      <h2 className="text-2xl text-center font-bold text-[1a1a2e] mb-4">Our Story & Introduction</h2>
      <p className="text-gray-600 text-center leading-relaxed mb-4 ">Glaring View Concepts Limited ( GVC ) is a Nigerian-based construction, engineering, and technology company registered under RC: 1906191, with its office at plot 27, Emmanuel Iwu Anyanwa Street, Wuye District, Abuja, and a branch office in maiduguri </p>
      <p className="text-gray-600 text-center leading-relaxed">GVC was establish by a team of experienced professionals with a shared vision - to deliver world-class construction, engineering, and corporate solutions that stand the test of time. From commercial landmarks to bespoke residential and institution projects, we bring technical expertise, innovation, and integrity to every engagement</p>
      <div className="w-full h-[2px] bg-gradient-to-r from-red-600 to-orange-400 mt-8"></div>
      </motion.div>
      <div className="mb-5 " ></div>
      <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 flex items-center justify-center gap-2">
        <span className="items-center-">🎯</span>Our Vision
      </h2>
      <p className="text-gray-600 max-w-4xl mx-auto text-center leading-relaxed">To deliver a world-class construction, engineering, and technology solutions that stand the test of time - built on a foundation of excellence, innovation, and client satisfaction. we are committed to creating an enabling environment where professionalism is the standard, quality is never compromised, and every client's unique vision is carefully transformed into an enduring reality that speak for itself. </p>
      
      <div className="mb-5 flex text-center justify-center  " ></div>
      <h2 className="text-2xl font-bold text-[#1a1a2e] flex items-center justify-center gap-2">
        <span className="items-center-">🚀</span>Our Mission
      </h2>
      <p className="text-gray-600 max-w-4xl mx-auto text-center leading-relaxed mb-4 ">To provide reliable, high-quality construction, engineering, and corporate solutions to every client we serve. we combine skilled expertise, quality materials, and strict project management to deliver results that meet deadlines and exceed expectations. from design and construction to consultancy, general supply, and logistics, we are commited to offering seamless, end-to-end services that create lasting value for our client, our partners, and the communities around us - one project at a time.</p>
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 flex item-center justify-center gap-2"><span>✅</span>Our Core Value</h2>
        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed px-10 mb-6">Glaring View Concept Limited is guided by the following values that drive us to create a difference in what we do:</p>
        <div className="flex flex-wrap gap-3 justify-center">{['Transparency', 'Quality', 'Innovation', 'Integrity', 'Objectives'].map((value) => (
          <span
            key={value}
            className="px-5 py-2 bg-red-600 text-white rounded-full text-sm font-semibold"
            >
              {value}
          </span>
        ))}

        </div>
        <div className="w-full max-w-2xl mx-auto h-[2px] bg-gradient-to-r from-red-600 to-orange-400 mt-8"></div>
      </div>
     
        <motion.div
          initial={{opacity:0, y: 20}}
      whileInView={{opacity:1, y: 0 }}
      transition={{duration: 0.6, delay: 0.2}}
        className="py-10 px-6 text-center bg-gray-50 ">
          <h1 className="text-4xl font-bold text-[#1a1a2e] mb-2">How can we help?</h1>
          <p className="text-gray-600 max-w-xl mx-auto">We provide end-to-end solutions tailored to your unique architectural and Building needs.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto px-6 py-10">
        {services.map((item, index) =>(
            <motion.div  
            key={item.id || index}
             initial={{opacity:0, y: 20}}
             whileInView={{opacity:1, y: 0 }}
             transition={{duration: 0.5, delay: index * 0.1}}
             viewport={{once:true}}
             className="p-8 border border-gray-200 rounded-2xl hover:shadow-lg transition-shadow duration-300 bg-white"><div className="p-3 mb-2 mx-4 bg-gray-100 border border-gray-100 rounded-xl flex items-center justify-center shrink-0">
              {item.icon}
             </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3> <p className="text-gray-600">{item.desc}</p></motion.div>
        ))}

        </div>
        
      
    </div>
  )
}
export default About
