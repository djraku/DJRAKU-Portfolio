import { motion } from "framer-motion";
import aboutImg from "@assets/generated_images/professional_dj_portrait_with_moody_lighting.png";
import { Music, Speaker, Disc } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-secondary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 border-2 border-primary/30 rounded-lg translate-x-4 translate-y-4" />
            <div className="relative rounded-lg overflow-hidden aspect-[3/4] shadow-2xl">
              <img
                src={aboutImg}
                alt="DJ Raku Portrait"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-accent font-display text-sm tracking-[0.2em] uppercase mb-4">The Artist</h3>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Bring the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Night to Life</span>
            </h2>
            
            <p className="text-gray-300 leading-relaxed mb-6 font-light text-lg">
              Based in the heart of Jaipur, DJRAKU has been setting dance floors on fire with an eclectic mix of Bollywood beats, pumping Techno, and groovy House music. With a unique ability to read the crowd and curate sonic journeys, every set is a story told through rhythm and bass.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8 font-light text-lg">
              Whether it's a high-energy club night, a destination wedding in Rajasthan, or an exclusive private party, DJRAKU brings a signature style that fuses traditional Indian melodies with modern electronic soundscapes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: Disc, label: "House", desc: "Deep & Progressive" },
                { icon: Music, label: "Bollywood", desc: "High Energy Remixes" },
                { icon: Speaker, label: "Techno", desc: "Underground Vibes" },
              ].map((item, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-lg backdrop-blur-sm hover:border-primary/50 transition-colors">
                  <item.icon className="w-8 h-8 text-primary mb-3" />
                  <h4 className="text-white font-display font-bold mb-1">{item.label}</h4>
                  <p className="text-gray-400 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
