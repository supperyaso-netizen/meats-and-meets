import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import {
  Menu, X, Phone, MapPin, Clock, Star, ChevronDown, ChevronRight,
  Flame, Utensils, Camera, MessageCircle, ArrowRight, Heart,
  Share2, Bookmark, Play, Pause, Volume2, VolumeX,
  Instagram, Facebook, Youtube, Mail,
  Shield, Award, Users, ChefHat, Beef, Drumstick, Wheat,
  FlameKindling, PartyPopper, Sparkles, UtensilsCrossed,
} from 'lucide-react';
import CinematicHero from './CinematicHero';

const RESTAURANT = {
  name: "Meats And Meet",
  tagline: "Where Fire Meets Flavor",
  description: "Dindigul's Premier Non-Veg Experience",
  phone: "+91 94422 34424",
  phone2: "+91 95664 24147",
  address: "Round Rd, near PSNA Mahal, Ram Nagar, Elil Nagar, Dindigul, Tamil Nadu 624001",
  rating: 4.4,
  reviews: 175,
  mapsUrl: "https://www.google.com/maps/place/MEATS+AND+MEET/@10.3609215,77.9897305,1163m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3b00ab7ab95b95ff:0x1de6a5a7c3d9321d!8m2!3d10.3609215!4d77.9897305!16s%2Fg%2F11qgjnm2p6?entry=ttu",
};

const SIGNATURE_DISHES = [
  { id: 1, name: "Moru Moru Chicken", subtitle: "Signature Dish", description: "Crispy, fiery, and full of flavor — our signature dish that made Dindigul fall in love. Double-fried to perfection with our secret spice blend.", price: "₹140", category: "signature", spice: 3, popular: true, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&h=400&fit=crop" },
  { id: 2, name: "Special Shawarma", description: "Juicy marinated meat slow-roasted on the spit, shaved fresh, wrapped with garlic sauce, pickles, and crunchy vegetables.", price: "₹120", category: "signature", spice: 2, popular: true, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&h=400&fit=crop" },
  { id: 3, name: "Kali Mirchi Kabab", subtitle: "Best Seller", description: "Black pepper crusted chicken kabab, grilled over open charcoal. Smoky, spicy, and absolutely addictive.", price: "₹160", category: "kabab", spice: 3, popular: true, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=400&fit=crop" },
  { id: 4, name: "Honey Toast Wings", description: "Crispy chicken wings glazed with honey and toasted to golden perfection. Sweet meets heat in every bite.", price: "₹180", category: "starter", spice: 1, popular: false, image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&h=400&fit=crop" },
  { id: 5, name: "Chettinad Chicken", description: "Authentic Chettinad masala chicken, slow-cooked with freshly ground spices from the Chettinad region.", price: "₹200", category: "curry", spice: 3, popular: false, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&h=400&fit=crop" },
  { id: 6, name: "Butter Chicken", description: "Creamy, rich tomato-based butter chicken with tender chicken pieces. A timeless classic done right.", price: "₹220", category: "curry", spice: 1, popular: true, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&h=400&fit=crop" },
  { id: 7, name: "Pepper Chicken", description: "Wok-tossed chicken with crushed black pepper, curry leaves, and aromatic South Indian spices.", price: "₹180", category: "dry", spice: 2, popular: false, image: "https://images.unsplash.com/photo-1610057099960-79e3f8e7f765?w=600&h=400&fit=crop" },
  { id: 8, name: "Hariyali Kabab", description: "Fresh herb-marinated chicken — mint, coriander, and green chili — grilled to smoky perfection.", price: "₹150", category: "kabab", spice: 2, popular: false, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&h=400&fit=crop" },
];

const MENU_CATEGORIES = [
  { id: "all", label: "All", icon: UtensilsCrossed },
  { id: "signature", label: "Signature", icon: Sparkles },
  { id: "starter", label: "Starters", icon: Flame },
  { id: "kabab", label: "Kababs", icon: FlameKindling },
  { id: "curry", label: "Curries", icon: Beef },
  { id: "dry", label: "Dry Specials", icon: Drumstick },
];

const REVIEWS = [
  { id: 1, name: "Wild World", rating: 5, text: "Moru moru chicken vera level taste, please do try....", time: "3 months ago", avatar: "W" },
  { id: 2, name: "Dinesh Wolf", rating: 5, text: "Must try Moru Moru chicken.... Best shawarma in Dindigul... Spcl Shawarma - Top notch...❤️", time: "4 months ago", avatar: "D" },
  { id: 3, name: "Harish K", rating: 4, text: "Great food, amazing shawarma. The ambience is nice and the service is quick.", time: "3 months ago", avatar: "H" },
  { id: 4, name: "Priya S", rating: 5, text: "Best non-veg restaurant in Dindigul! The Moru Moru chicken is to die for. Highly recommended!", time: "2 months ago", avatar: "P" },
  { id: 5, name: "Karthik M", rating: 5, text: "Amazing food quality. Kali Mirchi Kabab is absolutely fantastic. Must visit!", time: "1 month ago", avatar: "K" },
  { id: 6, name: "Anitha R", rating: 4, text: "Love the shawarma here! Best in Dindigul. The butter chicken is also very good.", time: "5 months ago", avatar: "A" },
];

const GALLERY_IMAGES = [
  { id: 1, src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=800&fit=crop", alt: "Grilled meats" },
  { id: 2, src: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&h=400&fit=crop", alt: "Shawarma preparation" },
  { id: 3, src: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&h=600&fit=crop", alt: "Crispy chicken" },
  { id: 4, src: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=800&fit=crop", alt: "Kababs on grill" },
  { id: 5, src: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&h=400&fit=crop", alt: "Curry dish" },
  { id: 6, src: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&h=600&fit=crop", alt: "Chicken wings" },
  { id: 7, src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&h=800&fit=crop", alt: "Green kabab" },
  { id: 8, src: "https://images.unsplash.com/photo-1610057099960-79e3f8e7f765?w=600&h=400&fit=crop", alt: "Pepper chicken" },
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return { ref, isInView };
}

function ParallaxSection({ children, className = "", speed = 0.5 }: { children: React.ReactNode; className?: string; speed?: number }) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, speed * -100]);
  return <motion.div style={{ y }} className={className}>{children}</motion.div>;
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuCategory, setMenuCategory] = useState('all');
  const [selectedDish, setSelectedDish] = useState<typeof SIGNATURE_DISHES[0] | null>(null);
  const [galleryOpen, setGalleryOpen] = useState<number | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'menu', 'gallery', 'reviews', 'contact'];
    const observers: IntersectionObserver[] = [];

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => { window.removeEventListener('online', handleOnline); window.removeEventListener('offline', handleOffline); };
  }, []);

  const filteredMenu = menuCategory === 'all' ? SIGNATURE_DISHES : SIGNATURE_DISHES.filter(d => d.category === menuCategory);

  if (!isOnline) return <OfflinePage onRetry={() => window.location.reload()} />;

  return (
    <div className="min-h-screen bg-charcoal-900 text-smoke-100">
      <Navigation scrolled={scrolled} navOpen={navOpen} setNavOpen={setNavOpen} activeSection={activeSection} />

      <main>
        <CinematicHero />
        <AboutSection />
        <SignatureDishes dishes={SIGNATURE_DISHES} onSelectDish={setSelectedDish} />
        <MenuSection
          categories={MENU_CATEGORIES}
          activeCategory={menuCategory}
          setCategory={setMenuCategory}
          dishes={filteredMenu}
          onSelectDish={setSelectedDish}
        />
        <GallerySection images={GALLERY_IMAGES} onImageClick={setGalleryOpen} />
        <ReviewsSection reviews={REVIEWS} />
        <ContactSection />
      </main>

      <Footer />

      <AnimatePresence>
        {selectedDish && <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />}
      </AnimatePresence>

      <AnimatePresence>
        {galleryOpen !== null && (
          <GalleryModal images={GALLERY_IMAGES} currentIndex={galleryOpen} onClose={() => setGalleryOpen(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}


function Navigation({ scrolled, navOpen, setNavOpen, activeSection }: { scrolled: boolean; navOpen: boolean; setNavOpen: (v: boolean) => void; activeSection: string }) {
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'menu', label: 'Menu' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setNavOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass py-3' : 'py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <motion.button onClick={() => scrollTo('home')} whileHover={{ scale: 1.02 }}>
          <img src="/logo.png" alt="Meats And Meet" className="h-14 md:h-16 w-auto" style={{ filter: 'drop-shadow(0 0 12px rgba(235,77,56,0.3))' }} />
        </motion.button>

        <div className="hidden md:flex items-center gap-1">
          {links.map(link => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`px-4 py-2 rounded-full text-sm font-accent transition-all duration-300 ${activeSection === link.id ? 'bg-fire-500/20 text-fire-400' : 'text-smoke-300 hover:text-white hover:bg-white/5'}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <button onClick={() => setNavOpen(!navOpen)} className="md:hidden w-10 h-10 flex items-center justify-center text-white">
          {navOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {navOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="block w-full text-left px-4 py-3 rounded-xl text-smoke-200 hover:bg-white/5 font-accent text-sm transition-all"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function HeroSection({ onSectionVisible }: { onSectionVisible: () => void }) {
  return null; // Replaced by CinematicHero
}

function AboutSection() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fire-500/30 to-transparent" />
      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-3 py-1 fire-gradient/20 text-fire-400 text-xs font-accent tracking-widest uppercase rounded-full mb-4 border border-fire-500/20">Our Story</span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-6 leading-tight text-balance">
              Where Every Bite<br />
              <span className="fire-text">Tells a Story</span>
            </h2>
            <p className="text-smoke-300 leading-relaxed mb-6">
              Born from a passion for authentic fire-grilled flavors, Meats And Meet has become Dindigul's beloved destination for premium non-veg cuisine. Our secret lies in the perfect blend of traditional Tamil Nadu spices and modern culinary artistry.
            </p>
            <p className="text-smoke-400 leading-relaxed mb-8">
              From our signature Moru Moru Chicken to our legendary Shawarma, every dish is crafted with love, fire, and an unwavering commitment to flavor. We don't just serve food — we create experiences.
            </p>
            <div className="flex flex-wrap justify-start gap-x-8 gap-y-4">
              {[
                { value: '4.4', label: 'Rating', icon: Star },
                { value: '175+', label: 'Reviews', icon: MessageCircle },
                { value: '7', label: 'Days Open', icon: Clock },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <stat.icon size={18} className="text-fire-400 mx-auto mb-1" />
                  <div className="text-2xl font-display font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-smoke-500 font-accent">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden fire-glow">
              <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop" alt="Our kitchen" className="w-full h-[400px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass rounded-xl px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full fire-gradient flex items-center justify-center shrink-0">
                    <Flame size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-accent font-medium">Fire-Grilled Perfection</div>
                    <div className="text-smoke-400 text-xs">Since 2020 • Dindigul</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 fire-gradient rounded-2xl opacity-20 blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 fire-gradient rounded-full opacity-10 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SignatureDishes({ dishes, onSelectDish }: { dishes: typeof SIGNATURE_DISHES; onSelectDish: (d: typeof SIGNATURE_DISHES[0]) => void }) {
  const { ref, isInView } = useScrollReveal();
  const popular = dishes.filter(d => d.popular);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 smoke-overlay" />
      <div ref={ref} className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 fire-gradient/20 text-fire-400 text-xs font-accent tracking-widest uppercase rounded-full mb-4 border border-fire-500/20">Signature Dishes</span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 text-balance">
            Our <span className="fire-text">Crown Jewels</span>
          </h2>
          <p className="text-smoke-400 max-w-lg mx-auto font-accent">Dishes that made us legendary in Dindigul</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {popular.map((dish, i) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              onClick={() => onSelectDish(dish)}
              data-cursor="view"
              className="group relative rounded-2xl overflow-hidden cursor-pointer fire-glow-hover transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/40 to-transparent" />
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 fire-gradient rounded-full text-white text-xs font-accent font-medium">★ Popular</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-fire-400 text-xs font-accent tracking-wider mb-1">{dish.subtitle || dish.category.toUpperCase()}</div>
                <h3 className="font-display text-xl font-bold text-white mb-1">{dish.name}</h3>
                <p className="text-smoke-300 text-sm line-clamp-2 mb-3">{dish.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold fire-text">{dish.price}</span>
                  <span className="text-fire-400 text-xs font-accent flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <ChevronRight size={12} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuSection({ categories, activeCategory, setCategory, dishes, onSelectDish }: { categories: typeof MENU_CATEGORIES; activeCategory: string; setCategory: (c: string) => void; dishes: typeof SIGNATURE_DISHES; onSelectDish: (d: typeof SIGNATURE_DISHES[0]) => void }) {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="menu" className="relative py-24 md:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fire-500/30 to-transparent" />
      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 fire-gradient/20 text-fire-400 text-xs font-accent tracking-widest uppercase rounded-full mb-4 border border-fire-500/20">Our Menu</span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 text-balance">
            Crafted with <span className="fire-text">Fire & Passion</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-accent transition-all duration-300 ${activeCategory === cat.id ? 'fire-gradient text-white fire-glow' : 'glass text-smoke-300 hover:text-white hover:bg-white/5'}`}
            >
              <cat.icon size={14} />
              {cat.label}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {dishes.map((dish, i) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                onClick={() => onSelectDish(dish)}
                data-cursor="view"
                className="group glass rounded-xl p-4 cursor-pointer hover:bg-white/5 transition-all duration-300 flex gap-4"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                  <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-accent font-semibold text-white text-sm group-hover:text-fire-400 transition-colors">{dish.name}</h4>
                    <span className="font-display font-bold fire-text text-sm shrink-0">{dish.price}</span>
                  </div>
                  <p className="text-smoke-500 text-xs mt-1 line-clamp-2">{dish.description}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(3)].map((_, s) => (
                      <Flame key={s} size={10} className={s < dish.spice ? 'text-fire-400' : 'text-smoke-700'} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function GallerySection({ images, onImageClick }: { images: typeof GALLERY_IMAGES; onImageClick: (i: number) => void }) {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="gallery" className="relative py-24 md:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fire-500/30 to-transparent" />
      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 fire-gradient/20 text-fire-400 text-xs font-accent tracking-widest uppercase rounded-full mb-4 border border-fire-500/20">Gallery</span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 text-balance">
            A Feast for the <span className="fire-text">Eyes</span>
          </h2>
        </motion.div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {images.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => onImageClick(i)}
              data-cursor="view"
              className="break-inside-avoid rounded-xl overflow-hidden cursor-pointer group relative"
            >
              <img src={img.src} alt={img.alt} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/40 transition-all duration-300 flex items-center justify-center">
                <Camera size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsSection({ reviews }: { reviews: typeof REVIEWS }) {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="reviews" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fire-500/30 to-transparent" />
      <div className="absolute inset-0 smoke-overlay" />
      <div ref={ref} className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 fire-gradient/20 text-fire-400 text-xs font-accent tracking-widest uppercase rounded-full mb-4 border border-fire-500/20">Reviews</span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 text-balance">
            What People <span className="fire-text">Say</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className={i < 4 ? 'text-fire-400 fill-fire-400' : 'text-fire-400'} />
              ))}
            </div>
            <span className="text-white font-accent font-semibold">{RESTAURANT.rating}</span>
            <span className="text-smoke-500 text-sm font-accent">({RESTAURANT.reviews} reviews)</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-xl p-6 hover:bg-white/5 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full fire-gradient flex items-center justify-center text-white font-accent font-bold text-sm">
                  {review.avatar}
                </div>
                <div>
                  <div className="text-white font-accent font-medium text-sm">{review.name}</div>
                  <div className="text-smoke-500 text-xs">{review.time}</div>
                </div>
                <div className="ml-auto flex">
                  {[...Array(review.rating)].map((_, s) => (
                    <Star key={s} size={12} className="text-fire-400 fill-fire-400" />
                  ))}
                </div>
              </div>
              <p className="text-smoke-300 text-sm leading-relaxed">{review.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fire-500/30 to-transparent" />
      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 fire-gradient/20 text-fire-400 text-xs font-accent tracking-widest uppercase rounded-full mb-4 border border-fire-500/20">Contact</span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 text-balance">
            Visit <span className="fire-text">Us Today</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-2xl p-5 sm:p-8"
          >
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-6">Find Us</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl fire-gradient/15 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={18} className="text-fire-400" />
                </div>
                <div>
                  <div className="text-smoke-500 text-[11px] font-accent tracking-wider uppercase mb-1">Address</div>
                  <p className="text-smoke-200 text-sm font-accent leading-relaxed">{RESTAURANT.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl fire-gradient/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone size={18} className="text-fire-400" />
                </div>
                <div>
                  <div className="text-smoke-500 text-[11px] font-accent tracking-wider uppercase mb-1">Phone</div>
                  <div className="space-y-1">
                    <a href={`tel:${RESTAURANT.phone}`} className="block text-smoke-200 text-sm font-accent hover:text-fire-400 transition-colors">{RESTAURANT.phone}</a>
                    <a href={`tel:${RESTAURANT.phone2}`} className="block text-smoke-200 text-sm font-accent hover:text-fire-400 transition-colors">{RESTAURANT.phone2}</a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl fire-gradient/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={18} className="text-fire-400" />
                </div>
                <div>
                  <div className="text-smoke-500 text-[11px] font-accent tracking-wider uppercase mb-1">Hours</div>
                  <p className="text-smoke-200 text-sm font-accent">12:30 PM – 10:30 PM</p>
                  <p className="text-smoke-500 text-xs font-accent mt-0.5">All 7 days</p>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-white/5">
              <a href={RESTAURANT.mapsUrl} target="_blank" rel="noopener"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 fire-gradient rounded-xl text-white text-sm font-accent font-medium fire-glow-hover transition-all duration-300">
                Get Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass rounded-2xl overflow-hidden h-[300px] md:h-auto"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3927.5!2d77.9897!3d10.3609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00ab7ab95b95ff%3A0x1de6a5a7c3d9321d!2sMEATS%20AND%20MEET!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.6) contrast(1.1) brightness(0.8) sepia(0.2)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Meats And Meet Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DishModal({ dish, onClose }: { dish: typeof SIGNATURE_DISHES[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-charcoal-900/90 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative glass rounded-2xl max-w-lg w-full overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="aspect-video overflow-hidden relative">
          <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent" />
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <X size={16} />
          </button>
        </div>
        <div className="p-6">
          {dish.subtitle && <div className="text-fire-400 text-xs font-accent tracking-wider uppercase mb-2">{dish.subtitle}</div>}
          <h3 className="font-display text-2xl font-bold text-white mb-2">{dish.name}</h3>
          <p className="text-smoke-300 text-sm leading-relaxed mb-4">{dish.description}</p>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-smoke-500 text-xs font-accent">Spice Level:</span>
            {[...Array(3)].map((_, s) => (
              <Flame key={s} size={14} className={s < dish.spice ? 'text-fire-400' : 'text-smoke-700'} />
            ))}
          </div>
          <div>
            <span className="font-display text-2xl font-bold fire-text">{dish.price}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function GalleryModal({ images, currentIndex, onClose }: { images: typeof GALLERY_IMAGES; currentIndex: number; onClose: () => void }) {
  const [index, setIndex] = useState(currentIndex);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex(i => (i + 1) % images.length);
      if (e.key === 'ArrowLeft') setIndex(i => (i - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [images.length, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal-900/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10">
        <X size={20} />
      </button>

      <button onClick={(e) => { e.stopPropagation(); setIndex((index - 1 + images.length) % images.length); }} className="absolute left-4 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10">
        <ChevronRight size={20} className="rotate-180" />
      </button>

      <button onClick={(e) => { e.stopPropagation(); setIndex((index + 1) % images.length); }} className="absolute right-4 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10">
        <ChevronRight size={20} />
      </button>

      <motion.img
        key={index}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        src={images[index].src}
        alt={images[index].alt}
        className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl"
        onClick={e => e.stopPropagation()}
      />

      <div className="absolute bottom-6 text-smoke-400 text-sm font-accent">
        {index + 1} / {images.length}
      </div>
    </motion.div>
  );
}

function OfflinePage({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="fixed inset-0 bg-charcoal-900 flex flex-col items-center justify-center p-8 text-center">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute w-1 h-1 bg-fire-500/20 rounded-full" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 3}s` }} />
        ))}
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
        <Flame size={48} className="text-fire-500/40 mx-auto mb-6" />
        <h2 className="font-display text-2xl font-bold text-white mb-3">The kitchen lost connection</h2>
        <p className="text-smoke-400 font-accent text-sm mb-8 max-w-sm">We're reconnecting to serve you. Check your internet and try again.</p>
        <button onClick={onRetry} className="px-8 py-3 fire-gradient rounded-full text-white font-accent font-medium fire-glow transition-all duration-300">
          Retry
        </button>
      </motion.div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <img src="/logo.png" alt="Meats And Meet" className="h-12 w-auto mb-4" style={{ filter: 'drop-shadow(0 0 8px rgba(235,77,56,0.3))' }} />
            <p className="text-smoke-500 text-sm font-accent leading-relaxed">Premium non-veg restaurant. Fire-grilled perfection since 2020.</p>
          </div>
          <div>
            <h4 className="text-white font-accent font-semibold text-sm mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['Menu', 'Gallery', 'Reviews', 'Contact'].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="block text-smoke-500 hover:text-fire-400 text-sm font-accent transition-colors">{link}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-accent font-semibold text-sm mb-4">Connect</h4>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/meatsandmeetdgl/" target="_blank" rel="noopener" className="w-9 h-9 glass rounded-full flex items-center justify-center text-smoke-400 hover:text-fire-400 hover:bg-fire-500/10 transition-all">
                <Instagram size={16} />
              </a>
              <a href="https://www.facebook.com/meatsandmeetdgl" target="_blank" rel="noopener" className="w-9 h-9 glass rounded-full flex items-center justify-center text-smoke-400 hover:text-fire-400 hover:bg-fire-500/10 transition-all">
                <Facebook size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-6 text-center">
          <p className="text-smoke-600 text-xs font-accent">© 2026 Meats And Meet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
