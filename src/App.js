import React, { useState } from 'react';
import logo from './logo.jpg';

// ============================================
// REUSABLE COMPONENTS
// ============================================

// Button Component
const Button = ({ children, variant = 'red', className = '', onClick, type = 'button', ...props }) => {
  const baseClasses = 'px-8 py-4 font-bold uppercase text-xs tracking-widest transition shadow-xl';
  const variants = {
    red: 'red-btn hover:bg-red-700',
    dark: 'dark-btn hover:bg-gray-900',
    outline: 'border border-gray-200 hover:border-red-500 bg-transparent'
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${className}`} 
      onClick={onClick}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
};

// NavLink Component
const NavLink = ({ href, children, isActive }) => {
  return (
    <a 
      href={href} 
      className={`nav-link ${isActive ? 'text-red-500' : ''}`}
    >
      {children}
    </a>
  );
};

// Section Title Component
const SectionTitle = ({ subtitle, title, showLine = true, className = '' }) => {
  return (
    <div className={`text-center mb-16 ${className}`}>
      {subtitle && (
        <h2 className={`text-sm font-bold uppercase tracking-[0.4em] text-gray-500 mb-2 ${showLine ? 'border-b-2 border-red-500 inline-block pb-1' : ''}`}>
          {subtitle}
        </h2>
      )}
      {title && (
        <h3 className="text-3xl font-bold uppercase">{title}</h3>
      )}
    </div>
  );
};

// Process Card Component
const ProcessCard = ({ image, title, description, reverse = false }) => {
  return (
    <div className={`space-y-6 ${reverse ? 'md:flex-row-reverse' : ''}`}>
      <div className="overflow-hidden aspect-[4/3] rounded-sm">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="process-border">
        <h4 className="text-xl font-extrabold uppercase mb-3">{title}</h4>
        <p className="text-sm text-gray-500 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

// Gallery Item Component
const GalleryItem = ({ image, title }) => {
  return (
    <div className="gallery-item relative overflow-hidden h-72 group cursor-pointer">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover"
      />
      <div className="gallery-overlay absolute inset-0 flex flex-col justify-center items-center text-white p-6">
        <h4 className="font-bold uppercase tracking-widest mb-2">{title}</h4>
      </div>
    </div>
  );
};

// Testimonial Card Component
const TestimonialCard = ({ quote, author }) => {
  return (
    <div className="bg-white p-8 border border-gray-100 italic text-gray-500 shadow-sm">
      "{quote}"
      <div className="mt-6 font-bold text-gray-800 uppercase text-[10px] tracking-widest not-italic">— {author}</div>
    </div>
  );
};

// Icon Components
const MapPinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const PhoneIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const MessageCircleIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

// Form Input Component
const FormInput = ({ type = 'text', placeholder, required = false, className = '' }) => {
  const inputClasses = `w-full border-b border-gray-200 p-3 focus:border-red-500 outline-none transition text-sm ${className}`;
  
  if (type === 'textarea') {
    return (
      <textarea 
        className={inputClasses} 
        placeholder={placeholder} 
        required={required}
        rows={4}
      />
    );
  }
  
  return (
    <input 
      type={type} 
      className={inputClasses} 
      placeholder={placeholder} 
      required={required}
    />
  );
};

// ============================================
// MAIN PAGE COMPONENTS
// ============================================

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center">
          <img src={logo} alt="Nalamula's Kitchen" className="h-16 mr-3" />
        </div>

        <nav className="hidden lg:flex items-center space-x-6 uppercase">
          <NavLink href="#home">Home</NavLink>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#process">Our Process</NavLink>
          <NavLink href="#gallery">Gallery</NavLink>
          <NavLink href="#testimonials">Reviews</NavLink>
          <a href="#book" className="nav-link border border-gray-200 px-4 py-2 hover:border-red-500 transition">Get Quote</a>
        </nav>
        
        <div 
          className="lg:hidden text-2xl cursor-pointer"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute top-0 right-0 h-full w-[80%] bg-white shadow-2xl">
            <div className="p-6">
              <div className="flex justify-end mb-8">
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl text-gray-600 hover:text-red-500"
                >
                  ×
                </button>
              </div>
              <nav className="flex flex-col space-y-6 uppercase">
                <NavLink href="#home" onClick={() => setIsMenuOpen(false)}>Home</NavLink>
                <NavLink href="#about" onClick={() => setIsMenuOpen(false)}>About</NavLink>
                <NavLink href="#process" onClick={() => setIsMenuOpen(false)}>Our Process</NavLink>
                <NavLink href="#gallery" onClick={() => setIsMenuOpen(false)}>Gallery</NavLink>
                <NavLink href="#testimonials" onClick={() => setIsMenuOpen(false)}>Reviews</NavLink>
                <a href="#book" className="nav-link" onClick={() => setIsMenuOpen(false)}>Get Quote</a>
              </nav>
            </div>
          </div>
          <div 
            className="absolute inset-0 bg-black bg-opacity-50" 
            onClick={() => setIsMenuOpen(false)}
          />
        </div>
      )}
    </header>
  );
};

// Hero Section Component
const Hero = () => {
  return (
    <section id="home" className="hero-bg h-[85vh] flex items-center justify-center text-center px-6 relative">
      <div className="max-w-5xl">
        <h1 className="text-white text-5xl md:text-8xl font-extrabold uppercase tracking-tight mb-2">
          Nalamula's <br /> Kitchen
        </h1>
        <p className="text-white text-lg md:text-xl font-light mb-10 tracking-wide italic text-stone-200">
          Catering for All Occasions
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center uppercase text-xs font-bold tracking-widest">
          <a href="#gallery" className="dark-btn text-white px-8 py-4 transition shadow-xl">View Our Work</a>
          <a href="#about" className="red-btn text-white px-8 py-4 transition shadow-xl">Our Story</a>
        </div>
      </div>
    </section>
  );
};

// Process Section Component
const Process = () => {
  const processes = [
    {
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80',
      title: 'We Cook',
      description: 'Fresh ingredients, prepared live at your venue. We bring our mobile kitchen equipment to ensure every dish is served at its peak flavor and temperature.'
    },
    {
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80',
      title: 'We Serve',
      description: 'Our professional waitstaff manages the flow of your event, providing attentive service so you can relax and focus on your guests.'
    },
    {
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80',
      title: 'We Clean',
      description: 'Complete venue restoration. We handle the cleanup entirely, leaving your space spotless as if we were never there.'
    }
  ];

  return (
    <section id="process" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <SectionTitle 
          subtitle="Our Process" 
          showLine={false}
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {processes.map((process, index) => (
          <ProcessCard 
            key={index}
            image={process.image}
            title={process.title}
            description={process.description}
          />
        ))}
      </div>
    </section>
  );
};

// About Section Component
const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <div className="relative p-4">
            <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-red-500"></div>
            <img 
              src="https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=800&q=80" 
              alt="Plated Dish" 
              className="relative z-10 rounded-sm shadow-xl"
            />
          </div>
        </div>
        <div className="md:w-1/2">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-500 mb-4">About Us</h2>
          <h3 className="text-4xl font-extrabold uppercase mb-6 leading-tight">Need a Catering Service?</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Nalamula's Kitchen is available for all occasions with reasonable prices. We offer platters from R460 to R850, bringing quality catering services directly to your event.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            At Nalamula's Kitchen, we specialize in making your event memorable with delicious food and professional service.
          </p>
          <div className="grid grid-cols-2 gap-8 mt-10">
            <div>
              <div className="text-3xl font-extrabold text-gray-800">100%</div>
              <div className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">Custom Menus</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-gray-800">5-Star</div>
              <div className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">Service Level</div>
            </div>
          </div>
          <a href="#book" className="inline-block mt-10 red-btn text-white px-10 py-4 text-xs font-bold uppercase tracking-widest transition shadow-lg">Request Proposal</a>
        </div>
      </div>
    </section>
  );
};

// Gallery Section Component
const Gallery = () => {
  const galleryItems = [
    {
      image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=600&q=80',
      title: 'Private Dinner'
    },
    {
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
      title: 'Corporate Events'
    },
    {
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
      title: 'Weddings'
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <SectionTitle 
          subtitle="Our Work"
          title="A Visual Feast"
        />
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {galleryItems.map((item, index) => (
          <GalleryItem 
            key={index}
            image={item.image}
            title={item.title}
          />
        ))}
      </div>
    </section>
  );
};

// Testimonials Section Component
const Testimonials = () => {
  const testimonials = [
    {
      quote: "Flawless service and the food was better than most 5-star restaurants.",
      author: "Sarah T."
    },
    {
      quote: "They left our kitchen cleaner than it was when they arrived. Highly recommend.",
      author: "James W."
    },
    {
      quote: "A truly immersive culinary experience for our corporate team building.",
      author: "Elena R."
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-gray-50 px-6">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <SectionTitle subtitle="Testimonials" />
      </div>
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard 
            key={index}
            quote={testimonial.quote}
            author={testimonial.author}
          />
        ))}
      </div>
    </section>
  );
};

// Booking Section Component
const Booking = () => {
  const [showMessage, setShowMessage] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowMessage(true);
    e.target.reset();
    setTimeout(() => setShowMessage(false), 5000);
  };

  return (
    <section id="book" className="py-24 bg-[#2b2d42] px-6">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 shadow-2xl border-t-8 border-red-500">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold uppercase mb-4 tracking-tighter">Request A Proposal</h2>
          <div className="w-12 h-1 bg-red-500 mx-auto"></div>
        </div>
        <form id="bookingForm" onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <FormInput type="text" placeholder="Full Name" required />
            <FormInput type="email" placeholder="Email Address" required />
          </div>
          <div className="space-y-6">
            <FormInput type="number" placeholder="Guests" />
            <FormInput type="date" />
          </div>
          <div className="md:col-span-2">
            <FormInput type="textarea" placeholder="Tell us about your event..." />
          </div>
          <div className="md:col-span-2 text-center">
            <Button variant="red" className="px-16 py-4">Submit Inquiry</Button>
            <p id="formMsg" className={`mt-4 text-green-600 font-bold ${showMessage ? 'block' : 'hidden'} uppercase text-[10px] tracking-widest`}>
              Inquiry Sent!
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-12 pb-10 px-4 md:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-16">
        <div className="col-span-1">
          <img src={logo} alt="Nalamula's Kitchen" className="h-16 mb-6" />
          <p className="text-xs leading-relaxed mb-6 italic">
            We cater for all occasions with reasonable prices. Platters available from R460 to R850.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-8">Navigation</h4>
          <ul className="space-y-3 text-[10px] uppercase font-bold tracking-wider">
            <li><a href="#home" className="hover:text-red-500 transition">Home</a></li>
            <li><a href="#about" className="hover:text-red-500 transition">About Us</a></li>
            <li><a href="#process" className="hover:text-red-500 transition">Our Process</a></li>
            <li><a href="#gallery" className="hover:text-red-500 transition">Gallery</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-8">Contact Us</h4>
          <p className="text-[10px] uppercase mb-2 flex items-center gap-2">
            <MapPinIcon className="inline" /> Pieterskraal
          </p>
          <p className="text-[10px] uppercase mb-2 flex items-center gap-2">
            <PhoneIcon className="inline" /> 079 023 4457
          </p>
          <p className="text-[10px] uppercase mb-2 flex items-center gap-2">
            <PhoneIcon className="inline" /> 072 4437 422
          </p>
          <p className="text-[10px] uppercase mb-2 flex items-center gap-2">
            <MessageCircleIcon className="inline" /> WhatsApp Available
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-8">Newsletter</h4>
          <div className="flex">
            <input 
              type="email" 
              className="bg-gray-800 border-none p-3 text-[10px] w-full focus:ring-0 outline-none" 
              placeholder="EMAIL"
            />
            <button className="bg-red-500 text-white px-4 py-2 font-bold uppercase text-[10px]">GO</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-gray-800 pt-10 text-center">
        <p className="text-[9px] uppercase tracking-[0.3em]">&copy; 2026 Nalamula's Kitchen. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

// ============================================
// MAIN APP COMPONENT
// ============================================

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Process />
      <About />
      <Gallery />
      <Testimonials />
      <Booking />
      <Footer />
    </div>
  );
}

export default App;
