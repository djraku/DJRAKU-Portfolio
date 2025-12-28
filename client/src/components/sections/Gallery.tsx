import { motion } from "framer-motion";
import gallery1 from "@assets/generated_images/crowd_dancing_at_a_rave.png";
import gallery2 from "@assets/generated_images/close_up_of_dj_mixer_deck.png";
import gallery3 from "@assets/generated_images/abstract_neon_light_tunnel.png";
import gallery4 from "@assets/generated_images/dark_club_atmosphere_with_neon_lights_and_silhouette_of_a_dj.png";

export default function Gallery() {
  const images = [
    { src: gallery1, span: "col-span-1 md:col-span-2 row-span-2", alt: "Crowd Energy" },
    { src: gallery2, span: "col-span-1 row-span-1", alt: "Deck Close up" },
    { src: gallery3, span: "col-span-1 row-span-1", alt: "Neon Vibes" },
    { src: gallery4, span: "col-span-1 md:col-span-2 row-span-1", alt: "Live Performance" },
  ];

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Visual <span className="text-primary">Experience</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 gap-4 h-[1000px] md:h-[600px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative group overflow-hidden rounded-xl ${img.span}`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <h3 className="text-white font-display font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{img.alt}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
