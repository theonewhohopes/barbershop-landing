const masters = [
  { name: "James Carter", role: "Senior Barber", exp: "10 years experience" },
  { name: "Marcus Reid", role: "Beard Specialist", exp: "7 years experience" },
  { name: "Daniel Stone", role: "Style Expert", exp: "5 years experience" },
]

export default function Masters() {
  return (
    <section id="masters" className="bg-zinc-950 text-white py-24 px-16 flex flex-col items-center">
      <p className="text-sm tracking-widest text-gray-400 mb-4">THE TEAM</p>
      <h2 className="text-4xl font-bold text-center mb-16">Our Masters</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        {masters.map((master) => (
          <div key={master.name} className="border border-gray-800 p-10 flex flex-col items-center text-center hover:border-white transition duration-300">
            <div className="w-20 h-20 rounded-full bg-gray-700 mb-6" />
            <h3 className="text-lg font-semibold mb-1">{master.name}</h3>
            <p className="text-gray-400 text-sm mb-1">{master.role}</p>
            <p className="text-gray-600 text-xs tracking-widest">{master.exp}</p>
          </div>
        ))}
      </div>
    </section>
  )
}