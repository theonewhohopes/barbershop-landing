const services = [
  { title: "Classic Cut", price: "$30", desc: "Timeless haircut tailored to your style." },
  { title: "Beard Trim", price: "$20", desc: "Clean lines and perfect shape for your beard." },
  { title: "Hot Towel Shave", price: "$35", desc: "Traditional straight razor shave experience." },
  { title: "Hair & Beard Combo", price: "$45", desc: "Full grooming package for the modern gentleman." },
]

export default function Services() {
  return (
   <section id="services" className="bg-black text-white py-24 px-16 flex flex-col items-center">
      <p className="text-sm tracking-widest text-gray-400 text-center mb-4">WHAT WE OFFER</p>
      <h2 className="text-4xl font-bold text-center mb-16">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {services.map((service) => (
          <div key={service.title} className="border border-gray-800 p-8 hover:border-white transition duration-300">
            <p className="text-2xl font-bold mb-2">{service.price}</p>
            <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}