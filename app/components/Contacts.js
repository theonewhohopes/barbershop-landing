export default function Contacts() {
  return (
   <section id="contacts" className="bg-zinc-950 text-white py-24 px-16 flex flex-col items-center">
      <p className="text-sm tracking-widest text-gray-400 mb-4">FIND US</p>
      <h2 className="text-4xl font-bold text-center mb-16">Contacts</h2>
      <div className="grid grid-cols-3 gap-16 max-w-5xl w-full text-center">
        <div>
          <p className="text-xs tracking-widest text-gray-400 mb-3">ADDRESS</p>
          <p className="text-sm">123 Main Street</p>
          <p className="text-sm text-gray-400">New York, NY 10001</p>
        </div>
        <div>
          <p className="text-xs tracking-widest text-gray-400 mb-3">HOURS</p>
          <p className="text-sm">Mon — Sat: 9am — 8pm</p>
          <p className="text-sm text-gray-400">Sun: 10am — 6pm</p>
        </div>
        <div>
          <p className="text-xs tracking-widest text-gray-400 mb-3">CONTACT</p>
          <p className="text-sm">+1 (212) 555-0147</p>
          <p className="text-sm text-gray-400">hello@bladeandco.com</p>
        </div>
      </div>
    </section>
  )
}