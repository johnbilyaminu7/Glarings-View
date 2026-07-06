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
  title: "ICT", desc:"Providing cutting-edge technology infrastructure, network installations, and digital solutions to keep your business securely connected and digitally optimized.", icon:<LuCpu className='w-6 h-6 text-slate-700'/>},
{ id:3,
  title: "Consultancy", desc:"Offering expert technical guidance, strategic planning, and professional assessments to steer your multi-industry projects toward complete success.", icon:<LuLightbulb className='w-6 h-6 text-slate-700'/>},
{ id:4,
  title: "Project Manegement", desc:"Overseeing your projects from concepts to completion with strict adherence to timelines, safety, resource budgeting, and expeptional quality standards." , icon:<LuClipboardList className='w-6 h-6 text-slate-700'/>},
{ id:5,
  title: "General Supply", desc:"Delivering premium procurement services, sourcing quality industrial materials, equipments, and tailored corporate assets efficiently." , icon:<LuPackage className='w-6 h-6 text-slate-700'/>},
{ id:6,
  title: "Logistics General Contracts", desc:"Managing seamless supply chain movements, reliable distribution networks, and executing robust contractual agreements with complete transparency." , icon:<LuTruck className='w-6 h-6 text-slate-700'/>},
];
const newsEvents =[
  {
    id: 1,
    title: "Community Support",
    date: "June 30, 2026",
    image: "/IMG-20260621-WA0014.jpg",
    excerpt: "At glaring view concepts, we belive in giving back. Our recent community projects were significally designed to provide essential support to the less privilage, ensuring they have access to the basic infrastructure they need to thrive. "
  },
  {
    id: 2,
    title: "Borehole Rehabilitation Initiative",
    date: "June 22, 2026",
    image: "/IMG-20260621-WA0016.jpg",
    excerpt: "Our team has successfully mobilized to site in odo, cross river, to begin critical upgrades on local water supply infrastructure."
  },
  {
    id: 3,
    title: "Project Completion & Handover",
    date: "June 12, 2026",
    image: "/IMG-20260621-WA0018.jpg",
    excerpt: "We are proud to announce the successful completion of the rehabilitation project, providing raliable and sustainable water access to the community"
  },
  {
    id: 4,
    title: "Water Infrastructure Rehabilitation",
    date: "May 30, 2026",
    image: "/Notes_260623_134047_426.jpg",
    excerpt: "Sucessfully completed the emd-to-end rehabilitation of community water systems. This project prioritized sustainable engineerimg and reliable access to clean water for the local population."
  },
  {
    id: 5,
    title: "Borehole Rehabilitation Initiative",
    date: "May 15, 2026",
    image: "/Notes_260623_134645_878.jpg",
    excerpt: "Our team successfully  mobilized to site to begin critical upgrades on local water supply infrastructure, ensuring longevity and consistent community."
  },
  {
    id: 6,
    title: "Advanced Drainage & Soakaway System",
    date: "May 2, 2026",
    image: "/Notes_260623_134519_a8c.jpg",
    excerpt: "We also have designed and constructed a durable, high-capacity soakaway system to manage site drainage efficiently. Our team ensured the structure was build to last, focusing on proper soil excavation and reinforced masonry to provide a reliable, long-term solution for the facility."
  },
]
const projects = [
  {
    icon: '🏗️',
    title: 'Classroom Block Construction',
    location: 'Odo, Cross River, Nigeria',
    date: 'March 30, 2026',
    description: 'GVC successfully designed and constructured a durable classroom block in Odo, Cross River State, built with quality materials and finishedto a high standard.',
  },
  {
    icon: '💧',
    title: 'Borehole & Water Facility Rehabilitation',
    location: 'Kadan Dani, Kano, Nigeria',
    date: 'May 30, 2026',
    description: 'Our team rehabilitated and upgraded a communitywater facility including borehole repairs, water tank installation, and sanitation structure construction.',
  },
  {
    icon: '🔨',
    title: 'Water Infrastructure Rehabilitation',
    location: 'Odo, Cross River, Nigeria',
    date: 'April 30, 2026',
    description: 'Successfully completed the end-to-end rehabilitation of community water system, priortizing sustainable engineering and reliable access to clean water.',
  },
]

const Content = () =>{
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
      <p className="text-gray-600 text-center leading-relaxed mb-4 ">Glaring View Concepts Limited ( GVC ) is a Nigerian-based construction, engineering, and technology company registered under RC: 1906191, with its office at plot 27, Emmaunel Iwu Anyanwa Street, Wuye District, Abuja, and a branch office in maiduguri </p>
      <p className="text-gray-600 text-center leading-relaxed">GVC was establish by a team of experienced professionals with a shared vision - to deliver world-class construction, engineering, and corporate solutions that stand the test of time. from commercial landmarks to bespoke residential and institution projects, we bring technical expertise, innovation, and integrity to every engagement</p>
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
          <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="mb-10">
         <h1 className="text-4xl font-bold text-[#1a1a2e] mb-2 ">Our Work</h1>
         <p className="text-gray-500 text-lg ">GVC's Projects and on-ground</p>
         <div className="w-16 h-1 bg-red-600 mt-4"></div>
          </div>
          <div className="bg-gray-100 rounded-xl p-8">
            <p className="font-semibold text-gray-800 text-base leading-relaxed mb-2 ">GVC worked closely with partner communities and government agencies to deliver quality constrctuion and infrastructure solutions professionally and on time.</p>
            <p className="text-gray-600 mb-8 ">Our key completed projects included:</p>
           {projects.map((projects, index) =>(
            <div key={index} className="mb-10">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-xl mb-3">
             {projects.icon}
            </div>
            <h2 className="text-xl font-bold text-red-600 mb-1">{projects.title}</h2>
            <p className="text-sm text-gray-400 mb-3">{projects.location} &nbsp;|&nbsp; 📅 {projects.date}</p>
            <p className="text-gray-600 leading-relaxed">{projects.Description}</p>
            {index < projects.length -1 && (
              <div className="w-full h-[1px] bg-gray-300 mt-8"></div>
            )}
            </div>
           ))}
          </div>
        </div>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-2 text-center text-red-600 ">News & Events</h2>
           <p className="text-center mb-1 text-xl text-gray-600 max-w-xl mx-auto">Latest Updates and Upcoming Activities</p> <br />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsEvents.map((item) => (
              <div key={item.id} className="bg-whiterounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden boreder boredr-gray-100">
                <img src={item.image} alt={item.title} className="w-full h-56 object-cover"/>
                <div className="p-6"><span className="text-sm text-blue-600 font-medium">{item.date}</span>
                <h3 className="text-xl font-semibold mt-2 mb-3 text-gray-800">{item.title}</h3>
                <p className=" text-gray-600 mb-4">{item.excerpt}</p>
                <button className="Text-blue-700 font-semibold hover:underline">Read More</button>
                </div>
              </div>
            ))}
          </div>
          </div>
        </section>
      
    </div>
  )
}
export default Content
