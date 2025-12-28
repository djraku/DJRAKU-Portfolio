import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/dark_club_atmosphere_with_neon_lights_and_silhouette_of_a_dj.png";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="DJ Performing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-primary font-display tracking-[0.2em] text-sm md:text-lg mb-4 uppercase font-bold">
            Jaipur • Rajasthan
          </h2>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 tracking-tighter mix-blend-overlay opacity-90">
            DJ<span className="text-primary text-glow">RAKU</span>
          </h1>
          <p className="font-body text-gray-300 text-lg md:text-2xl mb-10 max-w-2xl mx-auto tracking-wide font-light">
            Electronic • Bollywood • House • Techno
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link to="music" smooth={true} duration={500}>
              <Button size="lg" className="bg-primary text-white hover:bg-primary/80 border-none rounded-full px-8 py-6 text-lg font-display tracking-wider uppercase shadow-[0_0_20px_rgba(217,70,239,0.5)]">
                Listen Now
              </Button>
            </Link>
            <Link to="contact" smooth={true} duration={500}>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:border-white rounded-full px-8 py-6 text-lg font-display tracking-wider uppercase backdrop-blur-sm">
                Book a Show
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-gray-400 text-xs tracking-[0.3em] uppercase mb-2">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
