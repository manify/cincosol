import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Menu, ArrowUpRight, X } from 'lucide-react';
import { Instagram, Twitter, Facebook, Linkedin } from 'lucide-react';
import { useForm, ValidationError } from '@formspree/react';
import logo from './assets/logo.png';
import image from './assets/heroimg1.jpg';
import image1 from './assets/heroimg2.jpg';
import image2 from './assets/heroimg3.jpg';
import image3 from './assets/heroimg4.jpg';
import image4 from './assets/manav.png';
import image5 from './assets/team1.avif';
import image6 from './assets/team2.avif';
import image7 from './assets/team3.avif';
import image8 from './assets/team4.avif';
import image9 from './assets/naveen1.png';
import image10 from './assets/kalash.png';
import image11 from './assets/mayur.png';
import image12 from './assets/devash1.png';
import FloatingChatbot from './components/FloatingChatbot';
import { 
  MousePointerClick, 
  Share2, 
  BrainCircuit, // New icon for AI
  Code,         // New icon for Web Development
  PenTool, 
  TrendingUp 
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  // 1. New state to track the active section
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Background scroll logic
      setIsScrolled(window.scrollY > 80);

      // 2. Logic to detect which section is currently on screen
      const sections = ['home', 'services', 'about', 'team'];
      const scrollPosition = window.scrollY + 200; // 200px offset for the navbar height

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Run it once on mount to set the initial active state
    handleScroll(); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper function to handle smooth scrolling and setting the active state
  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setIsOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Helper array to keep the code clean
  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Team', id: 'team' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center px-6 py-4 transition-all duration-300">
      <div className={`relative w-full max-w-7xl flex items-center justify-between rounded-full px-6 py-3 border transition-all duration-300 ${
        isScrolled || isOpen
          ? "bg-white/90 backdrop-blur-md border-black/5 shadow-md" 
          : "bg-transparent border-white/10 shadow-none"
      }`}>
        
        {/* --- Logo Section --- */}
        <div className="flex items-center gap-1.5">
          <div className="w-8 h-8 flex items-center justify-center overflow-hidden rounded-lg cursor-pointer">
            <img 
              src={logo} 
              alt="Logo" 
              className="w-full h-full object-contain" 
              onClick={(e) => handleNavClick(e, 'home')}
            />
          </div>
          
          <span  
            onClick={(e) => handleNavClick(e, 'home')} 
            className={`font-poppins font-bold text-xl tracking-tight transition-colors duration-150 cursor-pointer ${
              isScrolled || isOpen ? "text-brand-dark" : "text-white"
            }`}
          >
            Cincosol
          </span>
        </div>

        {/* --- Desktop Links --- */}
        <div className={`hidden md:flex items-center gap-8 font-poppins text-sm transition-colors duration-300 ${
          isScrolled ? "text-brand-dark/70" : "text-white/70"
        }`}>
          {navLinks.map((link) => (
            <a 
              key={link.id}
              href={`#${link.id}`} 
              onClick={(e) => handleNavClick(e, link.id)} 
              // 3. Dynamic classes for active state
              className={`font-semibold transition-colors ${
                activeSection === link.id 
                  ? "text-brand-green" // Active color
                  : isScrolled ? "hover:text-brand-dark" : "hover:text-white" // Inactive hover colors
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* --- Action Button & Hamburger Toggle --- */}
        <div className="flex items-center gap-4 z-50">
          <button 
            className="hidden md:block bg-brand-green text-white font-bold py-2 px-5 rounded-full text-sm hover:scale-105 hover:shadow-[0_0_20px_#2979FF80] transition-all duration-300" 
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            Request a Quote
          </button>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-full md:hidden transition-colors ${
              isScrolled || isOpen ? "bg-black/5 text-brand-dark" : "bg-white/10 text-white"
            }`}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* --- Mobile Dropdown Menu --- */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-[110%] left-0 right-0 bg-white rounded-3xl p-6 shadow-xl border border-black/5 flex flex-col gap-4 md:hidden z-40 origin-top"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.id}
                  href={`#${link.id}`} 
                  onClick={(e) => handleNavClick(e, link.id)} 
                  // Active state for mobile links
                  className={`font-poppins font-medium text-lg transition-colors ${
                    activeSection === link.id
                      ? "text-brand-green font-bold"
                      : "text-brand-gray hover:text-brand-dark"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              
              <div className="w-full h-px bg-black/5 my-2"></div>
              
              <button 
                onClick={(e) => handleNavClick(e, 'contact')} 
                className="w-full bg-brand-green text-white font-bold py-3 rounded-full text-sm hover:shadow-[0_0_20px_#2979FF80] transition-all duration-300"
              >
                Request a Quote
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        
      </div>
    </nav>
  );
};

const Hero = () => {
  const imageStyles = "w-full h-[220px] md:h-[300px] object-cover rounded-[32px] shadow-lg";
  const filmColumns = [
    {
      duration: 18,
      offsetClass: "pt-0 lg:pt-8",
      frames: [
        { src: image, alt: "Marketing Strategy" },
        { src: image3, alt: "Woman working" },
        { src: image1, alt: "Creative team planning" },
      ],
    },
    {
      duration: 22,
      offsetClass: "pt-10 lg:pt-24",
      frames: [
        { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80", alt: "Laptop work" },
        { src: image2, alt: "Creative Design" },
        { src: image1, alt: "Digital collaboration" },
      ],
    },
  ];
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isCursorVisible, setIsCursorVisible] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const handlePointerType = () => setHasFinePointer(mediaQuery.matches);
    handlePointerType();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handlePointerType);
      return () => mediaQuery.removeEventListener("change", handlePointerType);
    }

    mediaQuery.addListener(handlePointerType);
    return () => mediaQuery.removeListener(handlePointerType);
  }, []);

  const handleMouseMove = (event) => {
    if (!hasFinePointer) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsCursorVisible(true)}
      onMouseLeave={() => setIsCursorVisible(false)}
      className="relative bg-[#1B1C1B] pt-32 pb-16 lg:pb-0 px-6 md:px-12 lg:px-24 z-10 overflow-hidden"
    >
      <AnimatePresence>
        {hasFinePointer && isCursorVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none z-[5] hidden md:block"
          >
            <motion.div
              className="absolute w-56 h-56 rounded-full blur-2xl bg-[radial-gradient(circle,rgba(41,121,255,0.22)_0%,rgba(41,121,255,0.12)_34%,rgba(41,121,255,0)_72%)]"
              animate={{
                x: cursorPosition.x - 112,
                y: cursorPosition.y - 112,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 30, mass: 1.1 }}
            />
            <motion.div
              className="absolute w-8 h-8"
              animate={{
                x: cursorPosition.x - 16,
                y: cursorPosition.y - 16,
              }}
              transition={{ type: "spring", stiffness: 250, damping: 34, mass: 0.55 }}
            >
              <motion.div
                className="w-full h-full rounded-full border border-white/55 bg-white/5"
                animate={{ scale: [1, 1.08, 1], opacity: [0.62, 0.38, 0.62] }}
                transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
              />
            </motion.div>
            <motion.div
              className="absolute w-1.5 h-1.5 rounded-full bg-white/90"
              animate={{
                x: cursorPosition.x - 0.75,
                y: cursorPosition.y - 0.75,
              }}
              transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.2 }}
            />
            <motion.div
              className="absolute w-12 h-12 rounded-full border border-brand-green/30"
              animate={{
                x: cursorPosition.x - 24,
                y: cursorPosition.y - 24,
                opacity: [0.3, 0.08, 0.3],
                scale: [0.95, 1.05, 0.95],
              }}
              transition={{
                x: { type: "spring", stiffness: 170, damping: 32, mass: 0.6 },
                y: { type: "spring", stiffness: 170, damping: 32, mass: 0.6 },
                opacity: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
        
        {/* --- Left Side: Text Content --- */}
        <div className="w-full lg:w-1/2 space-y-8 z-10 lg:pb-32">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl lg:text-[64px] font-bold text-white font-poppins leading-[1.1]"
          >
            <span className="font-handwriting italic font-normal tracking-[0.02em] text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.22)]">
              Next-Gen
            </span>{" "}
            <br/>
            Digital Solutions
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#86847E] text-lg max-w-lg leading-relaxed"
          >
            Transforming ideas into exceptional digital experiences. Partner with us to elevate your business to new heights through cutting-edge development and design.          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-6 relative"
          >
            <button onClick={(e) => {e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }} className="bg-brand-green text-white px-8 py-4 rounded-full font-bold text-sm hover:scale-105 hover:shadow-[0_0_20px_#2979FF80] transition-all duration-300">
              Request a Quote
            </button>
            
            
            {/* Handwriting Arrow */}
            <div className="absolute top-full left-20 mt-4 hidden md:block">
              <svg width="60" height="40" viewBox="0 0 60 40" fill="none" className="opacity-60">
                 <path d="M2 2C15 2 40 5 55 35M55 35L48 30M55 35L58 25" stroke="#86847E" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <p className="font-handwriting text-[#86847E] -rotate-12 text-sm mt-1">Let's start your journey here!</p>
            </div>
          </motion.div>
        </div>

        {/* --- Right Side: Vertical Film Strips --- */}
        <div className="w-full lg:w-1/2 relative z-10 flex gap-4 md:gap-6 lg:-mb-32">
          {filmColumns.map((column, columnIndex) => (
            <div key={`film-column-${columnIndex}`} className={`w-1/2 ${column.offsetClass}`}>
              <div className="relative h-[430px] md:h-[620px] overflow-hidden">
                <motion.div
                  animate={{ y: ["0%", "-50%"] }}
                  transition={{
                    duration: column.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="flex flex-col gap-4 md:gap-6"
                >
                  {[...column.frames, ...column.frames].map((frame, frameIndex) => (
                    <img
                      key={`${frame.alt}-${frameIndex}`}
                      src={frame.src}
                      alt={frame.alt}
                      className={imageStyles}
                    />
                  ))}
                </motion.div>

                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#1B1C1B] to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1B1C1B] to-transparent" />
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Background gradient effect */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none z-0" />
    </section>
  );
};

const TechLogos = () => {
  const [hoveredLogo, setHoveredLogo] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const logos = [
    { id: "informa", label: "Informa", color: "#587dff" },
    { id: "microsoft", label: "Microsoft", color: "#00a4ef" },
    { id: "logitech", label: "logitech", color: "#00b8fc" },
    { id: "informa", label: "Informa", color: "#587dff" },
    { id: "microsoft", label: "Microsoft", color: "#00a4ef" },
    { id: "logitech", label: "logitech", color: "#00b8fc" },
  ];

  const renderLogo = (logo, active) => {
    const textColor = active ? logo.color : "#86847E";

    if (logo.id === "informa") {
      return (
        <span
          style={{ color: textColor }}
          className="text-[28px] md:text-[34px] font-semibold tracking-tight transition-colors duration-300"
        >
          {logo.label}
        </span>
      );
    }

    if (logo.id === "microsoft") {
      return (
        <div className="flex items-center gap-2">
          <span className="grid grid-cols-2 gap-[2px] w-4 h-4">
            <span className="bg-[#f25022] rounded-[1px]" />
            <span className="bg-[#7fba00] rounded-[1px]" />
            <span className="bg-[#00a4ef] rounded-[1px]" />
            <span className="bg-[#ffb900] rounded-[1px]" />
          </span>
          <span style={{ color: textColor }} className="text-[28px] md:text-[34px] font-semibold tracking-tight transition-colors duration-300">
            {logo.label}
          </span>
        </div>
      );
    }

    return (
      <span style={{ color: textColor }} className="text-[30px] md:text-[36px] font-bold lowercase tracking-[0.05em] transition-colors duration-300">
        {logo.label}
      </span>
    );
  };

  return (
    <section className="bg-[#F3F1EB] pt-20 pb-16 px-6 md:px-12 lg:px-24">
      <style>
        {`
          @keyframes tech-marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden">
          <div
            className="flex w-max items-center gap-16 md:gap-24"
            style={{
              animation: "tech-marquee 24s linear infinite",
              animationPlayState: isPaused ? "paused" : "running",
            }}
          >
            {[...logos, ...logos].map((logo, index) => {
              const uniqueKey = `${logo.id}-${index}`;
              const active = hoveredLogo === uniqueKey;
              return (
                <div
                  key={uniqueKey}
                  onMouseEnter={() => {
                    setHoveredLogo(uniqueKey);
                    setIsPaused(true);
                  }}
                  onMouseLeave={() => {
                    setHoveredLogo(null);
                    setIsPaused(false);
                  }}
                  className={`py-2 transition-all duration-300 cursor-pointer select-none ${
                    active ? "scale-[1.03] drop-shadow-[0_0_18px_rgba(41,121,255,0.25)]" : ""
                  }`}
                >
                  {renderLogo(logo, active)}
                </div>
              );
            })}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#F3F1EB] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#F3F1EB] to-transparent" />
        </div>
      </div>
    </section>
  );
};
const Services = () => {
  const [activeService, setActiveService] = useState(null);

  const servicesData = [
    { 
      title: "Google Ads", 
      desc: "Maximize your ROI with targeted ad campaigns that drive high-quality traffic and conversions to your business.", 
      icon: MousePointerClick,
      details:
        "We plan, launch, and continuously optimize paid search campaigns focused on measurable revenue growth and efficient lead generation.",
      deliverables: [
        "Keyword and competitor intelligence",
        "Campaign architecture and ad copy testing",
        "Conversion tracking with monthly performance reviews",
      ],
      timeline: "2-3 weeks to launch, then weekly optimization cycles",
      bestFor: "Businesses looking for faster inbound leads with clear ROI visibility",
    },
    { 
      title: "Social Media", 
      desc: "Engage your audience and build lasting brand loyalty across all major social media platforms.", 
      icon: Share2,
      details:
        "We build platform-specific content systems that increase engagement, strengthen brand positioning, and support your acquisition funnel.",
      deliverables: [
        "Monthly content calendar and creative direction",
        "Platform-tailored reels, posts, and story sequences",
        "Community management and growth reporting",
      ],
      timeline: "1-2 weeks setup, then monthly content sprints",
      bestFor: "Brands that want consistent authority and audience growth",
    },
    { 
      title: "Artificial Intelligence", 
      desc: "Empower your business with advanced RAG pipelines, custom Machine Learning models, and intelligent AI chatbots.", 
      icon: BrainCircuit,
      details:
        "From custom copilots to retrieval pipelines, we design and deploy AI systems that automate support, improve decisions, and reduce manual effort.",
      deliverables: [
        "Use-case discovery and architecture blueprint",
        "RAG pipelines with document indexing and guardrails",
        "Deployment, analytics, and iteration roadmap",
      ],
      timeline: "3-6 weeks depending on data complexity and integrations",
      bestFor: "Teams aiming to automate workflows and scale support operations",
    },
    { 
      title: "Web Development", 
      desc: "Build scalable, high-performance web applications and custom websites tailored to your exact business needs.", 
      icon: Code,
      details:
        "We create conversion-focused websites and web apps with clean architecture, fast performance, and maintainable code foundations.",
      deliverables: [
        "UX-driven wireframes and responsive UI implementation",
        "Frontend/backend development with API integrations",
        "QA pass, launch support, and performance hardening",
      ],
      timeline: "4-8 weeks based on scope and integrations",
      bestFor: "Businesses needing a reliable product-ready web experience",
    },
    { 
      title: "UI/UX Design", 
      desc: "Beautiful, functional interfaces that users love. We combine stunning aesthetics with seamless usability.", 
      icon: PenTool,
      details:
        "We design intuitive digital journeys that improve usability, reduce friction, and convert visitors into long-term customers.",
      deliverables: [
        "User flows, wireframes, and clickable prototypes",
        "Visual design system with reusable components",
        "Handoff-ready files and implementation notes",
      ],
      timeline: "2-5 weeks from discovery to validated design system",
      bestFor: "Products that need better clarity, usability, and conversion paths",
    },
    { 
      title: "Search Optimization", 
      desc: "Climb the search rankings and increase your organic visibility with our data-driven SEO strategies.", 
      icon: TrendingUp,
      details:
        "We combine technical SEO, content strategy, and on-page optimization to increase your visibility for high-intent search traffic.",
      deliverables: [
        "Technical audit and issue resolution roadmap",
        "Keyword cluster strategy and content brief creation",
        "On-page optimization and ranking progress dashboards",
      ],
      timeline: "2-4 weeks foundation setup, then monthly growth iterations",
      bestFor: "Companies investing in sustainable, compounding organic traffic",
    },
  ];

  useEffect(() => {
    if (!activeService) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveService(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activeService]);

  const handleServiceInquiry = () => {
    setActiveService(null);
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 160);
  };

  return (
    // Background uses your custom 'brand-light'
    <section id="services" className="py-24 bg-brand-light px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, index) => {
          const IconComponent = service.icon;

          return (
            <motion.div
              key={index}
              whileHover={{ y: -12, rotate: -2 }}
              transition={{ 
                type: "spring", 
                stiffness: 600, 
                damping: 25,    
                mass: 0.5       
              }}
              // Card uses 'brand-dark' on hover
              className="group relative p-10 rounded-[32px] bg-white text-brand-dark shadow-sm transition-colors duration-75 cursor-pointer flex flex-col justify-between h-[320px] hover:bg-brand-dark hover:text-white"
            >
              <div>
                {/* Icon flips from dark to white */}
                <div className="mb-6 text-brand-dark transition-colors duration-75 group-hover:text-white">
                  <IconComponent size={36} strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl font-bold mb-4 font-poppins transition-colors duration-75 group-hover:text-white">
                  {service.title}
                </h3>
                
                {/* Description uses your custom 'brand-gray' */}
                <p className="text-sm leading-relaxed text-brand-gray transition-colors duration-75 group-hover:text-white/70">
                  {service.desc}
                </p>
              </div>
              
              {/* "Learn more" uses your custom 'brand-green' (which is now your blue accent color) */}
              <button
                type="button"
                onClick={() => setActiveService(service)}
                className="flex items-center gap-2 font-bold text-sm mt-6 transition-colors duration-75 group-hover:text-white text-left"
              >
                <span className="group-hover:text-brand-green">Learn more</span>
                <span className="text-brand-green">→</span>
              </button>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#101216]/70 backdrop-blur-md p-4 sm:p-6 flex items-end sm:items-center justify-center"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[36px] border border-white/10 bg-gradient-to-br from-[#171A20] via-[#1B1C1B] to-[#0F131A] text-white shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="p-6 sm:p-10">
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div>
                    <span className="inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] bg-white/10 text-brand-green">
                      Service Detail
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-bold mt-4 mb-3">{activeService.title}</h3>
                    <p className="text-white/75 leading-relaxed max-w-2xl">{activeService.details}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition"
                    aria-label="Close service details"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-xs uppercase tracking-[0.15em] text-white/45 mb-2">Ideal For</p>
                    <p className="text-sm text-white/85 leading-relaxed">{activeService.bestFor}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-xs uppercase tracking-[0.15em] text-white/45 mb-2">Expected Timeline</p>
                    <p className="text-sm text-white/85 leading-relaxed">{activeService.timeline}</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 mb-8">
                  <p className="text-xs uppercase tracking-[0.15em] text-white/45 mb-4">What You Get</p>
                  <div className="space-y-3">
                    {activeService.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <span className="mt-[6px] w-2 h-2 rounded-full bg-brand-green shrink-0" />
                        <p className="text-sm text-white/85 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleServiceInquiry}
                    className="bg-brand-green text-white font-bold px-6 py-3 rounded-full hover:scale-[1.02] hover:shadow-[0_0_20px_#2979FF80] transition-all"
                  >
                    Request This Service
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="border border-white/15 bg-white/5 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const About = () => {
  const [aboutCursorPosition, setAboutCursorPosition] = useState({ x: 0, y: 0 });
  const [isAboutCursorVisible, setIsAboutCursorVisible] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  const stats = [
    { value: "600+", label: "Global Clients", note: "Long-term partnerships across startups and enterprise teams." },
    { value: "40+", label: "Markets Served", note: "Delivery coverage across North America, EMEA, and APAC." },
    { value: "96%", label: "Retention Rate", note: "Consistent outcomes and repeat collaborations year after year." },
    { value: "24/7", label: "Delivery Rhythm", note: "Distributed teams supporting releases around the clock." },
  ];

  const regions = [
    { top: "11%", left: "23%", label: "North America", city: "Toronto / Austin" },
    { bottom: "28%", left: "29%", label: "South America", city: "Sao Paulo" },
    { top: "31%", left: "51%", label: "Europe", city: "London / Berlin" },
    { bottom: "20%", right: "12%", label: "Asia", city: "Singapore / Bangalore" },
  ];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const handlePointerType = () => setHasFinePointer(mediaQuery.matches);
    handlePointerType();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handlePointerType);
      return () => mediaQuery.removeEventListener("change", handlePointerType);
    }

    mediaQuery.addListener(handlePointerType);
    return () => mediaQuery.removeListener(handlePointerType);
  }, []);

  const handleAboutMouseMove = (event) => {
    if (!hasFinePointer) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setAboutCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <section
      id="about"
      className="relative py-28 md:py-32 px-6 md:px-10 lg:px-24 bg-[#10131A] text-white overflow-hidden"
      onMouseMove={handleAboutMouseMove}
      onMouseEnter={() => setIsAboutCursorVisible(true)}
      onMouseLeave={() => setIsAboutCursorVisible(false)}
    >
      <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[760px] h-[360px] bg-[radial-gradient(circle,rgba(41,121,255,0.20)_0%,rgba(41,121,255,0)_72%)]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[440px] h-[260px] bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0)_70%)]" />

      <AnimatePresence>
        {hasFinePointer && isAboutCursorVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none z-[5] hidden md:block"
          >
            <motion.div
              className="absolute w-44 h-44 rounded-full blur-3xl bg-[radial-gradient(circle,rgba(41,121,255,0.20)_0%,rgba(41,121,255,0)_70%)]"
              animate={{
                x: aboutCursorPosition.x - 88,
                y: aboutCursorPosition.y - 88,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 28, mass: 0.9 }}
            />
            <motion.div
              className="absolute w-6 h-6 rounded-full border border-white/55 bg-white/5"
              animate={{
                x: aboutCursorPosition.x - 12,
                y: aboutCursorPosition.y - 12,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.35 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[36px] border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.03] p-6 md:p-8 shadow-[0_18px_60px_rgba(0,0,0,0.35)] overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-brand-green/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 w-56 h-56 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 flex items-start justify-between mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/55 mb-2">Global Delivery Network</p>
              <h3 className="text-2xl md:text-3xl font-bold leading-tight">Built to ship across time zones</h3>
            </div>
            <span className="rounded-full border border-brand-green/35 bg-brand-green/15 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-brand-green">
              Live Coverage
            </span>
          </div>

          <div className="relative aspect-[16/10] rounded-[26px] border border-white/10 bg-[#0F131D]/80 overflow-hidden">
            <motion.img
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 0.28, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              src="https://framerusercontent.com/images/SCp7FO2Vzjb3PBs7DJ2txdvUZPU.png"
              alt="World Map"
              className="w-full h-full object-contain p-4"
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(16,19,28,0.6)_0%,rgba(16,19,28,0.12)_45%,rgba(16,19,28,0.6)_100%)]" />

            {regions.map((region, index) => (
              <motion.div
                key={region.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + index * 0.14, duration: 0.45 }}
                className="group absolute"
                style={{
                  top: region.top,
                  bottom: region.bottom,
                  left: region.left,
                  right: region.right,
                }}
              >
                <span className="absolute inset-0 rounded-full bg-brand-green/40 blur-md opacity-0 group-hover:opacity-100 transition duration-300 scale-[2.5]" />
                <span className="absolute inset-0 rounded-full bg-brand-green/35 animate-ping group-hover:animate-none scale-[1.7]" />
                <span className="relative block w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-brand-green border border-white/70 shadow-[0_0_0_2px_rgba(41,121,255,0.25)] group-hover:shadow-[0_0_24px_rgba(41,121,255,0.95)] transition-all duration-300" />

                <div className="pointer-events-none absolute left-1/2 top-[-10px] -translate-x-1/2 -translate-y-full rounded-xl border border-white/15 bg-[#0D111A]/90 px-3 py-2 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 whitespace-nowrap">
                  <p className="text-[11px] font-semibold text-white">{region.label}</p>
                  <p className="text-[10px] text-white/65">{region.city}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-3 mt-4">
            {["AMER", "EMEA", "APAC"].map((zone) => (
              <div key={zone} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-center">
                <p className="text-[10px] uppercase tracking-[0.15em] text-white/50">{zone}</p>
                <p className="text-sm font-semibold text-white mt-1">Active</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-3">About Cincosol</p>
          <h2 className="text-4xl md:text-5xl lg:text-[52px] font-bold leading-[1.05] mb-6 font-poppins">
            We partner with teams
            <br />
            worldwide to build
            <span className="text-brand-green"> digital momentum</span>
          </h2>
          <p className="text-white/65 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
            Our global footprint combines strategic thinking, engineering rigor, and design precision.
            We build products that launch faster, perform better, and scale with confidence.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-sm font-semibold text-white/85 mb-2">{stat.label}</p>
                <p className="text-xs text-white/55 leading-relaxed">{stat.note}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-brand-green text-white px-8 py-3.5 rounded-full font-bold hover:scale-[1.02] hover:shadow-[0_0_20px_#2979FF80] transition-all duration-300"
            >
              Start a Project
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border border-white/20 bg-white/[0.03] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/[0.08] transition-all duration-300"
            >
              Explore Services
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
const Portfolio = () => {
  const projects = [
    {
      title: "ABC Corporation: Brand Transformation Case",
      category: "Branding",
      img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "XYZ Tech Solutions: Impactful Portfolio Website",
      category: "Web Development",
      img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Acme Creative Studios: Portfolio Visibility Boost",
      category: "Marketing",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Solaris Energy: Green Tech UI/UX Design",
      category: "Design",
      img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80",
    }
  ];

  return (
    <section id="cases" className="py-32 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 lg:px-24 mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <h2 className="text-4xl lg:text-[42px] font-bold text-brand-dark mb-4 font-poppins">
            Compilation of our <br /> Success Stories
          </h2>
          <p className="text-brand-gray text-lg">
            We've cultivated a dynamic space where creativity seamlessly intertwines with strategy and innovation.
          </p>
        </motion.div>
        
        <button className="hidden md:block bg-brand-dark text-white px-8 py-4 rounded-full font-bold hover:bg-black transition-all">
          View All Projects
        </button>
      </div>

      {/* Horizontal Marquee Container */}
      <div className="flex overflow-hidden group">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            ease: "linear", 
            duration: 25, 
            repeat: Infinity 
          }}
          className="flex flex-nowrap gap-6 whitespace-nowrap min-w-full"
        >
          {/* We duplicate the array to ensure seamless looping */}
          {[...projects, ...projects].map((item, index) => (
            <div 
              key={index}
              className="relative w-[350px] md:w-[450px] aspect-[4/5] rounded-[40px] overflow-hidden flex-shrink-0 cursor-pointer shadow-xl border border-black/5"
            >
              {/* Image */}
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              
              {/* Overlay / Bottom Card Text */}
              <div className="absolute inset-x-4 bottom-4 bg-white p-6 rounded-[32px] shadow-lg border border-black/5 flex flex-col gap-2">
                <span className="text-brand-green bg-brand-dark px-3 py-1 rounded-full text-[10px] font-bold uppercase w-fit tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-brand-dark font-bold text-lg leading-snug whitespace-normal">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 text-brand-dark font-bold text-sm mt-2 uppercase tracking-tighter">
                  Read Case Study <ArrowUpRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
const Team = () => {
  const teamMembers = [
    {
      name: "Kailash Karia",
      role: "Creative Director",
      img: image10,
      marginB: "mb-12 md:mb-16",
      textOffset: "md:-translate-x-2",
      align: "items-center",
      textAlign: "text-center",
      // Squiggly arrow pointing down
      arrow: (
        <svg className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-brand-gray/50 hidden md:block" width="16" height="34" viewBox="0 0 16 34" fill="none">
          <path d="M8 1C8 1 -2 10 11 16C24 22 5 28 8 33M8 33L4 29M8 33L12 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      name: "Manav Thontia",
      role: "Co-founder & CTO",
      img: image4,
      marginB: "mb-12 md:mb-16",
      textOffset: "md:-translate-x-6 lg:-translate-x-12",
      align: "items-center md:items-start",
      textAlign: "text-center md:text-left",
      // Curved arrow pointing down-right
      arrow: (
        <svg className="absolute -bottom-8 -right-8 text-brand-gray/50 hidden md:block" width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M1 1C1 1 30 6 30 30M30 30L22 27M30 30L31 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      name: "Naveen Karia",
      role: "Founder & CEO",
      img: image9,
      marginB: "mb-20 md:mb-32",
      textOffset: "",
      align: "items-center",
      textAlign: "text-center",
      // Loop arrow pointing straight down
      arrow: (
        <svg className="absolute -bottom-14 left-1/2 -translate-x-1/2 text-brand-gray/50 hidden md:block" width="24" height="42" viewBox="0 0 24 42" fill="none">
          <path d="M16 1C16 1 24 12 12 16C0 20 -2 10 10 8C22 6 20 28 14 40M14 40L8 35M14 40L20 37" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      name: "Mayur Karia",
      role: "AI Engineer",
      img: image11,
      marginB: "mb-16 md:mb-20",
      textOffset: "md:-translate-x-6 lg:-translate-x-10",
      align: "items-center md:items-start",
      textAlign: "text-center md:text-left",
      // Curved arrow pointing down-right
      arrow: (
        <svg className="absolute -bottom-10 -right-6 text-brand-gray/50 hidden md:block" width="28" height="36" viewBox="0 0 28 36" fill="none">
          <path d="M1 1C1 1 26 6 26 34M26 34L18 31M26 34L27 26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      name: "Devash Fufal",
      role: "Operations Head",
      img: image12,
      marginB: "mb-12 md:mb-24",
      textOffset: "md:translate-x-4 lg:translate-x-8",
      align: "items-center md:items-end",
      textAlign: "text-center md:text-right",
      // Curved arrow pointing down-left
      arrow: (
        <svg className="absolute -bottom-10 -left-6 text-brand-gray/50 hidden md:block" width="28" height="36" viewBox="0 0 28 36" fill="none">
          <path d="M27 1C27 1 2 6 2 34M2 34L10 31M2 34L1 26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
  ];

  return (
    <section id="team" className="py-24 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-[32px] md:text-[42px] font-bold text-brand-dark mb-4 font-poppins leading-tight"
        >
          Meet Our Exceptional Team
        </motion.h2>
        <p className="text-brand-gray text-sm font-poppins">
          Our team is driven by a shared commitment to excellence and a relentless pursuit of success.
        </p>
      </div>

      {/* Team Grid - Using items-end to stick images perfectly to the floor.
        Flex-wrap added for mobile responsiveness.
      */}
      <div className="max-w-7xl mx-auto flex flex-wrap lg:flex-nowrap items-end justify-center lg:justify-between min-h-[500px] gap-12 lg:gap-4 mt-12 lg:mt-0 px-4">
        {teamMembers.map((member, index) => (
          
          <div key={index} className={`flex flex-col w-full sm:w-1/3 lg:w-1/5 ${member.align}`}>
            
            {/* Dynamic Text and Arrow Area */}
            {/* marginB offsets the text upwards creating the staggered look */}
            <div className={`relative flex flex-col justify-end z-10 ${member.textAlign} ${member.textOffset} ${member.marginB}`}>
              <h4 className="font-bold text-brand-dark text-sm md:text-base font-poppins whitespace-nowrap">
                {member.name}
              </h4>
              <p className="text-brand-gray text-[10px] md:text-xs font-poppins mt-1">
                {member.role}
              </p>
              
              {/* Hand-drawn SVG arrows specifically mapped to each person */}
              {member.arrow}
            </div>

            {/* Image Container */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="w-[85%] sm:w-[90%] lg:w-full relative group cursor-pointer mx-auto lg:mx-0"
            >
              <img 
                src={member.img} 
                alt={member.name} 
                className="w-full h-auto object-contain grayscale hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105 origin-bottom"
              />
            </motion.div>
            
          </div>
        ))}
      </div>
    </section>
  );
};
const Footer = () => {
  const [state, handleSubmit] = useForm("xjgewlql");

  return (
    <footer className="bg-brand-light pt-20">
      <div className="max-w-7xl mx-auto px-8 lg:px-24">
        
        {/* --- Top CTA Banner with Contact Form --- */}
        <motion.div 
          id="contact"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-brand-dark rounded-[50px] p-8 md:p-16 overflow-hidden z-10"
        >
          {/* Background Glow Effect - Now using your brand-green */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-green/5 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Text Content */}
            <div className="text-left">
              <h2 className="text-white text-3xl md:text-[42px] font-bold font-poppins leading-tight mb-6">
                Ready to Elevate Your Brand?
              </h2>
              <p className="text-brand-gray text-base mb-8 max-w-md leading-relaxed">
                Unlock the full potential of your business with our dynamic digital strategies and innovative solutions.
              </p>

              {/* Handwriting Decoration - EXACTLY like the picture */}
              
            </div>

            {/* Right: The Form */}
            <div className="w-full">
              {state.succeeded ? (
                <div className="bg-white/5 border border-brand-green/20 p-10 rounded-[32px] text-center">
                  <p className="text-brand-green font-bold text-xl font-poppins">Thanks for joining!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <input
                      id="email"
                      type="email" 
                      name="email"
                      placeholder="Your Email Address"
                      className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-500 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all font-poppins"
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 text-xs ml-2" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Your Message"
                      rows="3"
                      className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-500 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all font-poppins resize-none"
                    />
                    <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-400 text-xs ml-2" />
                  </div>

                  <motion.button 
                    type="submit" 
                    disabled={state.submitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 600, damping: 25 }}
                    className="bg-brand-green text-white font-bold py-4 rounded-full text-base hover:shadow-lg hover:shadow-brand-green/30 disabled:opacity-50 transition-all font-poppins"
                  >
                    {state.submitting ? "Sending..." : "Send Message"}
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </motion.div>

       {/* --- Standard Footer Links Area --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-20 border-b border-black/5">
          <div className="flex flex-col gap-8">
            
            {/* Cincosol Logo Integration */}
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-8 flex items-center justify-center overflow-hidden rounded-lg">
                <img 
                  src={logo} 
                  alt="Cincosol Logo" 
                  className="w-full h-full object-contain" 
                />
              </div>
              <span className="text-brand-dark font-bold text-2xl tracking-tighter font-poppins">
                Cincosol
              </span>
            </div>

            <p className="text-brand-gray text-sm leading-relaxed max-w-[240px]">
              Next gen digital solution.
              <br/><br/>
              info@cincosol.com
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "https://www.instagram.com/cincosol_/" },
                { icon: Facebook, href: "#" },
                { icon: Linkedin, href: "https://www.linkedin.com/company/cincosol/" },
              ].map((item, i) => {
                const Icon = item.icon;
                const isExternal = item.href.startsWith("http");

                return (
                  <a
                    key={i}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="w-10 h-10 border border-black/10 rounded-full flex items-center justify-center text-brand-dark hover:bg-brand-dark hover:text-white transition-all"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-brand-dark font-poppins">Home</h4>
            <ul className="flex flex-col gap-3 text-brand-gray text-sm font-medium">
              <li className="hover:text-brand-dark cursor-pointer">About</li>
              <li className="hover:text-brand-dark cursor-pointer">Services</li>

            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-brand-dark font-poppins">Services</h4>
            <ul className="flex flex-col gap-3 text-brand-gray text-sm font-medium">
              <li className="hover:text-brand-dark cursor-pointer">Web Development</li>
              <li className="hover:text-brand-dark cursor-pointer">UI/UX Design</li>
              <li className="hover:text-brand-dark cursor-pointer flex items-center gap-1 font-bold"  onClick={(e) => {e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });}} >
                See All <ArrowUpRight size={14} />
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-brand-dark font-poppins">For Companies</h4>
            <ul className="flex flex-col gap-3 text-brand-gray text-sm font-medium">
              <li className="hover:text-brand-dark cursor-pointer">Work With Us</li>
              <li className="hover:text-brand-dark cursor-pointer" onClick={(e) => {e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });}}>Contact Us</li>
            </ul>
          </div>
        </div>

        {/* --- Copyright --- */}
        <div className="flex justify-center items-center py-10 text-center">
          <p className="text-brand-gray text-xs font-medium">Copyright© 2026. Cincosol. All Rights Reserved.</p>
          
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-brand-light min-h-screen">
      <Navbar />
      <Hero />
      <TechLogos />
     
      <Services />
      <About />
      <Team/>
      {/* <ContactForm/> */}
      {/* <Portfolio /> */}
      <Footer/>
      {/* <FloatingChatbot /> */}
    </div>
  );
}
