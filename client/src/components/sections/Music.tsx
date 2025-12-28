import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { useState } from "react";
import deckImg from "@assets/generated_images/close_up_of_dj_mixer_deck.png";

export default function Music() {
  const tracks = [
    { title: "Jaipur Nights (Original Mix)", genre: "Progressive House", duration: "4:20" },
    { title: "Desert Storm (Tech Remix)", genre: "Techno", duration: "6:15" },
    { title: "Royal Bass", genre: "Bollywood / Trap", duration: "3:45" },
    { title: "Pink City Grooves", genre: "Deep House", duration: "5:10" },
  ];

  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <section id="music" className="py-24 bg-card/50 relative">
      <div className="absolute inset-0 z-0 opacity-10">
        <img src={deckImg} alt="Background" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-background/90 z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Latest <span className="text-secondary">Tracks</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">Experience the sound of Rajasthan reimagined.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square bg-gradient-to-br from-primary to-secondary rounded-2xl p-1 shadow-[0_0_50px_rgba(59,130,246,0.3)]"
          >
            <div className="w-full h-full bg-black rounded-xl overflow-hidden relative group">
              <img src={deckImg} alt="Album Art" className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:scale-110 hover:bg-white/20 transition-all">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
                <h3 className="text-2xl text-white font-display font-bold">Jaipur Nights EP</h3>
                <p className="text-primary font-medium">Out Now</p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-4">
            {tracks.map((track, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`flex items-center justify-between p-4 rounded-lg border transition-all cursor-pointer ${
                  playing === idx 
                    ? "bg-white/10 border-primary/50" 
                    : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10"
                }`}
                onClick={() => setPlaying(playing === idx ? null : idx)}
              >
                <div className="flex items-center gap-4">
                  <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    playing === idx ? "bg-primary text-white" : "bg-white/10 text-gray-400 hover:text-white"
                  }`}>
                    {playing === idx ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                  </button>
                  <div>
                    <h4 className={`font-display font-medium ${playing === idx ? "text-primary" : "text-white"}`}>{track.title}</h4>
                    <p className="text-xs text-gray-500">{track.genre}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex space-x-0.5 items-end h-4">
                     {/* Fake visualizer */}
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-1 bg-primary/50 rounded-t-sm ${playing === idx ? 'animate-pulse' : ''}`}
                        style={{ height: playing === idx ? `${Math.random() * 100}%` : '20%' }}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-400 font-mono">{track.duration}</span>
                </div>
              </motion.div>
            ))}
            
            <div className="pt-6">
              <div className="flex gap-4">
                <iframe 
                  width="100%" 
                  height="166" 
                  scrolling="no" 
                  frameBorder="no" 
                  allow="autoplay" 
                  src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/293&color=%23d946ef&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
                  className="rounded-lg opacity-80 hover:opacity-100 transition-opacity"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
