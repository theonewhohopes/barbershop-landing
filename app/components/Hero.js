export default function Hero() {
  return (
    <section className="bg-black text-white min-h-screen flex flex-col items-center justify-center text-center px-5">
      <p className="text-sm tracking-widest text-gray-400 mb-4">PREMIUM BARBERSHOP</p>
      <h1 className="text-6xl font-bold mb-6">The Art of<br />The Cut</h1>
      <p className="text-gray-400 max-w-md mb-10">
        Experience the finest grooming in the city. Our master barbers bring precision, style, and tradition to every cut.
      </p>
      <button className="border border-white text-white px-8 py-3 text-sm tracking-widest hover:bg-white hover:text-black transition duration-300">
  BOOK APPOINTMENT
</button>
    </section>
  )
}