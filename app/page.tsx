"use client";

import {
  ArrowRight,
  MapPin,
  Star,
  Wifi,
  UtensilsCrossed,
  Dumbbell,
  Sparkles,
  Instagram,
  Linkedin,
  Calendar,
  Users,
  Mail,
  Waves,
  Phone,
  Anchor,
  GlassWater,
  Leaf,
  X
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = ["all", "COMFORT", "PREMIUM", "LUXURY"];

  const suites = [
    {
      id: 1,
      name: "Deluxe Garden Room",
      category: "COMFORT",
      description: "Wake up to the scent of tropical flowers. A perfect blend of nature and comfort.",
      price: "$189",
      image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Ocean View Horizon",
      category: "PREMIUM",
      description: "Uninterrupted views of the turquoise sea with a private infinity pool.",
      price: "$289",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "The Royal Penthouse",
      category: "LUXURY",
      description: "The crown jewel of Grand Resort. 24/7 butler service and absolute privacy.",
      price: "$549",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  const filteredSuites =
    selectedCategory === "all"
      ? suites
      : suites.filter((suite) => suite.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#1A1A1A] font-sans relative selection:bg-black selection:text-white">

      {/* 0. GRAINY TEXTURE */}
      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* 1. BOOKING MODAL (POPUP) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-xl rounded-[3rem] p-12 shadow-2xl overflow-hidden"
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-gray-400 hover:text-black transition">
                <X size={24} />
              </button>
              <div className="text-center mb-10">
                <h3 className="text-3xl font-serif italic mb-2">Reserve Your Sanctuary</h3>
                <p className="text-gray-400 text-sm font-light uppercase tracking-widest">Select dates to check availability</p>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest">Check-In</label>
                    <input type="date" className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-black transition" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest">Check-Out</label>
                    <input type="date" className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-black transition" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest">Guests & Rooms</label>
                  <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-black transition appearance-none">
                    <option>02 Adults, 01 Room</option>
                    <option>04 Adults, 02 Rooms</option>
                    <option>Family Suite (Custom)</option>
                  </select>
                </div>
                <button className="w-full bg-black text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs hover:bg-amber-900 transition-colors shadow-xl">
                  Confirm Availability
                </button>
                <p className="text-[9px] text-center text-gray-400 font-light italic">No charges will be made at this stage.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. NAVIGATION */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/80 backdrop-blur-xl py-4 shadow-sm border-b border-gray-100" : "bg-transparent py-8 text-white"
      }`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div className="font-bold tracking-widest text-xl uppercase italic font-serif">Grand Resort</div>
          <div className="hidden md:flex gap-10 text-[10px] font-black uppercase tracking-[0.25em] items-center">
            <a href="#suites" className="hover:text-amber-700 transition">Suites</a>
            <a href="#dining" className="hover:text-amber-700 transition">Dining</a>
            <a href="#wellness" className="hover:text-amber-700 transition">Wellness</a>
            <button
              onClick={() => setIsModalOpen(true)}
              className={`${isScrolled ? "bg-black text-white" : "bg-white text-black"} px-10 py-3 rounded-full transition-all hover:scale-105 shadow-xl font-bold tracking-widest text-[10px] uppercase`}
            >
              Book Your Stay
            </button>
          </div>
        </div>
      </nav>

      {/* 3. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div initial={{scale: 1.2}} animate={{scale: 1}} transition={{duration: 3}} className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1544124499-58912cbddaad?q=80&w=2000" className="w-full h-full object-cover brightness-[0.4]" alt="Hero" />
        </motion.div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[12px] font-light tracking-[0.6em] uppercase mb-8">
            Paradise Found • Maldives
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} className="text-6xl md:text-9xl font-serif italic mb-10 leading-tight">
            Escape to <br /> Elegance
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex justify-center">
            <div className="w-px h-24 bg-gradient-to-b from-white to-transparent"></div>
          </motion.div>
        </div>
      </section>

      {/* 4. BOOKING BAR (Triggers Modal) */}
      <section className="relative z-20 -mt-12 max-w-6xl mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-2xl shadow-2xl rounded-[2rem] p-10 grid grid-cols-1 md:grid-cols-4 gap-10 items-end border border-white">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-amber-800 uppercase tracking-widest flex items-center gap-2"><Calendar size={12}/> Check-In</label>
              <div className="w-full border-b border-gray-100 pb-2 text-sm text-gray-400">Select Date</div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-amber-800 uppercase tracking-widest flex items-center gap-2"><Calendar size={12}/> Check-Out</label>
              <div className="w-full border-b border-gray-100 pb-2 text-sm text-gray-400">Select Date</div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-amber-800 uppercase tracking-widest flex items-center gap-2"><Users size={12}/> Guests</label>
              <div className="w-full border-b border-gray-100 pb-2 text-sm text-gray-400">02 Adults</div>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-black text-white h-14 rounded-xl font-bold tracking-widest uppercase text-[10px] hover:bg-amber-900 transition-colors"
            >
              Check Availability
            </button>
        </div>
      </section>

      {/* 5. THE EXPERIENCE */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div initial={{opacity:0, x:-50}} whileInView={{opacity:1, x:0}} transition={{duration:1}} className="space-y-8">
            <span className="text-amber-800 font-serif italic text-xl tracking-widest">Our Philosophy</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">Unrivaled <br /> Tranquility</h2>
            <p className="text-gray-500 text-lg leading-relaxed font-light max-w-md">
              Humne Grand Resort ko ek aise sthan ke roop mein design kiya hai jahan samay thahar jata hai. Hamara focus sirf luxury par nahi, balki aapke sukoon par hai.
            </p>
            <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest group">
              Explore Our Services <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all"><ArrowRight size={14}/></div>
            </button>
          </motion.div>
          <motion.div initial={{opacity:0, scale:0.9}} whileInView={{opacity:1, scale:1}} transition={{duration:1}} className="relative group">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1000" className="w-full h-[600px] object-cover group-hover:scale-105 transition duration-1000" alt="Experience" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. DINING SECTION */}
      <section id="dining" className="py-32 bg-[#121212] text-white px-8 overflow-hidden rounded-[4rem] mx-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000" className="rounded-2xl h-64 w-full object-cover mt-12" alt="Food" />
                <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000" className="rounded-2xl h-64 w-full object-cover" alt="Drink" />
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <span className="text-amber-500 font-serif italic text-xl">Gastronomy</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Culinary <br /> Masterpieces</h2>
              <p className="text-gray-400 font-light leading-relaxed">
                Hamare Michelin-star chefs aapke liye duniya bhar ke flavors ko ek naye roop mein pesh karte hain. Samundar ke kinare candle-light dinner ka anubhav kijiye.
              </p>
              <div className="flex gap-10">
                <div className="flex flex-col gap-2"><UtensilsCrossed className="text-amber-500"/><p className="text-[10px] font-bold uppercase tracking-widest">3 Restaurants</p></div>
                <div className="flex flex-col gap-2"><GlassWater className="text-amber-500"/><p className="text-[10px] font-bold uppercase tracking-widest">Sky Bar</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SUITES COLLECTION */}
      <section id="suites" className="py-32 max-w-7xl mx-auto px-8">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">Private Sanctuaries</h2>
          <p className="text-gray-400 font-light max-w-xl mx-auto">Har suite ko ek alag theme par design kiya gaya hai.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {filteredSuites.map((suite) => (
            <motion.div whileHover={{y:-10}} key={suite.id} className="group">
              <div className="h-[550px] rounded-[3rem] overflow-hidden mb-8 shadow-lg relative">
                <img src={suite.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" alt={suite.name} />
                <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {suite.category}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">{suite.name}</h3>
              <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                <p className="font-bold text-2xl">{suite.price} <span className="text-xs font-light text-gray-400">/night</span></p>
                <button onClick={() => setIsModalOpen(true)} className="bg-black text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">Reserve</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 8. WELLNESS & SPA */}
      <section id="wellness" className="py-32 bg-[#F3F3EF] px-8 rounded-[4rem] mx-4 my-8">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <div className="space-y-4">
            <Leaf className="mx-auto text-amber-800" size={32} />
            <h2 className="text-5xl font-bold tracking-tighter">Wellness & Rejuvenation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Ancient Healing", desc: "Aromatherapy using local herbs and oils." },
              { title: "Yoga Pavillion", desc: "Sunrise sessions overlooking the lagoon." },
              { title: "Hydrotherapy", desc: "Temperature controlled pools for deep relaxation." }
            ].map((box, i) => (
              <div key={i} className="bg-white p-12 rounded-[3rem] shadow-sm hover:shadow-xl transition-all duration-500 group cursor-default">
                <h4 className="text-xl font-bold mb-4 uppercase tracking-tighter group-hover:text-amber-800 transition-colors">{box.title}</h4>
                <p className="text-gray-400 font-light text-sm">{box.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-white border-t py-24 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 text-gray-400">
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-black font-bold text-3xl tracking-tighter italic font-serif">Grand Resort</h3>
            <p className="max-w-sm text-sm leading-relaxed">
              Duniya ki bhagam-bhag se door, ek aisi jagah jahan sirf aap aur sukoon ho.
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="text-black text-xs font-bold uppercase tracking-[0.2em]">Contact</h4>
            <div className="space-y-4 text-sm font-light">
              <p className="flex items-center gap-3"><MapPin size={14}/> 777 Luxury Atoll, Maldives</p>
              <p className="flex items-center gap-3"><Mail size={14}/> reservations@grandresort.mv</p>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="text-black text-xs font-bold uppercase tracking-[0.2em]">Follow</h4>
            <div className="flex gap-8 items-center text-black">
              <Instagram className="cursor-pointer hover:text-amber-800 transition" />
              <Linkedin className="cursor-pointer hover:text-amber-800 transition" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}