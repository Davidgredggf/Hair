/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Scissors, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Instagram, 
  Facebook, 
  Menu, 
  X,
  ChevronRight,
  Sparkles,
  Calendar
} from 'lucide-react';
import { useState, useEffect } from 'react';

const services = [
  { name: "Ladies Cut & Style", price: "from R450", description: "Precision cutting tailored to your face shape and hair texture." },
  { name: "Men's Classic Cut", price: "from R250", description: "Sharp, clean lines and modern fades with a professional finish." },
  { name: "Full Head Tint", price: "from R750", description: "Rich, vibrant all-over color using premium, hair-friendly dyes." },
  { name: "Half Head Foils", price: "from R850", description: "Expertly placed highlights to add dimension and brightness." },
  { name: "Balayage", price: "from R1200", description: "Hand-painted highlights for a natural, sun-kissed look." },
  { name: "Deep Conditioning Treatment", price: "R300", description: "Intense hydration and repair for silky, healthy hair." }
];

const testimonials = [
  { name: "Sarah J.", text: "Sian is an absolute artist. I've never felt more confident with my hair!", rating: 5 },
  { name: "Michael V.", text: "Precision cuts every time. The atmosphere in the Sunnydale studio is so relaxing.", rating: 5 },
  { name: "Lindiwe M.", text: "Finally found someone who understands how to style my curls perfectly. 5 stars!", rating: 5 }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: ''
  });

  const handleNext = () => setBookingStep(s => s + 1);
  const handleBack = () => setBookingStep(s => s - 1);
  const closeBooking = () => {
    setIsBookingOpen(false);
    setTimeout(() => {
      setBookingStep(1);
      setBookingData({ service: '', date: '', time: '', name: '', phone: '', email: '' });
    }, 300);
  };

  return (
    <div className="min-h-screen selection:bg-gold/30">
      <AnimatePresence>
        {isBookingOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          >
            <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={closeBooking} />
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="bg-paper w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10 p-8 md:p-12 shadow-2xl"
            >
              <button onClick={closeBooking} className="absolute top-6 right-6 text-ink/50 hover:text-ink transition-colors">
                <X className="w-6 h-6" />
              </button>
              
              <div className="mb-10 text-center">
                <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold block mb-2">Reservation</span>
                <h2 className="text-3xl md:text-5xl font-serif italic">Book Your Visit</h2>
              </div>

              {/* Steps */}
              {bookingStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-xs uppercase tracking-widest font-bold opacity-60 mb-6">Select a Service</h3>
                  <div className="grid gap-4">
                    {services.map(s => (
                      <button 
                        key={s.name}
                        onClick={() => {
                          setBookingData({ ...bookingData, service: s.name });
                          handleNext();
                        }}
                        className={`text-left p-6 border transition-all ${bookingData.service === s.name ? 'border-ink bg-ink/5' : 'border-ink/10 hover:border-ink/30'}`}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-serif italic text-xl">{s.name}</span>
                          <span className="text-xs font-bold tracking-widest">{s.price}</span>
                        </div>
                        <p className="text-xs opacity-60 font-medium">{s.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {bookingStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xs uppercase tracking-widest font-bold opacity-60 mb-6">Select Date & Time</h3>
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold opacity-60 mb-2">Date</label>
                    <input 
                      type="date" 
                      value={bookingData.date}
                      onChange={e => setBookingData({ ...bookingData, date: e.target.value })}
                      className="w-full p-4 bg-transparent border border-ink/20 focus:border-ink outline-none font-serif text-lg transition-colors cursor-pointer"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  {bookingData.date && (
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-bold opacity-60 mb-4 mt-6">Available Times</label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {['09:00', '10:30', '12:00', '14:00', '15:30'].map(t => (
                          <button
                            key={t}
                            onClick={() => setBookingData({ ...bookingData, time: t })}
                            className={`py-3 text-sm font-bold tracking-widest border transition-all ${bookingData.time === t ? 'bg-ink text-paper border-ink' : 'border-ink/20 hover:border-ink'}`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex justify-between mt-10 pt-6 border-t border-ink/10">
                    <button onClick={handleBack} className="text-xs uppercase font-bold tracking-widest opacity-60 hover:opacity-100 transition-opacity">Back</button>
                    <button 
                      onClick={handleNext} 
                      disabled={!bookingData.date || !bookingData.time}
                      className="bg-ink text-paper px-8 py-3 text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-gold hover:text-ink transition-all disabled:opacity-50 disabled:hover:bg-ink disabled:hover:text-paper"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {bookingStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xs uppercase tracking-widest font-bold opacity-60 mb-6">Your Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold opacity-60 mb-2">Full Name</label>
                      <input 
                        type="text" 
                        value={bookingData.name}
                        onChange={e => setBookingData({ ...bookingData, name: e.target.value })}
                        placeholder="Jane Doe"
                        className="w-full p-4 bg-transparent border border-ink/20 focus:border-ink outline-none text-sm transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold opacity-60 mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        value={bookingData.phone}
                        onChange={e => setBookingData({ ...bookingData, phone: e.target.value })}
                        placeholder="082 123 4567"
                        className="w-full p-4 bg-transparent border border-ink/20 focus:border-ink outline-none text-sm transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold opacity-60 mb-2">Email Address</label>
                      <input 
                        type="email" 
                        value={bookingData.email}
                        onChange={e => setBookingData({ ...bookingData, email: e.target.value })}
                        placeholder="jane@example.com"
                        className="w-full p-4 bg-transparent border border-ink/20 focus:border-ink outline-none text-sm transition-colors"
                      />
                    </div>
                  </div>
                  
                  <div className="bg-ink/5 p-6 mt-8">
                    <h4 className="font-serif italic text-xl mb-4">Summary</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="opacity-60 inline-block w-24">Service:</span> {bookingData.service}</p>
                      <p><span className="opacity-60 inline-block w-24">Date:</span> {bookingData.date}</p>
                      <p><span className="opacity-60 inline-block w-24">Time:</span> {bookingData.time}</p>
                    </div>
                  </div>

                  <div className="flex justify-between mt-10 pt-6 border-t border-ink/10">
                    <button onClick={handleBack} className="text-xs uppercase font-bold tracking-widest opacity-60 hover:opacity-100 transition-opacity">Back</button>
                    <button 
                      onClick={handleNext} 
                      disabled={!bookingData.name || !bookingData.phone || !bookingData.email}
                      className="bg-ink text-paper px-8 py-3 text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-gold hover:text-ink transition-all disabled:opacity-50 disabled:hover:bg-ink disabled:hover:text-paper"
                    >
                      Confirm Request
                    </button>
                  </div>
                </div>
              )}

              {bookingStep === 4 && (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-gold/20 text-gold rounded-full flex items-center justify-center mx-auto mb-6">
                    <Scissors className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-serif italic mb-4">Request Ready!</h3>
                  <p className="text-ink/60 mb-8 max-w-sm mx-auto leading-relaxed text-sm">
                    Thank you, {bookingData.name.split(' ')[0]}. Your request for <strong>{bookingData.service}</strong> on <strong>{bookingData.date}</strong> at <strong>{bookingData.time}</strong> is saved. 
                    <br/><br/>
                    To finalize your booking and send your details to the salon, please tap the button below to text or call us, and we'll confirm immediately.
                  </p>
                  
                  <a 
                    href={`tel:0794782896`}
                    onClick={closeBooking}
                    className="inline-block bg-ink text-paper px-10 py-5 text-[11px] tracking-[0.3em] uppercase font-bold hover:bg-gold hover:text-ink transition-all duration-300"
                  >
                    Call 079 478 2896
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-50">
        <div className="text-[10px] tracking-[0.2em] font-bold uppercase italic flex items-center gap-2">
          <Scissors className="w-4 h-4 text-gold" />
          Est. Cape Town
        </div>
        <div className="hidden md:flex gap-10 text-[11px] tracking-[0.2em] uppercase font-bold">
          <a href="#services" className="border-b border-ink pb-1 transition-colors">Services</a>
          <a href="#about" className="opacity-40 hover:opacity-100 transition-opacity">Gallery</a>
          <a href="#contact" className="opacity-40 hover:opacity-100 transition-opacity">Contact</a>
        </div>
        <a href="tel:0794782896" className="text-[11px] font-bold tracking-widest uppercase flex items-center gap-2 hover:text-gold transition-colors">
          <Phone className="w-3 h-3" />
          079 478 2896
        </a>
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <Menu className="w-5 h-5" />
        </button>
      </nav>

      {/* Hero Section - Editorial Split */}
      <header className="relative min-h-screen flex flex-col md:flex-row border-b border-ink/10">
        {/* Left Column: Typography & Info */}
        <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center bg-paper">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mt-12 md:mt-2 mb-8 flex items-center gap-3">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
              </div>
              <span className="text-[10px] tracking-[0.25em] uppercase font-bold opacity-60">10 Google Reviews</span>
            </div>
            
            <h1 className="font-serif italic text-[80px] md:text-[140px] leading-[0.85] mb-8 tracking-tight">
              Sian's<br/>
              <span className="text-[60px] md:text-[100px] not-italic font-light tracking-tighter">Cut & Style</span>
            </h1>

            <p className="max-w-md text-base leading-relaxed text-ink/70 mb-12 font-light">
              A boutique hair salon experience in the heart of Sunnydale. We specialize in precision cutting and bespoke styling that reflects your unique personality.
            </p>

            <div className="flex flex-wrap gap-5">
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="bg-ink text-paper px-10 py-5 text-[11px] tracking-[0.3em] uppercase font-bold hover:bg-gold hover:text-ink transition-all duration-300"
              >
                Book Visit
              </button>
              <a 
                href="#services"
                className="inline-block border border-ink text-ink px-10 py-5 text-[11px] tracking-[0.3em] uppercase font-bold hover:bg-paper transition-all duration-300"
              >
                The Menu
              </a>
            </div>

            <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 gap-10 border-t border-ink/10 pt-10">
              <div>
                <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold mb-4 opacity-40">The Studio</h4>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Sian's+Cut+&+Style+Hair+Salon+Sunnydale+Cape+Town"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <p className="text-xs leading-6 font-medium group-hover:text-gold transition-colors">
                    4 Boekenhout Mews<br/>
                    Sunnydale, Cape Town<br/>
                    7975, South Africa
                  </p>
                </a>
              </div>
              <div>
                <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold mb-4 opacity-40">Availability</h4>
                <p className="text-xs leading-6 font-medium">
                  Tue – Sat: 8:00am — 6:00pm<br/>
                  Sun – Mon: Closed
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Visual Statement */}
        <div className="w-full md:w-1/2 relative bg-[#EFECE5] flex items-center justify-center overflow-hidden min-h-[500px]">
          <div className="absolute w-[140%] h-[140%] border border-ink/5 rotate-12 -top-20 -right-20 pointer-events-none"></div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="w-[80%] max-w-[450px] aspect-[3/4] bg-paper shadow-[0_40px_80px_rgba(0,0,0,0.1)] relative z-10 p-5"
          >
            <div className="w-full h-full bg-ink overflow-hidden flex items-center justify-center relative">
               <img 
                 src="https://picsum.photos/seed/editorial-salon/800/1200" 
                 className="absolute inset-0 w-full h-full object-cover opacity-60"
                 alt="Sian's Studio"
                 referrerPolicy="no-referrer"
               />
               <span className="absolute text-paper/10 font-serif italic text-[140px] md:text-[200px] select-none pointer-events-none">Style</span>
               <div className="absolute bottom-10 left-10 text-paper z-20">
                 <p className="text-[10px] tracking-[0.4em] uppercase opacity-50 mb-2">Artistry in Hair</p>
                 <p className="font-serif italic text-3xl md:text-4xl">The Collection</p>
               </div>
            </div>
          </motion.div>
          
          {/* Floating elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute bottom-20 right-10 md:right-20 z-20 flex flex-col items-end"
          >
            <div className="w-24 h-24 rounded-full bg-gold flex items-center justify-center mb-6 shadow-xl transform -rotate-12">
              <span className="text-[10px] uppercase font-bold tracking-tighter leading-tight text-center text-ink flex flex-col">
                <span>OPEN</span>
                <span className="text-sm">TUESDAY</span>
              </span>
            </div>
            <div className="text-[10px] tracking-[0.6em] uppercase vertical-rl rotate-180 opacity-30 h-40 border-l border-ink/20 pl-3">
              Professional Hair Care
            </div>
          </motion.div>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="py-32 px-8 bg-paper">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-baseline gap-4 mb-24">
            <h2 className="text-6xl md:text-9xl font-serif italic leading-none opacity-10">01</h2>
            <div className="md:-ml-12 relative z-10">
              <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-4 block">The Experience</span>
              <h2 className="text-4xl md:text-7xl font-serif italic">Bespoke Services</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16">
            {services.map((service, index) => (
              <motion.div 
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group border-b border-ink/10 pb-10 flex flex-col"
              >
                <div className="flex justify-between items-baseline mb-6">
                  <h3 className="text-2xl md:text-3xl font-serif italic tracking-tight">{service.name}</h3>
                  <div className="flex-1 border-b border-dotted border-ink/20 mx-4 h-0 self-end mb-1"></div>
                  <span className="font-bold text-sm tracking-widest">{service.price}</span>
                </div>
                <p className="text-ink/60 text-sm leading-relaxed max-w-lg mb-8 font-light">
                  {service.description}
                </p>
                <div 
                  onClick={() => {
                    setBookingData({ ...bookingData, service: service.name });
                    setBookingStep(2);
                    setIsBookingOpen(true);
                  }}
                  className="mt-auto flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40 group-hover:text-gold transition-colors cursor-pointer"
                >
                  Book this service <ChevronRight className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Interlude */}
      <section className="h-[70vh] bg-ink relative overflow-hidden flex items-center justify-center">
        <img 
          src="https://picsum.photos/seed/editorial-hair/1920/1080" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
          alt="Atmospheric Hair Styling"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10 text-center px-8">
           <h2 className="text-paper text-4xl md:text-8xl font-serif italic max-w-4xl leading-[1.1]">
             "Style is a way to say who you are <span className="text-gold">without having to speak."</span>
           </h2>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20 border-b border-ink/10 pb-8">
            <h2 className="text-4xl md:text-6xl font-light">The Studio<span className="italic font-serif"> Gallery</span></h2>
            <div className="text-[10px] tracking-[0.3em] uppercase font-bold opacity-40">Scroll to explore</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-8">
              <div className="aspect-[4/5] bg-ink/5 overflow-hidden group">
                <img src="https://picsum.photos/seed/salon-6/600/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" alt="Hair style" referrerPolicy="no-referrer" />
              </div>
              <div className="aspect-square bg-ink/5 overflow-hidden group">
                 <img src="https://picsum.photos/seed/salon-2/600/600" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" alt="Hair style" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="md:pt-20 space-y-8">
              <div className="aspect-[3/4] bg-ink/5 overflow-hidden group">
                 <img src="https://picsum.photos/seed/salon-3/600/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" alt="Hair style" referrerPolicy="no-referrer" />
              </div>
              <div className="aspect-[4/5] bg-ink/5 overflow-hidden group">
                 <img src="https://picsum.photos/seed/salon-4/600/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" alt="Hair style" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="space-y-8">
              <div className="aspect-square bg-ink/5 overflow-hidden group">
                 <img src="https://picsum.photos/seed/salon-5/600/600" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" alt="Hair style" referrerPolicy="no-referrer" />
              </div>
              <div className="aspect-[4/5] bg-ink/5 overflow-hidden group">
                 <img src="https://picsum.photos/seed/salon-1/600/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" alt="Hair style" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Details */}
      <footer id="contact" className="bg-paper border-t border-ink/10 pt-32 pb-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-32">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <Scissors className="w-8 h-8 text-gold" />
                <span className="font-serif text-3xl font-bold tracking-tighter">Sian's Cut & Style</span>
              </div>
              <p className="text-xl md:text-3xl font-serif italic leading-snug mb-12 max-w-md">
                Redefining precision and luxury hair styling in the southern suburbs.
              </p>
              <div className="flex gap-6">
                <a href="#" className="p-4 border border-ink/10 rounded-full hover:bg-ink hover:text-paper transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="p-4 border border-ink/10 rounded-full hover:bg-ink hover:text-paper transition-all"><Facebook className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-[10px] tracking-[0.4em] uppercase font-bold mb-8 opacity-40">Contact</h4>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Sian's+Cut+&+Style+Hair+Salon+Sunnydale+Cape+Town"
                target="_blank"
                rel="noopener noreferrer"
                className="group block mb-6"
              >
                <p className="text-lg font-medium group-hover:text-gold transition-colors">4 Boekenhout Mews, Sunnydale, Cape Town</p>
              </a>
              <a href="tel:0794782896" className="group block mb-2">
                <p className="text-2xl font-serif italic group-hover:text-gold transition-colors">079 478 2896</p>
              </a>
              <p className="text-xs tracking-widest uppercase opacity-40">Booking essential</p>
            </div>

            <div>
              <h4 className="text-[10px] tracking-[0.4em] uppercase font-bold mb-8 opacity-40">Navigation</h4>
              <ul className="space-y-4 text-sm font-bold uppercase tracking-widest">
                <li><a href="#services" className="hover:text-gold">Services</a></li>
                <li><a href="#gallery" className="hover:text-gold">Portfolio</a></li>
                <li><a href="#contact" className="hover:text-gold">Contact</a></li>
                <li><a href="#" className="hover:text-gold">Careers</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-ink/5 pt-16">
            <div className="text-[9px] uppercase tracking-[0.4em] opacity-40">© {new Date().getFullYear()} Sian's Cut & Style. All rights reserved.</div>
            <div className="flex gap-8 text-[9px] uppercase tracking-[0.4em] opacity-40">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Legal</a>
            </div>
            <div className="text-[9px] uppercase tracking-[0.4em] opacity-40 flex items-center gap-2">
              <Sparkles className="w-3 h-3" /> Produced in Cape Town
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
