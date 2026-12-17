import { useState } from "react";

const newsEvents = [
  {
    id: 1,
    title: "Community Support",
    date: "June 30, 2026",
    dateTime: "2026-06-30",
    category: "Community",
    image: "/IMG-20260621-WA0014.jpg",
    excerpt:
      "At Glaring View Concepts, we believe in giving back. Our recent community projects were designed to provide essential support to people in need and help them access the basic infrastructure they need to thrive.",
  },
  {
    id: 2,
    title: "Borehole Rehabilitation Initiative",
    date: "June 22, 2026",
    dateTime: "2026-06-22",
    category: "Water",
    image: "/IMG-20260621-WA0016.jpg",
    excerpt:
      "Our team has mobilized to a site in Odu, Cross River, to begin critical upgrades to local water supply infrastructure.",
  },
  {
    id: 3,
    title: "Project Completion & Handover",
    date: "June 12, 2026",
    dateTime: "2026-06-12",
    category: "Water",
    image: "/IMG-20260621-WA0018.jpg",
    excerpt:
      "We are proud to announce the successful completion of the rehabilitation project, providing reliable and sustainable water access to the community.",
  },
  {
    id: 4,
    title: "Water Infrastructure Rehabilitation",
    date: "May 30, 2026",
    dateTime: "2026-05-30",
    category: "Infrastructure",
    image: "/Notes_260623_134047_426.jpg",
    excerpt:
      "We successfully completed the end-to-end rehabilitation of community water systems. This project prioritized sustainable engineering and reliable access to clean water.",
  },
  {
    id: 5,
    title: "Borehole Rehabilitation Initiative",
    date: "May 15, 2026",
    dateTime: "2026-05-15",
    category: "Water",
    image: "/Notes_260623_134645_878.jpg",
    excerpt:
      "Our team mobilized to begin critical upgrades to local water supply infrastructure, helping ensure reliable service for the community.",
  },
  {
    id: 6,
    title: "Advanced Drainage & Soakaway System",
    date: "May 2, 2026",
    dateTime: "2026-05-02",
    category: "Infrastructure",
    image: "/Notes_260623_134519_a8c.jpg",
    excerpt:
      "We designed and constructed a durable, high-capacity soakaway system to manage site drainage efficiently. The structure was built for long-term reliability, with careful soil excavation and reinforced masonry.",
  },
];

const categories = ["All", "Community", "Water", "Infrastructure"];

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedItems, setExpandedItems] = useState([]);

  const filteredNews =
    selectedCategory === "All"
      ? newsEvents
      : newsEvents.filter((item) => item.category === selectedCategory);

  const toggleItem = (id) => {
    setExpandedItems((current) =>
      current.includes(id)
        ? current.filter((itemId) => itemId !== id)
        : [...current, id]
    );
  };

  return (
    <section id="News" className="min-h-screen bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-2 text-center text-4xl font-bold text-red-600">
          News & Events
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-center text-xl text-gray-600">
          Latest Updates and Upcoming Activities
        </p>

        <div
          className="mb-10 flex flex-wrap justify-center gap-3"
          aria-label="Filter news by category"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`rounded-full px-4 py-2 font-normal transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 ${
                selectedCategory === category
                  ? "bg-red-100 text-red-700"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredNews.map((item) => {
            const isExpanded = expandedItems.includes(item.id);

            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <time
                      dateTime={item.dateTime}
                      className="text-sm font-medium text-blue-700"
                    >
                      {item.date}
                    </time>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mb-3 mt-2 text-xl font-semibold text-gray-800">
                    {item.title}
                  </h3>

                  <p className="mb-4 text-gray-600">
                    {isExpanded
                      ? item.excerpt
                      : `${item.excerpt.slice(0, 110)}…`}
                  </p>

                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isExpanded}
                    className="rounded font-semibold text-blue-700 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    {isExpanded ? "Read Less" : "Read More"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default News;