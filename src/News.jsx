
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

const News = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-6 ">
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

export default News
