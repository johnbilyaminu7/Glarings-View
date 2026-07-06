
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

const Ourwork = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-6 ">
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
    </div>
  )
}

export default Ourwork
