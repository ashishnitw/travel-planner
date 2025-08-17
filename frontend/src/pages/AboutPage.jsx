// src/pages/AboutPage.jsx
export default function AboutPage() {
  const team = [
    { name: "Sophia Lee", role: "CEO", img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { name: "James Carter", role: "Operations", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Olivia Brown", role: "Designer", img: "https://randomuser.me/api/portraits/women/68.jpg" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 font-sans">
      {/* Hero */}
      <section className="py-20 px-6 text-center border-b border-gray-200">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About TravelMate</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          We help travelers plan memorable trips with ease and minimal hassle.
        </p>
      </section>

      {/* Our Story */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center border-b border-gray-200">
        <p className="text-gray-600 leading-relaxed mb-4">
          TravelMate is built on the idea that traveling should be effortless. Our platform
          enables you to discover destinations, plan itineraries, and enjoy every trip.
        </p>
        <p className="text-gray-600 leading-relaxed">
          With a minimalistic and user-friendly design, we ensure your planning experience is
          seamless and enjoyable.
        </p>
      </section>

      {/* Team Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {team.map((member, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition text-center"
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-32 h-32 mx-auto rounded-full mb-4 border border-gray-300 object-cover"
            />
            <h3 className="text-lg font-medium">{member.name}</h3>
            <p className="text-gray-500">{member.role}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
