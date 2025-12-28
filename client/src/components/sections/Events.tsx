import { motion } from "framer-motion";
import { Calendar, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Events() {
  const events = [
    {
      date: "28",
      month: "DEC",
      title: "Neon New Year's Eve",
      location: "Blackout Club, Jaipur",
      time: "10:00 PM",
      status: "Selling Fast"
    },
    {
      date: "05",
      month: "JAN",
      title: "Sunday Sundowner",
      location: "Padao, Nahargarh Fort",
      time: "05:00 PM",
      status: "Tickets Available"
    },
    {
      date: "14",
      month: "JAN",
      title: "Makar Sankranti Bash",
      location: "Private Estate, Jaipur",
      time: "02:00 PM",
      status: "Sold Out"
    }
  ];

  return (
    <section id="events" className="py-24 bg-background relative">
       <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
       
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">Upcoming <span className="text-accent">Gigs</span></h2>
            <p className="text-gray-400 font-light">Don't miss the next drop.</p>
          </div>
          <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white">View All Past Dates</Button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-card border border-white/5 rounded-xl p-6 md:p-8 hover:border-primary/50 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-center min-w-[80px] group-hover:border-primary/50 transition-colors">
                    <span className="block text-2xl font-bold text-white font-display">{event.date}</span>
                    <span className="block text-xs text-primary tracking-widest font-bold">{event.month}</span>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-white font-display mb-2 group-hover:text-primary transition-colors">{event.title}</h3>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-gray-400 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-secondary" />
                        {event.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-accent" />
                        {event.time}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto">
                  <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    event.status === "Sold Out" ? "bg-red-500/20 text-red-500" : "bg-green-500/20 text-green-500"
                  }`}>
                    {event.status}
                  </div>
                  <Button className={`w-full md:w-auto ${
                    event.status === "Sold Out" 
                    ? "bg-white/5 text-gray-500 cursor-not-allowed hover:bg-white/5" 
                    : "bg-white text-black hover:bg-gray-200"
                  }`}>
                    {event.status === "Sold Out" ? "Waitlist" : "Buy Tickets"}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
