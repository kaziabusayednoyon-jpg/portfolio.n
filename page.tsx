'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Mail, 
  MapPin, 
  ArrowUpRight, 
  Facebook, 
  Instagram, 
  Cpu, 
  Briefcase, 
  BookOpen, 
  Award, 
  Sparkles, 
  Globe, 
  ChevronRight, 
  Menu, 
  X,
  Home,
  Palette,
  CheckCircle,
  FolderOpen,
  User,
  Calendar,
  Layers,
  Heart,
  FileText,
  Bookmark,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export default function PortfolioPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Academic pathways expand/collapse flags
  const [expandedSsc, setExpandedSsc] = useState(false);
  const [expandedHsc, setExpandedHsc] = useState(false);
  const [expandedGoal, setExpandedGoal] = useState(false);

  // Documents & Certificates cards expand/collapse flags
  const [expandedDoc1, setExpandedDoc1] = useState(false);
  const [expandedDoc2, setExpandedDoc2] = useState(false);
  const [expandedDoc3, setExpandedDoc3] = useState(false);

  // Handle scroll backdrop blur in navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver for active section highlighting & reveal animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-15% 0px -45% 0px',
      threshold: 0.1,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          if (entry.target.id) {
            setActiveSection(entry.target.id);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // Premium offset for navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0c0c0c] text-[#eaeaea] selection:bg-[#c9a84c] selection:text-black antialiased overflow-x-hidden font-sans">
      
      {/* 1. FLOATING NAV (Blur backdrop, name left, links center, circular photo right) */}
      <nav className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 pt-4 sm:pt-6 transition-all duration-300">
        <div className={`max-w-6xl mx-auto rounded-3xl border border-white/[0.08] backdrop-blur-xl px-4 sm:px-6 py-3 transition-all duration-300 flex flex-col space-y-3 ${
          scrolled ? 'bg-black/95 shadow-2xl shadow-black/80 border-[#c9a84c]/20' : 'bg-black/85'
        }`}>
          
          {/* Top header row */}
          <div className="flex items-center justify-between w-full">
            {/* Brand Left */}
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => scrollToSection('home')}>
              <span className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#c9a84c] to-amber-200 flex items-center justify-center text-black font-serif font-bold text-sm shadow-md shadow-[#c9a84c]/20">
                AN
              </span>
              <span className="font-serif text-sm sm:text-base tracking-widest text-white font-medium group-hover:text-[#c9a84c] transition-colors duration-300">
                ABU SAYED NOYON
              </span>
            </div>

            {/* Nav Links Center */}
            <div className="hidden lg:flex items-center justify-center bg-white/[0.02] border border-white/[0.05] rounded-full p-1 space-x-1">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'education', label: 'Resume' },
                { id: 'skills', label: 'Skills' },
                { id: 'goals', label: 'Goals' },
                { id: 'documents', label: 'Documents' },
                { id: 'contact', label: 'Contact' }
              ].map((link) => (
                <button 
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-xs font-semibold tracking-wide transition-all duration-305 px-4.5 py-2 rounded-full ${
                    activeSection === link.id 
                      ? 'bg-[#c9a84c] text-black shadow-md shadow-[#c9a84c]/25 font-bold' 
                      : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Circular Photo Button Right */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => scrollToSection('home')}
                className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-[#c9a84c]/40 hover:border-[#c9a84c] hover:scale-105 transition-all duration-300 shadow-md shadow-[#c9a84c]/15 flex-shrink-0 cursor-pointer"
                title="Return to Home"
              >
                <Image 
                  src="https://i.postimg.cc/wMMFd4X3/1000033972.jpg"
                  alt="Abu Sayed Noyon mini headshot"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>

              {/* Mobile Hamburger toggle */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-neutral-400 hover:text-[#c9a84c] focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Lower row: Information Bar matching exact request with clean static glass effect and no animation */}
          <div className="w-full border-t border-white/[0.06] pt-2.5 flex items-center space-x-3 sm:space-x-4 overflow-x-auto scrollbar-hide select-none transition-all duration-300">
            {/* HOME */}
            <button 
              onClick={() => scrollToSection('home')}
              className="glass-info-btn group shrink-0"
              title="Scroll to Home"
            >
              <Home size={12} className="text-[#c9a84c] group-hover:text-amber-200 transition-colors duration-250" />
              <span>Home</span>
            </button>

            {/* SKILLS */}
            <button 
              onClick={() => scrollToSection('skills')}
              className="glass-info-btn group shrink-0"
              title="Scroll to Skills"
            >
              <Sparkles size={12} className="text-[#c9a84c] group-hover:text-amber-200 transition-colors duration-250" />
              <span>Skills</span>
            </button>

            {/* HOBBIES */}
            <button 
              onClick={() => scrollToSection('hobbies')}
              className="glass-info-btn group shrink-0"
              title="Scroll to Hobbies"
            >
              <Heart size={12} className="text-[#c9a84c] group-hover:text-amber-200 transition-colors duration-250" />
              <span>Hobbies</span>
            </button>

            {/* CERTIFICATE */}
            <button 
              onClick={() => scrollToSection('documents')}
              className="glass-info-btn group shrink-0"
              title="Scroll to Certificates"
            >
              <Award size={12} className="text-[#c9a84c] group-hover:text-amber-200 transition-colors duration-250" />
              <span>Certificate</span>
            </button>
          </div>

        </div>

        {/* Mobile Navigation Menu */}
        <div className={`lg:hidden fixed inset-x-0 top-[90px] bg-[#0c0c0c]/98 z-40 transition-all duration-350 ease-in-out border-b border-[#c9a84c]/10 shadow-2xl ${
          mobileMenuOpen ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-10 opacity-0 pointer-events-none'
        }`}>
          <div className="flex flex-col p-6 space-y-4 max-w-sm mx-auto">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'education', label: 'Resume' },
              { id: 'skills', label: 'Skills' },
              { id: 'goals', label: 'Goals' },
              { id: 'documents', label: 'Documents & Certificates' },
              { id: 'contact', label: 'Contact' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-left text-base font-serif px-4 py-2.5 rounded-xl border transition-colors duration-300 ${
                  activeSection === link.id 
                    ? 'bg-[#c9a84c]/10 border-[#c9a84c] text-[#c9a84c]' 
                    : 'border-transparent text-neutral-300 hover:text-[#c9a84c]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="pt-24 select-none">
        
        {/* 2. HERO: Pure dark layout with blinking dot, gold italic accent titles, stats, organic blob float */}
        <section id="home" className="reveal min-h-screen flex flex-col justify-center py-16 px-6 relative overflow-hidden">
          
          {/* Subtle cosmic elements */}
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-gradient-to-tr from-[#c9a84c]/5 to-transparent rounded-full blur-[120px] pointer-events-none"></div>

          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero details left column */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 md:space-y-8">
              
              {/* Serif gold accent header */}
              <h1 className="font-serif leading-[1.05] text-5xl sm:text-6xl md:text-7xl lg:text-[80px] tracking-tight text-white font-light max-w-3xl">
                Abu <span className="text-[#c9a84c] font-serif font-semibold italic">Sayed</span> <br />
                Noyon
              </h1>
              
              <p className="font-sans text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed font-light max-w-lg">
                Aspiring International Business Leader & Corporate Strategist. Passionate about AI integrations, project workflows, and global commerce academies.
              </p>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 w-full pt-2">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-[#c9a84c] hover:bg-[#dfbc5e] text-[#0c0c0c] font-semibold text-xs tracking-widest uppercase px-8 py-4 rounded-full transition-all duration-300 shadow-xl shadow-[#c9a84c]/10 flex items-center space-x-1 border border-transparent"
                >
                  <span>Get In Touch ↗</span>
                </button>
                <button 
                  onClick={() => scrollToSection('goals')}
                  className="bg-white/5 hover:bg-white/10 text-white font-semibold text-xs tracking-widest uppercase px-8 py-4 rounded-full border border-white/10 backdrop-blur-md transition-all duration-300 shadow-lg"
                >
                  <span>View Goals</span>
                </button>
              </div>

            </div>

            {/* Right column: Perfect Profile Golden Circle frame & Permanent Address */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] flex items-center justify-center z-10 animate-fade-in">
                
                {/* Beautiful active outer blur circular shadow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#c9a84c] to-amber-300 rounded-full blur-[35px] opacity-30 animate-pulse"></div>
                
                {/* Perfect Golden Circle frame with gradient border */}
                <div className="relative w-full h-full rounded-full p-1 sm:p-1.5 bg-gradient-to-tr from-[#c9a84c] via-amber-200 to-[#c9a84c] shadow-2xl shadow-black/95 overflow-hidden flex items-center justify-center">
                  <div className="w-full h-full relative rounded-full overflow-hidden bg-[#0c0c0c]">
                    <Image 
                      src="https://i.postimg.cc/wMMFd4X3/1000033972.jpg"
                      alt="Abu Sayed Noyon profile portrait"
                      fill
                      priority
                      className="object-cover scale-[1.01] hover:scale-105 transition-transform duration-700 rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

              </div>

              {/* Elegant dynamic Glass Address Badge under the profile picture - brought up visually */}
              <div className="relative z-20 -mt-8 sm:-mt-12 bg-black/85 border border-[#c9a84c]/20 backdrop-blur-md rounded-2xl p-4 flex items-center space-x-3.5 max-w-[340px] sm:max-w-[360px] shadow-2xl shadow-black/85 transition-all duration-300 hover:border-[#c9a84c]/50">
                <div className="w-9 h-9 rounded-full bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c] shrink-0">
                  <MapPin size={15} />
                </div>
                <div className="text-left font-sans">
                  <span className="block text-[9px] text-[#c9a84c] uppercase tracking-widest font-mono font-bold mb-0.5">Permanent Address</span>
                  <p className="text-[11px] text-neutral-300 leading-relaxed font-light">
                    Borkhal, Banglabazar, Dowarabazar, Sunamganj, Sylhet, Bangladesh
                  </p>
                </div>
              </div>

              {/* Elegant academic highlights grid below address badge */}
              <div className="w-full grid grid-cols-3 gap-2 pt-6 mt-6 border-t border-white/[0.08] text-center">
                <div className="space-y-1">
                  <span className="block text-[8px] sm:text-[9px] uppercase font-mono tracking-wider text-[#c9a84c] font-bold">SSC ACCOMPLISHED</span>
                  <span className="block text-sm sm:text-base md:text-lg font-serif text-neutral-100 font-semibold tracking-tight">3.89 GPA</span>
                  <span className="block text-[9px] text-neutral-400 font-sans leading-none">Science Group</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[8px] sm:text-[9px] uppercase font-mono tracking-wider text-[#c9a84c] font-bold">Hsc COMPLETED</span>
                  <span className="block text-sm sm:text-base md:text-lg font-serif text-neutral-100 font-semibold tracking-tight">3.17 GPA</span>
                  <span className="block text-[9px] text-neutral-400 font-sans leading-none">Humanities Group</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[8px] sm:text-[9px] uppercase font-mono tracking-wider text-[#c9a84c] font-bold">ASPIRATIONAL TARGET</span>
                  <span className="block text-sm sm:text-base md:text-lg font-serif text-neutral-100 font-semibold tracking-tight">Europe 🌍</span>
                  <span className="block text-[9px] text-[#c9a84c] font-sans font-medium leading-none">DE &bull; NL &bull; FI</span>
                </div>
              </div>
            </div>

          </div>

          <div className="gold-gradient-border w-full mt-16 max-w-6xl mx-auto"></div>
        </section>

        {/* 3. ABOUT SECTION: Dark elegant background, narrative flow, birth card details, Mark Twain visual */}
        <section id="about" className="reveal relative py-20 px-6 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left narrative group */}
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#c9a84c] font-medium font-mono block mb-1.5">Biography</span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-[40px] text-neutral-100 font-light leading-tight tracking-tight">
                  Story & Heritage
                </h2>
                <div className="text-neutral-300 text-sm sm:text-base leading-relaxed space-y-4 font-light">
                  <p>
                    I was born in <span className="text-[#c9a84c] font-medium">Sunamganj, Bangladesh</span>, a region of scenic waterways and cultural richness. Living in the Borkhal village near Banglabazar, I was cultivated under high benchmarks of perseverance, creative intuition and global learning horizons.
                  </p>
                  <p>
                    I am the proud son of <strong className="text-neutral-100 font-medium font-serif">Abdul Hai</strong> and <strong className="text-neutral-100 font-medium font-serif">Hosneara Begum</strong>. My early studies in Madrasah with a focus on logical Science helped streamline my analytical methodology, while my subsequently accomplished Humanities HSC studies from Dakshin Surma Government College expanded my cross-cultural and civic administrative insights.
                  </p>
                  <p>
                    Currently preparing for my <strong className="text-[#c9a84c] font-medium">IELTS milestones (Target Band 6.5+)</strong>, I choose to focus on international management structures. I aspire to matriculate academically in pioneering business institutes within Europe—targeting Germany, the Netherlands or Finland.
                  </p>
                </div>

                {/* Grid layout for meta records */}
                <div className="grid grid-cols-2 gap-4 pt-6 text-xs sm:text-sm">
                  <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 space-y-1">
                    <span className="block text-[10px] text-[#c9a84c]/80 font-mono uppercase tracking-wider">Date of Birth</span>
                    <span className="font-serif text-sm sm:text-base text-neutral-200">13 March 2005</span>
                  </div>
                  <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 space-y-1">
                    <span className="block text-[10px] text-[#c9a84c]/80 font-mono uppercase tracking-wider">Nationality</span>
                    <span className="font-serif text-sm sm:text-base text-neutral-200">Bangladeshi</span>
                  </div>
                  <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 space-y-1">
                    <span className="block text-[10px] text-[#c9a84c]/80 font-mono uppercase tracking-wider">Father&apos;s Name</span>
                    <span className="font-serif text-sm sm:text-base text-neutral-200">Abdul Hai</span>
                  </div>
                  <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 space-y-1">
                    <span className="block text-[10px] text-[#c9a84c]/80 font-mono uppercase tracking-wider">Mother&apos;s Name</span>
                    <span className="font-serif text-sm sm:text-base text-neutral-200">Hosneara Begum</span>
                  </div>
                </div>
              </div>

              {/* Right quote visual block */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Beautiful custom gold accented Mark Twain box */}
                <div className="relative bg-[#111111] p-8 sm:p-10 rounded-2xl border border-[#c9a84c]/20 shadow-2xl relative overflow-hidden backdrop-blur-md group hover:border-[#c9a84c]/40 transition-all duration-300">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Sparkles size={110} className="text-[#c9a84c]" />
                  </div>
                  
                  <div className="relative space-y-6">
                    <span className="font-serif text-7xl text-[#c9a84c]/20 block leading-none h-6">&ldquo;</span>
                    
                    <p className="font-serif text-xl sm:text-2xl text-neutral-100 italic leading-relaxed font-light">
                      The secret of getting ahead is getting started.
                    </p>
                    
                    <div className="flex items-center space-x-3 pt-4">
                      <span className="w-8 h-[1px] bg-[#c9a84c]"></span>
                      <span className="text-xs uppercase tracking-widest text-[#c9a84c] font-mono font-semibold">
                        Mark Twain
                      </span>
                    </div>
                  </div>
                </div>

                {/* Extra info container */}
                <div className="bg-white/[0.01] border border-white/[0.05] p-6 rounded-2xl flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c] flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] text-neutral-500 uppercase tracking-widest font-mono">Current Station</span>
                    <p className="text-xs text-neutral-300">Sunamganj, Sylhet Division, Bangladesh</p>
                  </div>
                </div>

              </div>

            </div>

          </div>
          <div className="gold-gradient-border w-full mt-20 max-w-6xl mx-auto"></div>
        </section>

        {/* 4. EDUCATION SECTION: HSC FIRST, SSC SECOND, FUTURE GOAL THIRD - with click to expand table inside cards */}
        <section id="education" className="reveal relative py-20 px-6 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            
            <div className="space-y-2 mb-12 text-center lg:text-left">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#c9a84c] font-medium font-mono block mb-1.5">Academic Pathway</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[40px] text-neutral-100 font-light leading-tight tracking-tight">
                Education & Path
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Card 1: HSC (Higher Secondary Certificate) - FIRST */}
              <div 
                onClick={() => setExpandedHsc(!expandedHsc)}
                className={`group relative bg-[#111111] p-8 rounded-2xl border transition-all duration-350 flex flex-col justify-between overflow-hidden cursor-pointer ${
                  expandedHsc ? 'border-[#c9a84c] bg-[#141414]' : 'border-white/[0.05] hover:border-[#c9a84c]/40 hover:bg-[#131313]'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase text-[#c9a84c] border border-[#c9a84c]/30 px-3 py-1 rounded-full bg-[#c9a84c]/10 tracking-wider font-bold">
                      Hsc COMPLETED
                    </span>
                    {expandedHsc ? <ChevronUp size={18} className="text-[#c9a84c]" /> : <ChevronDown size={18} className="text-neutral-550 group-hover:text-[#c9a84c]" />}
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-light text-neutral-100 group-hover:text-neutral-50 transition-colors duration-300">
                      Higher Secondary Certificate
                    </h3>
                    <p className="text-xs text-[#c9a84c] font-mono uppercase tracking-wider">Humanities Group</p>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed">
                      Dakshin Surma Government College, Sylhet
                    </p>
                  </div>
                </div>

                {/* Click to expand table component */}
                <div className={`mt-6 pt-4 border-t border-white/[0.05] transition-all duration-350 ${expandedHsc ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  <p className="text-[10px] uppercase font-mono text-neutral-550 mb-3 tracking-widest text-[#c9a84c]">Official Grade Breakdowns</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Bangla</span> <span className="font-medium text-neutral-200">118 marks / Grade B</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>English</span> <span className="font-medium text-neutral-200">066 marks / Grade D</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>ICT</span> <span className="font-medium text-neutral-200">056 marks / Grade B</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Sociology</span> <span className="font-medium text-neutral-200">119 marks / Grade A-</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Islamic History & Culture</span> <span className="font-medium text-neutral-200">106 marks / Grade B</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Civics & Good Governance</span> <span className="font-medium text-neutral-200">119 marks / Grade A</span></div>
                    <div className="flex justify-between py-1"><span>Studies of Islam</span> <span className="font-medium text-[#c9a84c]">144 marks / Grade A</span></div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/[0.04] mt-6 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-neutral-500 block">Board: Sylhet</span>
                    <span className="text-lg font-serif text-neutral-200">GPA <span className="text-[#c9a84c] font-semibold text-2xl">3.17</span></span>
                  </div>
                  <span className="text-xs text-[#c9a84c] font-mono underline decoration-dotted">
                    {expandedHsc ? 'Collapse' : 'Tap to View Grades'}
                  </span>
                </div>
              </div>

              {/* Card 2: SSC (Secondary School Certificate) - SECOND */}
              <div 
                onClick={() => setExpandedSsc(!expandedSsc)}
                className={`group relative bg-[#111111] p-8 rounded-2xl border transition-all duration-350 flex flex-col justify-between overflow-hidden cursor-pointer ${
                  expandedSsc ? 'border-[#c9a84c]' : 'border-white/[0.05] hover:border-[#c9a84c]/40 hover:bg-[#131313]'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase text-[#c9a84c] border border-[#c9a84c]/30 px-3 py-1 rounded-full bg-[#c9a84c]/10 tracking-wider font-bold">
                      SSC ACCOMPLISHED
                    </span>
                    {expandedSsc ? <ChevronUp size={18} className="text-[#c9a84c]" /> : <ChevronDown size={18} className="text-neutral-550 group-hover:text-[#c9a84c]" />}
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-light text-neutral-100 group-hover:text-neutral-50 transition-colors duration-300">
                      Secondary School Certificate
                    </h3>
                    <p className="text-xs text-[#c9a84c] font-mono uppercase tracking-wider">Science Group</p>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed">
                      Baraiudi Darus Sunnat Bohumukhi Alim Madrasah
                    </p>
                  </div>
                </div>

                {/* Click to expand table component */}
                <div className={`mt-6 pt-4 border-t border-white/[0.05] transition-all duration-350 ${expandedSsc ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  <p className="text-[10px] uppercase font-mono text-neutral-550 mb-3 tracking-widest text-[#c9a84c]">Official Grade Breakdowns</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Quran & Hadith Sharif</span> <span className="font-medium text-neutral-200">A-</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Arabic-I & Arabic-II</span> <span className="font-medium text-neutral-200">A</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Aqaid & Fiqh</span> <span className="font-medium text-neutral-200">A+</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>English-I & II</span> <span className="font-medium text-neutral-200">A-</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Bangla-I & II</span> <span className="font-medium text-neutral-200">A</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Mathematics</span> <span className="font-medium text-neutral-200">A</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Physics</span> <span className="font-medium text-neutral-200">B</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Chemistry</span> <span className="font-medium text-neutral-200">A</span></div>
                    <div className="flex justify-between py-1 border-b border-white/[0.03]"><span>Biology</span> <span className="font-medium text-neutral-200">A</span></div>
                    <div className="flex justify-between py-1"><span>Agriculture Studies</span> <span className="font-medium text-[#c9a84c]">A</span></div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/[0.04] mt-6 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-neutral-500 block">Board: Madrasah</span>
                    <span className="text-lg font-serif text-neutral-200">GPA <span className="text-[#c9a84c] font-semibold text-2xl">3.89</span></span>
                  </div>
                  <span className="text-xs text-[#c9a84c] font-mono underline decoration-dotted">
                    {expandedSsc ? 'Collapse' : 'Tap to View Grades'}
                  </span>
                </div>
              </div>

              {/* Card 3: Future Goal - THIRD */}
              <div 
                onClick={() => setExpandedGoal(!expandedGoal)}
                className={`group relative bg-[#111111] p-8 rounded-2xl border transition-all duration-350 flex flex-col justify-between overflow-hidden cursor-pointer ${
                  expandedGoal ? 'border-[#c9a84c]' : 'border-white/[0.05] hover:border-[#c9a84c]/40 hover:bg-[#131313]'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase text-[#c9a84c] border border-[#c9a84c]/30 px-3 py-1 rounded-full bg-[#c9a84c]/10 tracking-wider font-bold">
                      ASPIRATIONAL TARGET
                    </span>
                    {expandedGoal ? <ChevronUp size={18} className="text-[#c9a84c]" /> : <ChevronDown size={18} className="text-neutral-550 group-hover:text-[#c9a84c]" />}
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-light text-neutral-100 group-hover:text-neutral-50 transition-colors duration-300">
                      Bachelors major
                    </h3>
                    <p className="text-xs text-[#c9a84c] font-mono uppercase tracking-wider">International Business</p>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed">
                      Target European Countries: Germany, Netherlands, Finland
                    </p>
                  </div>
                </div>

                {/* Click to expand details */}
                <div className={`mt-6 pt-4 border-t border-white/[0.05] transition-all duration-350 ${expandedGoal ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  <p className="text-[10px] uppercase font-mono text-neutral-550 mb-3 tracking-widest text-[#c9a84c]">Why Management?</p>
                  <div className="space-y-3 text-xs leading-relaxed text-neutral-400">
                    <p>• Cross-cultural corporate operational intelligence.</p>
                    <p>• Designing optimized workflow architectures tailored for multinational frameworks.</p>
                    <p>• Merging solid mathematical Science foundation with deep Humanities communication metrics.</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/[0.04] mt-6 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-neutral-500 block">Sights on</span>
                    <span className="text-lg font-serif text-[#c9a84c] font-medium tracking-wide">Europe Academies</span>
                  </div>
                  <span className="text-xs text-[#c9a84c] font-mono underline decoration-dotted">
                    {expandedGoal ? 'Collapse' : 'Tap to Read More'}
                  </span>
                </div>
              </div>

            </div>

          </div>
          <div className="gold-gradient-border w-full mt-20 max-w-6xl mx-auto"></div>
        </section>

        {/* 5. SKILLS SECTION: 4 Groups with gold highlighted tags */}
        <section id="skills" className="reveal relative py-20 px-6 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            
            <div className="space-y-2 mb-12 text-center lg:text-left">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#c9a84c] font-medium font-mono block mb-1.5">Expertise Areas</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[40px] text-neutral-100 font-light leading-tight tracking-tight">
                Capabilities & Skills
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Technical Skills */}
              <div className="bg-[#111111] p-8 rounded-2xl border border-white/[0.03] hover:border-[#c9a84c]/25 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c]">
                    <Cpu size={16} />
                  </div>
                  <h3 className="font-serif text-xl font-light text-neutral-100">Technical Intelligence</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: 'AI Automation', crucial: true },
                    { name: 'Microsoft Word', crucial: false },
                    { name: 'Microsoft PowerPoint', crucial: false },
                    { name: 'Email Writing', crucial: true },
                    { name: 'Basic Internet Research', crucial: false }
                  ].map((skill) => (
                    <span 
                      key={skill.name}
                      className={`text-xs py-2.5 px-4 rounded-full border transition-all duration-300 cursor-default ${
                        skill.crucial 
                          ? 'border-[#c9a84c] bg-[#c9a84c]/10 text-[#c9a84c] font-medium shadow-sm' 
                          : 'border-white/[0.05] bg-black/40 text-neutral-300 hover:border-[#c9a84c] hover:text-[#c9a84c]'
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Soft Skills */}
              <div className="bg-[#111111] p-8 rounded-2xl border border-white/[0.03] hover:border-[#c9a84c]/25 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c]">
                    <Briefcase size={16} />
                  </div>
                  <h3 className="font-serif text-xl font-light text-neutral-100">Soft Skills</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: 'Communication', crucial: true },
                    { name: 'Problem Solving', crucial: true },
                    { name: 'Time Management', crucial: false },
                    { name: 'Teamwork', crucial: false },
                    { name: 'Hardworking Attitude', crucial: true },
                    { name: 'Quick Learner', crucial: false }
                  ].map((skill) => (
                    <span 
                      key={skill.name}
                      className={`text-xs py-2.5 px-4 rounded-full border transition-all duration-300 cursor-default ${
                        skill.crucial 
                          ? 'border-[#c9a84c] bg-[#c9a84c]/10 text-[#c9a84c] font-medium shadow-sm' 
                          : 'border-white/[0.05] bg-black/40 text-neutral-300 hover:border-[#c9a84c] hover:text-[#c9a84c]'
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Creative Crafts */}
              <div className="bg-[#111111] p-8 rounded-2xl border border-white/[0.03] hover:border-[#c9a84c]/25 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c]">
                    <Palette size={16} />
                  </div>
                  <h3 className="font-serif text-xl font-light text-neutral-100">Creative & Handicrafts</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: 'Painting', crucial: true },
                    { name: 'DIY Crafts', crucial: false },
                    { name: 'Handmade Items', crucial: false }
                  ].map((skill) => (
                    <span 
                      key={skill.name}
                      className={`text-xs py-2.5 px-4 rounded-full border transition-all duration-300 cursor-default ${
                        skill.crucial 
                          ? 'border-[#c9a84c] bg-[#c9a84c]/10 text-[#c9a84c] font-medium shadow-sm' 
                          : 'border-white/[0.05] bg-black/40 text-neutral-300 hover:border-[#c9a84c] hover:text-[#c9a84c]'
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Communicative Languages */}
              <div className="bg-[#111111] p-8 rounded-2xl border border-white/[0.03] hover:border-[#c9a84c]/25 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c]">
                    <Globe size={16} />
                  </div>
                  <h3 className="font-serif text-xl font-light text-neutral-100">Languages</h3>
                </div>
                <div className="flex flex-wrap gap-4">
                  <div className="flex-1 bg-black/40 border border-[#c9a84c] px-4 py-4 rounded-xl flex justify-between items-center">
                    <span className="text-xs font-serif font-medium text-white">Bangla (Native)</span>
                    <span className="text-[10px] font-mono text-[#c9a84c] uppercase">Primary</span>
                  </div>
                  <div className="flex-1 bg-black/40 border border-white/[0.05] px-4 py-4 rounded-xl flex justify-between items-center hover:border-[#c9a84c]/40 transition-colors">
                    <span className="text-xs font-serif font-medium text-white">English (Intermediate)</span>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase">IELTS Target</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
          <div className="gold-gradient-border w-full mt-20 max-w-6xl mx-auto"></div>
        </section>

        {/* 6. HOBBIES SECTION: 6 Cards in 3x2 grid */}
        <section id="hobbies" className="reveal relative py-20 px-6 scroll-mt-24">
          <div className="max-w-6xl mx-auto font-sans">
            
            <div className="space-y-2 mb-12 text-center">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#c9a84c] font-medium font-mono block mb-1.5">Passions</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[40px] text-neutral-100 font-light leading-tight tracking-tight">
                Hobbies & Amusements
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
              {[
                { emoji: '🎨', name: 'Painting' },
                { emoji: '🤝', name: 'Helping Others' },
                { emoji: '✂️', name: 'DIY Crafts' },
                { emoji: '✈️', name: 'Traveling' },
                { emoji: '🏏', name: 'Cricket' },
                { emoji: '📚', name: 'Reading Books' }
              ].map((hobby) => (
                <div 
                  key={hobby.name}
                  className="group relative bg-[#111111]/80 p-6 rounded-2xl border border-white/[0.03] hover:border-[#c9a84c]/60 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center text-center space-y-4 shadow-xl"
                >
                  <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{hobby.emoji}</span>
                  <span className="text-xs font-light text-neutral-300 group-hover:text-[#c9a84c] transition-colors duration-300 uppercase tracking-wider font-mono">
                    {hobby.name}
                  </span>
                </div>
              ))}
            </div>

          </div>
          <div className="gold-gradient-border w-full mt-20 max-w-6xl mx-auto"></div>
        </section>

        {/* 7. GOALS ROADMAP: 5 Cards with elegant numbers, title, desc */}
        <section id="goals" className="reveal relative py-20 px-6 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            
            <div className="space-y-2 mb-12 text-center lg:text-left">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#c9a84c] font-medium font-mono block mb-1.5">Ambition Pathway</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[40px] text-neutral-100 font-light leading-tight tracking-tight">
                Mission Goals & Roadmap
              </h2>
            </div>

            <div className="space-y-6">
              {[
                {
                  id: '01',
                  title: 'Achieve IELTS Band 6.5+',
                  desc: 'Currently preparing intensively for the IELTS milestone — the most crucial stepping stone for international applications.'
                },
                {
                  id: '02',
                  title: 'Build Online Certifications',
                  desc: 'Gaining global academic credits by completing certified courses in Economics, microeconomics, and management frameworks via Coursera & edX.'
                },
                {
                  id: '03',
                  title: 'Gain Volunteer Experience',
                  desc: 'Engaging in NGO efforts and community welfare projects in Sylhet region to secure essential teamwork and administrative insights.'
                },
                {
                  id: '04',
                  title: 'Study in Europe',
                  desc: 'Applying directly for undergraduate enrollment in accredited management schools located in Germany, Netherlands, or Finland.'
                },
                {
                  id: '05',
                  title: 'Build a Global Career',
                  desc: 'Leveraging my cross-cultural humanities empathy, scientific logic, and multilingual frameworks for a meaningful international management trajectory.'
                }
              ].map((goalItem) => (
                <div 
                  key={goalItem.id}
                  className="group relative bg-[#111111]/90 p-6 sm:p-8 rounded-2xl border border-white/[0.04] hover:border-[#c9a84c]/40 hover:bg-[#141414] hover:translate-x-2 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex items-start md:items-center space-x-6">
                    <span className="font-serif text-4xl sm:text-5xl font-extralight text-neutral-600/40 group-hover:text-[#c9a84c]/40 transition-colors">
                      {goalItem.id}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-serif text-xl sm:text-2xl text-neutral-100 group-hover:text-white transition-colors duration-300">
                        {goalItem.title}
                      </h3>
                      <p className="text-neutral-400 font-light text-xs sm:text-sm max-w-4xl leading-relaxed">
                        {goalItem.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex md:self-center self-end">
                    <span className="w-8 h-8 rounded-full border border-white/10 group-hover:border-[#c9a84c]/40 flex items-center justify-center text-neutral-500 group-hover:text-[#c9a84c] transition-all duration-300">
                      <ChevronRight size={16} />
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
          <div className="gold-gradient-border w-full mt-20 max-w-6xl mx-auto"></div>
        </section>

        {/* 8. DOCUMENTS & CERTIFICATES: Beautiful Dedicated Section (row on desktop, stacked on mobile) */}
        <section id="documents" className="reveal relative py-20 px-6 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            
            <div className="space-y-2 mb-12 text-center">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#c9a84c] font-medium font-mono block mb-1.5">Verification</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[40px] text-neutral-100 font-light leading-tight tracking-tight">
                Documents & Certificates
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
              
              {/* CARD 1 — SSC Result Certificate */}
              <div 
                className={`bg-[#111111] rounded-2xl border transition-all duration-350 overflow-hidden flex flex-col justify-between ${
                  expandedDoc1 ? 'border-[#c9a84c] ring-1 ring-[#c9a84c]/20' : 'border-white/[0.05] hover:border-[#c9a84c]/30'
                }`}
              >
                {/* Header branding */}
                <div className="bg-gradient-to-r from-neutral-900 to-[#151515] p-5 border-b border-white/[0.04] flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#c9a84c] tracking-widest bg-[#c9a84c]/10 px-2.5 py-1 rounded">
                    Madrasah Board 2023
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono flex items-center space-x-1 font-bold">
                    <span>Verified</span> <CheckCircle size={10} className="fill-emerald-400 text-[#111]" />
                  </span>
                </div>

                {/* Main Body content */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-550 block">Official Record Title</span>
                    <h3 className="font-serif text-lg font-light text-neutral-150 leading-tight">
                      Result of Secondary School Certificate or Equivalent Examination - 2023
                    </h3>
                  </div>

                  <div className="text-xs space-y-2 text-neutral-400 border-t border-b border-white/[0.03] py-4">
                    <div className="flex justify-between"><span>Name:</span> <strong className="text-neutral-200">Abu Sayed Noyon</strong></div>
                    <div className="flex justify-between"><span>Roll No:</span> <strong className="text-neutral-200">426586</strong></div>
                    <div className="flex justify-between"><span>Group:</span> <strong className="text-neutral-200">Science | Regular</strong></div>
                    <div className="flex justify-between"><span className="truncate max-w-[120px]">Institution:</span> <strong className="text-neutral-200 text-right truncate max-w-[170px]" title="Baraiudi Darus Sunnat Bohumukhi Alim Madrasah">Baraiudi Darus Sunnat...</strong></div>
                  </div>

                  {/* Gigantic GPA spotlight */}
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <span className="block text-[9px] uppercase font-mono text-neutral-500 tracking-wider">Final Achievement</span>
                      <span className="font-serif font-bold text-3xl text-[#c9a84c]">3.89 <span className="text-xs text-neutral-500 font-normal">/ 5.00</span></span>
                    </div>
                    <button 
                      onClick={() => setExpandedDoc1(!expandedDoc1)}
                      className="bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 text-[11px] py-1.5 px-3 rounded-lg flex items-center space-x-1 font-mono transition-all"
                    >
                      <span>{expandedDoc1 ? 'Hide Grades ↑' : 'View Grades ↓'}</span>
                    </button>
                  </div>

                  {/* Expand-Collapse Subject Table */}
                  <div className={`transition-all duration-350 ease-in-out ${expandedDoc1 ? 'max-h-[400px] opacity-100 pt-4' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <table className="w-full text-left text-[11px] text-neutral-400 border-collapse">
                      <thead>
                        <tr className="border-b border-white/[0.08] text-[9px] text-[#c9a84c] uppercase font-mono">
                          <th className="pb-1">Course Subject</th>
                          <th className="pb-1 text-right">Letter Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.03]">
                        <tr><td className="py-1">Quran Mazid & Hadith Sharif</td><td className="py-1 text-right text-neutral-250 font-bold">A-</td></tr>
                        <tr><td className="py-1">Arabic-I & Arabic-II</td><td className="py-1 text-right text-neutral-250 font-bold">A</td></tr>
                        <tr><td className="py-1">Aqaid & Fiqh</td><td className="py-1 text-right text-[#c9a84c] font-bold">A+</td></tr>
                        <tr><td className="py-1">English-I & English-II</td><td className="py-1 text-right text-neutral-250 font-bold">A-</td></tr>
                        <tr><td className="py-1">Bangla-I & Bangla-II</td><td className="py-1 text-right text-neutral-250 font-bold">A</td></tr>
                        <tr><td className="py-1">Mathematics</td><td className="py-1 text-right text-neutral-250 font-bold">A</td></tr>
                        <tr><td className="py-1">Physics</td><td className="py-1 text-right text-neutral-250 font-bold">B</td></tr>
                        <tr><td className="py-1">Chemistry</td><td className="py-1 text-right text-neutral-250 font-bold">A</td></tr>
                        <tr><td className="py-1">Biology</td><td className="py-1 text-right text-neutral-250 font-bold">A</td></tr>
                        <tr><td className="py-1">Agriculture Studies</td><td className="py-1 text-right text-[#c9a84c] font-bold">A</td></tr>
                      </tbody>
                    </table>
                  </div>

                </div>

                {/* Footer hint */}
                <div className="bg-[#161616] py-3.5 px-6 border-t border-white/[0.04]">
                  <p className="text-[9px] text-neutral-550 flex items-center justify-between">
                    <span>Upload PDF to add download button</span>
                    <span className="font-serif italic text-neutral-400 text-[10px]">Madrasah Education Bd</span>
                  </p>
                </div>
              </div>

              {/* CARD 2 — HSC Result Certificate */}
              <div 
                className={`bg-[#111111] rounded-2xl border transition-all duration-350 overflow-hidden flex flex-col justify-between ${
                  expandedDoc2 ? 'border-[#c9a84c] ring-1 ring-[#c9a84c]/20' : 'border-white/[0.05] hover:border-[#c9a84c]/30'
                }`}
              >
                {/* Header branding */}
                <div className="bg-gradient-to-r from-neutral-900 to-[#151515] p-5 border-b border-white/[0.04] flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#c9a84c] tracking-widest bg-[#c9a84c]/10 px-2.5 py-1 rounded">
                    Sylhet Board 2025
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono flex items-center space-x-1 font-bold">
                    <span>Verified</span> <CheckCircle size={10} className="fill-emerald-400 text-[#111]" />
                  </span>
                </div>

                {/* Main Body content */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-550 block">Official Record Title</span>
                    <h3 className="font-serif text-lg font-light text-neutral-150 leading-tight">
                      Result of Higher Secondary Certificate or Equivalent Examination - 2025
                    </h3>
                  </div>

                  <div className="text-xs space-y-2 text-neutral-400 border-t border-b border-white/[0.03] py-4">
                    <div className="flex justify-between"><span>Name:</span> <strong className="text-neutral-200">Abu Sayed Noyon</strong></div>
                    <div className="flex justify-between"><span>Roll No:</span> <strong className="text-neutral-200">317798</strong></div>
                    <div className="flex justify-between"><span>Group:</span> <strong className="text-neutral-200">Humanities | Regular</strong></div>
                    <div className="flex justify-between"><span className="truncate max-w-[125px]">Institution:</span> <strong className="text-neutral-200 text-right truncate max-w-[170px]" title="Dakshin Surma Government College">Dakshin Surma Govt...</strong></div>
                  </div>

                  {/* Gigantic GPA spotlight */}
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <span className="block text-[9px] uppercase font-mono text-neutral-500 tracking-wider">Final Achievement</span>
                      <span className="font-serif font-bold text-3xl text-[#c9a84c]">3.17 <span className="text-xs text-neutral-500 font-normal">/ 5.00</span></span>
                    </div>
                    <button 
                      onClick={() => setExpandedDoc2(!expandedDoc2)}
                      className="bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 text-[11px] py-1.5 px-3 rounded-lg flex items-center space-x-1 font-mono transition-all"
                    >
                      <span>{expandedDoc2 ? 'Hide Grades ↑' : 'View Grades ↓'}</span>
                    </button>
                  </div>

                  {/* Expand-Collapse Subject Table */}
                  <div className={`transition-all duration-350 ease-in-out ${expandedDoc2 ? 'max-h-[400px] opacity-100 pt-4' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <table className="w-full text-left text-[11px] text-neutral-400 border-collapse">
                      <thead>
                        <tr className="border-b border-white/[0.08] text-[9px] text-[#c9a84c] uppercase font-mono">
                          <th className="pb-1">Course Subject</th>
                          <th className="pb-1 text-center">Marks</th>
                          <th className="pb-1 text-right">Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.03]">
                        <tr><td className="py-1">Bangla</td><td className="py-1 text-center text-neutral-300">118</td><td className="py-1 text-right text-neutral-250 font-bold">B</td></tr>
                        <tr><td className="py-1">English</td><td className="py-1 text-center text-neutral-300">066</td><td className="py-1 text-right text-neutral-400 font-bold">D</td></tr>
                        <tr><td className="py-1">Information & Comm. Technology (ICT)</td><td className="py-1 text-center text-neutral-300">056</td><td className="py-1 text-right text-neutral-250 font-bold">B</td></tr>
                        <tr><td className="py-1">Sociology</td><td className="py-1 text-center text-neutral-300">119</td><td className="py-1 text-right text-[#c9a84c] font-bold">A-</td></tr>
                        <tr><td className="py-1">Islamic History & Culture</td><td className="py-1 text-center text-neutral-300">106</td><td className="py-1 text-right text-neutral-250 font-bold">B</td></tr>
                        <tr><td className="py-1">Civics & Good Governance</td><td className="py-1 text-center text-neutral-300">119</td><td className="py-1 text-right text-[#c9a84c] font-bold">A</td></tr>
                        <tr><td className="py-1">Studies of Islam</td><td className="py-1 text-center text-[#c9a84c]">144</td><td className="py-1 text-right text-[#c9a84c] font-bold">A</td></tr>
                      </tbody>
                    </table>
                  </div>

                </div>

                {/* Footer hint */}
                <div className="bg-[#161616] py-3.5 px-6 border-t border-white/[0.04]">
                  <p className="text-[9px] text-neutral-550 flex items-center justify-between">
                    <span>Upload PDF to add download button</span>
                    <span className="font-serif italic text-neutral-400 text-[10px]">Intermediate & Secondary Bd</span>
                  </p>
                </div>
              </div>



            </div>

          </div>
          <div className="gold-gradient-border w-full mt-20 max-w-6xl mx-auto"></div>
        </section>

        {/* 9. CONTACT SECTION: Instant green WhatsApp, location list */}
        <section id="contact" className="reveal relative py-20 px-6 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            
            <div className="space-y-2 mb-12 text-center lg:text-left">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#c9a84c] font-medium font-mono block mb-1.5">Direct Channels</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[40px] text-neutral-100 font-light leading-tight tracking-tight">
                Connect With Me
              </h2>
            </div>

            <div className="flex flex-col space-y-10">
              
              {/* WhatsApp Premium Highlight Target Button */}
              <div className="w-full">
                <a 
                  href="https://wa.me/8801843218011" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative block w-full bg-emerald-600 hover:bg-emerald-500 text-white p-6 md:p-8 rounded-3xl text-center overflow-hidden transition-all duration-300 shadow-xl shadow-emerald-950/40"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex flex-col md:flex-row items-center justify-center space-y-3 md:space-y-0 md:space-x-4">
                    <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center animate-pulse">
                      <span className="font-serif text-xl">💬</span>
                    </div>
                    <div className="text-left">
                      <span className="block text-[10px] uppercase tracking-widest text-emerald-100 font-mono">Instant WhatsApp Target Communication</span>
                      <span className="font-serif text-2xl md:text-3xl font-light tracking-wide">+880 1843-218011</span>
                    </div>
                  </div>
                </a>
              </div>

              {/* Grid cards for Email, Facebook, Instagram, Mailing Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Email container */}
                <a 
                  href="mailto:kaziabusayednoyon@gmail.com"
                  className="group relative bg-[#111111] border border-white/[0.02] hover:border-[#c9a84c]/40 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between min-h-[160px]"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-full bg-black border border-white/[0.05] flex items-center justify-center text-neutral-400 group-hover:text-[#c9a84c] transition-colors duration-300">
                      <Mail size={18} />
                    </div>
                    <ArrowUpRight size={18} className="text-neutral-600 group-hover:text-[#c9a84c] transition-colors duration-300" />
                  </div>
                  <div className="mt-8 space-y-1">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">Direct Email</span>
                    <span className="block text-sm sm:text-base text-neutral-200 group-hover:text-white transition-colors duration-300 font-light truncate" title="kaziabusayednoyon@gmail.com">
                      kaziabusayednoyon@gmail.com
                    </span>
                  </div>
                </a>

                {/* Facebook container */}
                <a 
                  href="https://www.facebook.com/kazis.Noyon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative bg-[#111111] border border-white/[0.02] hover:border-[#c9a84c]/40 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between min-h-[160px]"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-full bg-black border border-white/[0.05] flex items-center justify-center text-neutral-400 group-hover:text-[#c9a84c] transition-colors duration-300">
                      <Facebook size={18} />
                    </div>
                    <ArrowUpRight size={18} className="text-neutral-600 group-hover:text-[#c9a84c] transition-colors duration-300" />
                  </div>
                  <div className="mt-8 space-y-1">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">Facebook Brand</span>
                    <span className="block text-sm sm:text-base text-neutral-200 group-hover:text-white transition-colors duration-300 font-light">
                      kazis.Noyon
                    </span>
                  </div>
                </a>

                {/* Instagram container */}
                <a 
                  href="https://www.instagram.com/kazis.noyon?igsh=YXhzZ24yYnk0eDB0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative bg-[#111111] border border-white/[0.02] hover:border-[#c9a84c]/40 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between min-h-[160px]"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-full bg-black border border-white/[0.05] flex items-center justify-center text-neutral-400 group-hover:text-[#c9a84c] transition-colors duration-300">
                      <Instagram size={18} />
                    </div>
                    <ArrowUpRight size={18} className="text-neutral-600 group-hover:text-[#c9a84c] transition-colors duration-300" />
                  </div>
                  <div className="mt-8 space-y-1">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">Instagram Profile</span>
                    <span className="block text-sm sm:text-base text-neutral-200 group-hover:text-white transition-colors duration-300 font-light font-sans">
                      kazis.noyon
                    </span>
                  </div>
                </a>

                {/* Mail address location */}
                <div 
                  className="group relative bg-[#111111] border border-white/[0.02] hover:border-[#c9a84c]/30 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between min-h-[160px]"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-full bg-black border border-white/[0.05] flex items-center justify-center text-neutral-400 group-hover:text-[#c9a84c] transition-colors">
                      <MapPin size={18} />
                    </div>
                  </div>
                  <div className="mt-8 space-y-1">
                    <span className="text-[10px] text-neutral-550 uppercase tracking-widest font-mono font-bold text-[#c9a84c]">Aesthetic Mailing Address</span>
                    <span className="block text-[11px] text-neutral-300 font-light leading-relaxed">
                      Borkhal, Banglabazar, Dowarabazar, Sunamganj, Sylhet, Bangladesh
                    </span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* 10. ELABORATE FOOTER */}
        <footer className="bg-[#080808] border-t border-white/[0.05] py-12 text-center text-xs text-neutral-500">
          <div className="max-w-6xl mx-auto px-6 space-y-4">
            <p className="font-serif text-lg text-neutral-300 font-light tracking-widest uppercase">
              Abu Sayed Noyon
            </p>
            <p className="font-mono text-[11px] text-neutral-400">
              Borkhal &bull; Banglabazar &bull; Sylhet Division, Bangladesh &bull; 2025
            </p>
            <p className="text-[10px] text-neutral-600 font-light uppercase tracking-widest">
              Aspirative Path in International Business & Management
            </p>
          </div>
        </footer>

      </div>
    </div>
  );
}
