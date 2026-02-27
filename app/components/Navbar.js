export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 py-6 bg-black/80 backdrop-blur-sm text-white">
      <h1 className="text-lg font-bold tracking-[0.3em]">BLADE & CO</h1>
      <ul className="hidden md:flex gap-10 text-sm tracking-widest text-gray-300">
        <li className="hover:text-white cursor-pointer transition">
          <a href="#services">SERVICES</a>
        </li>
        <li className="hover:text-white cursor-pointer transition">
          <a href="#masters">MASTERS</a>
        </li>
        <li className="hover:text-white cursor-pointer transition">
          <a href="#gallery">GALLERY</a>
        </li>
        <li className="hover:text-white cursor-pointer transition">
          <a href="#contacts">CONTACTS</a>
        </li>
      </ul>
      <button className="hidden md:block border border-white text-white px-6 py-2 text-xs tracking-widest hover:bg-white hover:text-black transition duration-300">
        BOOK NOW
      </button>
      <button className="md:hidden border border-white text-white px-4 py-2 text-xs tracking-widest">
        MENU
      </button>
    </nav>
  )
}