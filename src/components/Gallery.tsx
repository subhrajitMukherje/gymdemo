import { galleryImages } from '@/business';

export function Gallery() {
  return (
    <section id="gallery" className="bg-jet-800 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-display text-2xl tracking-widest text-neon">GALLERY</p>
        <h2 className="mt-1 font-display text-4xl text-white md:text-5xl">Inside the gym</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {galleryImages.map((img) => (
            <div key={img.src} className="group overflow-hidden rounded-xl">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
