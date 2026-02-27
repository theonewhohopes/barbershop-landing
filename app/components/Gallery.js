const photos = [
  { id: 1, label: "Classic Cut" },
  { id: 2, label: "Beard Styling" },
  { id: 3, label: "Hot Shave" },
  { id: 4, label: "Modern Fade" },
  { id: 5, label: "Texture Cut" },
  { id: 6, label: "Full Grooming" },
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-black text-white py-24 px-16 flex flex-col items-center">
      <p className="text-sm tracking-widest text-gray-400 mb-4">OUR WORK</p>
      <h2 className="text-4xl font-bold text-center mb-16">Gallery</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl w-full">
        {photos.map((photo) => (
          <div key={photo.id} className="bg-zinc-900 h-64 flex items-end p-5 hover:bg-zinc-800 transition duration-300 cursor-pointer">
            <p className="text-sm tracking-widest text-gray-400">{photo.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}