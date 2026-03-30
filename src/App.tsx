import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PenTool, Video, Clapperboard, Scissors, Users, ArrowRight, Menu, X, Smartphone, Share2, Mail, Instagram, Target, TrendingUp, Camera } from 'lucide-react';

const Logo = ({ className = "h-10" }: { className?: string }) => (
  <svg viewBox="0 0 200 50" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(0, 3) scale(0.3)">
      <polygon points="30,0 40,0 40,70 10,70" fill="currentColor" />
      <polygon points="40,0 60,0 40,70" fill="currentColor" opacity="0.6" />
      <polygon points="40,75 50,75 50,145 20,145" fill="currentColor" />
      <polygon points="50,75 70,75 50,145" fill="currentColor" opacity="0.6" />
    </g>
    <text x="26" y="30" fontFamily="Montserrat, sans-serif" fontStyle="italic" fontWeight="900" fontSize="26" fill="currentColor" letterSpacing="-0.5">FLOWTH</text>
    <text x="28" y="42" fontFamily="Montserrat, sans-serif" fontWeight="500" fontSize="8" fill="currentColor" letterSpacing="1.5">MEDIA AGENCY</text>
  </svg>
);

const words = ["...Πελάτες.", "...Πωλήσεις.", "...Αποτέλεσμα.", "...Impact."];

function Typewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const typeSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else {
        setText(currentWord.substring(0, text.length + (isDeleting ? -1 : 1)));
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex]);

  return (
    <span className="text-accent relative inline-block min-w-[10px]">
      {text}
      <span className="absolute -right-2 top-1 bottom-1 w-[3px] bg-accent animate-pulse"></span>
    </span>
  );
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="font-sans text-primary bg-bg-light min-h-screen">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div 
            className={`cursor-pointer transition-colors duration-300 ${isScrolled ? 'text-primary' : 'text-white'}`}
            onClick={() => scrollTo('home')}
          >
            <Logo className="h-10 md:h-12" />
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {[
              { name: 'Αρχική', id: 'home' },
              { name: 'Υπηρεσίες', id: 'services' },
              { name: 'Επικοινωνία', id: 'contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-medium hover:text-accent transition-colors ${
                  isScrolled ? 'text-primary' : 'text-white/90'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button 
              onClick={() => scrollTo('contact')}
              className="bg-accent text-primary px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-white hover:text-primary transition-all shadow-[0_0_15px_rgba(0,212,255,0.3)] hover:shadow-[0_0_20px_rgba(0,212,255,0.5)]"
            >
              Ξεκινήστε Τώρα
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden ${isScrolled ? 'text-primary' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-lg py-4 px-6 flex flex-col space-y-4 md:hidden">
            {[
              { name: 'Αρχική', id: 'home' },
              { name: 'Υπηρεσίες', id: 'services' },
              { name: 'Επικοινωνία', id: 'contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left text-primary font-medium py-2 border-b border-gray-100"
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        id="home" 
        className="relative pt-32 pb-40 md:pt-48 md:pb-56 bg-primary text-white overflow-hidden"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 5vw), 0 100%)' }}
      >
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-gradient-to-br from-accent to-transparent blur-[120px]"></div>
          <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-accent to-transparent blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <h1 className="font-heading font-bold italic text-4xl md:text-6xl lg:text-7xl leading-tight mb-6">
              Χτίζουμε Social Media <br className="hidden md:block" />
              που φέρνουν <Typewriter />
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed font-light">
              Σας βοηθάμε να ξεχωρίσετε από τον ανταγωνισμό με στρατηγικό περιεχόμενο που χτίζει αυθεντία και μετατρέπει τους followers σε πιστούς πελάτες.
            </p>
            
            <div className="flex flex-col items-start">
              <button 
                onClick={() => scrollTo('contact')}
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-accent text-primary font-bold text-lg rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(0,212,255,0.4)]"
              >
                <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-full group-hover:h-56 opacity-10"></span>
                <span className="relative flex items-center">
                  Διεκδικήστε το Δωρεάν Audit σας
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <span className="mt-3 text-sm text-gray-400 font-medium ml-4">
                30 λεπτά στρατηγικής για την επιχείρησή σας.
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-12 bg-bg-light border-b border-gray-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8">
          <h3 className="text-center font-sans text-[0.8rem] uppercase tracking-[1px] text-gray-500 font-semibold">
            Επιχειρήσεις που μας εμπιστεύτηκαν
          </h3>
        </div>
        <div className="relative flex overflow-hidden group">
          <div className="flex w-max animate-infinite-scroll">
            {/* Duplicate logos for seamless loop */}
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex space-x-16 md:space-x-24 items-center px-8 md:px-12">
                {[
                  { id: 1, name: "Athens University of Economics and Business", src: "/logos/client-1.png" },
                  { id: 2, name: "HR Hair Revolution", src: "/logos/client-2.png" },
                  { id: 3, name: "Follow your ART", src: "/logos/client-3.png" },
                  { id: 4, name: "Sara's Beauty Salon", src: "/logos/client-4.jpg" },
                  { id: 5, name: "LS Liza Skandali", src: "/logos/client-5.jpg" },
                  { id: 6, name: "FL", src: "/logos/client-6.png" }
                ].map((client) => (
                  <div key={client.id} className="w-32 h-16 flex items-center justify-center">
                    <img src={client.src} alt={`${client.name} Logo`} className="max-w-full max-h-full object-contain" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategy Framework Section */}
      <section className="py-24 md:py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="font-heading font-bold italic text-3xl md:text-5xl text-primary mb-4">
              Πώς Δουλεύουμε
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Το δοκιμασμένο μας σύστημα για να μετατρέπουμε τα views σε μετρήσιμα αποτελέσματα.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>
            
            {/* Connecting Line (Mobile) */}
            <div className="md:hidden absolute top-0 left-8 w-0.5 h-full bg-gray-100 z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
              {[
                { step: "1", title: "Audit & Discovery", desc: "Αναλύουμε τον ανταγωνισμό σου." },
                { step: "2", title: "Concept & Scripting", desc: "Δημιουργούμε σενάρια που \"κολλάνε\" το κοινό." },
                { step: "3", title: "Data-Driven Execution", desc: "Ανεβάζουμε και βελτιστοποιούμε βάσει αλγορίθμου." },
                { step: "4", title: "Scale", desc: "Μετατρέπουμε τα views σε πωλήσεις." }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: index * 0.2, ease: "easeOut" }}
                  className="flex flex-row md:flex-col items-start md:items-center relative"
                >
                  <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full bg-white border-4 border-bg-light shadow-lg flex items-center justify-center text-accent font-heading font-bold text-2xl md:text-3xl z-10 mb-0 md:mb-6 mr-6 md:mr-0">
                    {item.step}
                  </div>
                  <div className="md:text-center pt-2 md:pt-0">
                    <h3 className="font-heading font-bold text-xl text-primary mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm md:text-base">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 relative overflow-hidden bg-bg-light">
        {/* Abstract Background for Glassmorphism */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-40 pointer-events-none">
          <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] rounded-full bg-gradient-to-br from-accent/20 to-transparent blur-[80px]"></div>
          <div className="absolute bottom-[10%] right-[5%] w-[30%] h-[30%] rounded-full bg-gradient-to-tl from-primary/10 to-transparent blur-[80px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="font-heading font-bold italic text-3xl md:text-5xl text-primary mb-4">
              Οι Υπηρεσίες μας
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: PenTool, title: "Σεναριογραφία", subtitle: "Scripting", desc: "Δημιουργούμε hooks που σταματούν το scroll και ιστορίες που χτίζουν σύνδεση με το κοινό σας." },
              { icon: Camera, title: "Βιντεοληψία & Σκηνοθεσία", subtitle: "Production", desc: "Premium αισθητική και κινηματογραφική προσέγγιση που αναδεικνύει την ποιότητα της επιχείρησής σας." },
              { icon: Scissors, title: "Επεξεργασία Βίντεο", subtitle: "Post-Production", desc: "Dynamic editing, sound design και color grading προσαρμοσμένα στα trends των Social Media." },
              { icon: Users, title: "Μοντέλα & Ηθοποιοί", subtitle: "Casting", desc: "Πρόσβαση σε επαγγελματίες που ενσαρκώνουν την ταυτότητα της επιχείρησής σας μπροστά στην κάμερα." },
              { icon: TrendingUp, title: "Στρατηγική Ανάπτυξης", subtitle: "Growth Strategy", desc: "Ανάλυση αλγορίθμων και τάσεων για να διασφαλίσουμε ότι το περιεχόμενο φτάνει στο σωστό κοινό." },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                className="bg-white/60 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] hover:border-accent/50 border border-white/50 hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden flex flex-col h-full"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-500">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-accent transition-colors duration-500" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-1 text-primary">{service.title}</h3>
                <p className="text-accent text-xs font-bold uppercase tracking-wider mb-4">{service.subtitle}</p>
                <p className="text-gray-600 text-sm leading-relaxed flex-grow">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            className="mt-16 text-center"
          >
            <button 
              onClick={() => scrollTo('contact')}
              className="text-primary font-medium hover:text-accent transition-colors inline-flex items-center group"
            >
              Θέλετε μια εξατομικευμένη λύση; Επικοινωνήστε μαζί μας.
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Platform Expertise Section */}
      <section className="py-16 bg-bg-light border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h3 className="font-sans text-sm uppercase tracking-[2px] text-gray-500 font-semibold mb-8">
              Εξειδίκευση στους αλγορίθμους των:
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-70">
              <div className="flex items-center space-x-3 text-primary hover:text-accent transition-colors duration-300">
                <Instagram className="w-8 h-8" />
                <span className="font-heading font-bold text-xl tracking-tight">Instagram</span>
              </div>
              <div className="flex items-center space-x-3 text-primary hover:text-accent transition-colors duration-300">
                {/* Custom TikTok Icon placeholder using SVG since Lucide doesn't have it */}
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.12-3.44-3.17-3.8-5.46-.4-2.51.33-5.17 1.95-7.07 1.53-1.8 3.8-2.87 6.15-2.92.02 1.4.01 2.8.01 4.2-.95.06-1.87.41-2.61 1.02-.91.75-1.46 1.88-1.42 3.07.03 1.12.56 2.18 1.42 2.9.89.75 2.11 1.04 3.22.82 1.18-.23 2.18-1 2.68-2.08.31-.67.46-1.41.45-2.15-.02-4.96-.01-9.92-.01-14.88z"/>
                </svg>
                <span className="font-heading font-bold text-xl tracking-tight">TikTok</span>
              </div>
              <div className="flex items-center space-x-3 text-primary hover:text-accent transition-colors duration-300">
                <Target className="w-8 h-8" />
                <span className="font-heading font-bold text-xl tracking-tight">Meta Ads</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact" 
        className="py-24 md:py-32 bg-white relative"
        style={{ clipPath: 'polygon(0 5vw, 100% 0, 100% 100%, 0 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-6 md:px-12 pt-10">
          <motion.div 
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-12"
          >
            <h2 className="font-heading font-bold italic text-3xl md:text-5xl text-primary mb-4">
              Επικοινωνία
            </h2>
            <p className="text-gray-600 mb-4">Είστε έτοιμοι να απογειώσετε την επιχείρησή σας; Συμπληρώστε τη φόρμα.</p>
            <div className="flex items-center justify-center space-x-2 text-primary font-medium">
              <Mail className="w-5 h-5 text-accent" />
              <a href="mailto:flowthmedia@gmail.com" className="hover:text-accent transition-colors">flowthmedia@gmail.com</a>
            </div>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="space-y-6 bg-bg-light p-8 md:p-10 rounded-3xl"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary ml-1">Όνομα</label>
                <input 
                  type="text" 
                  className="w-full px-5 py-4 rounded-xl border-none bg-white shadow-sm focus:ring-2 focus:ring-accent outline-none transition-all"
                  placeholder="Το όνομά σας"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary ml-1">Email</label>
                <input 
                  type="email" 
                  className="w-full px-5 py-4 rounded-xl border-none bg-white shadow-sm focus:ring-2 focus:ring-accent outline-none transition-all"
                  placeholder="Το email σας"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-primary ml-1">Όνομα Επιχείρησης</label>
              <input 
                type="text" 
                className="w-full px-5 py-4 rounded-xl border-none bg-white shadow-sm focus:ring-2 focus:ring-accent outline-none transition-all"
                placeholder="Η επιχείρησή σας"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-primary ml-1">Μήνυμα</label>
              <textarea 
                rows={4}
                className="w-full px-5 py-4 rounded-xl border-none bg-white shadow-sm focus:ring-2 focus:ring-accent outline-none transition-all resize-none"
                placeholder="Πώς μπορούμε να βοηθήσουμε;"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
            >
              Αποστολή Μηνύματος
            </button>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col mb-4 md:mb-0">
            <div className="mb-4">
              <Logo className="h-10 md:h-12 text-white" />
            </div>
            <a href="mailto:flowthmedia@gmail.com" className="text-sm text-gray-400 hover:text-accent transition-colors">
              flowthmedia@gmail.com
            </a>
          </div>
          <div className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Flowth Media Agency. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
