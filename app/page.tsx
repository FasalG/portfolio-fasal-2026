"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import munshidAvatar from "@/src/assets/images/fasal_avatar.png";
import { motion, AnimatePresence } from "motion/react";
import {
  Brain,
  ExternalLink,
  Code2,
  Database,
  Cpu,
  Layers,
  Award,
  Phone,
  Mail,
  ArrowRight,
  ChevronRight,
  Copy,
  Check,
  Github,
  Linkedin,
  Terminal,
  Activity,
  Sparkles,
  Zap,
  CheckCircle2,
  HelpCircle,
  Menu,
  X,
  Upload,
  Camera,
  RefreshCw,
  Briefcase,
  TrendingUp,
  Workflow
} from "lucide-react";
import ThreeBackground from "@/components/ThreeBackground";
import MindChatDrawer from "@/components/MindChatDrawer";
import TiltCard from "@/components/TiltCard";
import ProjectTiltCard from "@/components/ProjectTiltCard";
import { CinematicReveal, LetterReveal, CinematicSubheading } from "@/components/CinematicTitle";

// Custom type for active viewport section
type SectionId = "hero" | "expertise" | "projects" | "timeline" | "contact";

export default function Page() {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [copiedText, setCopiedText] = useState<"email" | "phone" | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Expanded project index state
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const [customAvatar, setCustomAvatar] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("fasal_custom_avatar");
    }
    return null;
  });

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        try {
          localStorage.setItem("fasal_custom_avatar", base64String);
          setCustomAvatar(base64String);
        } catch (error) {
          alert("Image file is too large! Please crop or use a smaller image file (under 2MB).");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const clearCustomAvatar = () => {
    localStorage.removeItem("fasal_custom_avatar");
    setCustomAvatar(null);
  };

  // References to section elements to track viewport scroll positions
  const heroRef = useRef<HTMLElement>(null);
  const expertiseRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const bgShape1Ref = useRef<HTMLDivElement>(null);
  const bgShape2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = projectsRef.current;
    if (!section) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const width = rect.width;
      const height = rect.height;

      const percentX = (x / width) - 0.5;
      const percentY = (y / height) - 0.5;

      // Subtle inverse displacement for parallax depth
      const moveX = -percentX * 35; // max 35px shift
      const moveY = -percentY * 35;

      if (bgShape1Ref.current) {
        bgShape1Ref.current.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
      }
      if (bgShape2Ref.current) {
        bgShape2Ref.current.style.transform = `translate3d(${-moveX * 0.8}px, ${-moveY * 0.8}px, 0)`;
      }
    };

    const handleMouseLeave = () => {
      // Smoothly returning to original placement
      if (bgShape1Ref.current) {
        bgShape1Ref.current.style.transition = "transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)";
        bgShape1Ref.current.style.transform = "translate3d(0px, 0px, 0px)";
      }
      if (bgShape2Ref.current) {
        bgShape2Ref.current.style.transition = "transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)";
        bgShape2Ref.current.style.transform = "translate3d(0px, 0px, 0px)";
      }
    };

    const handleMouseEnter = () => {
      if (bgShape1Ref.current) {
        bgShape1Ref.current.style.transition = "none";
      }
      if (bgShape2Ref.current) {
        bgShape2Ref.current.style.transition = "none";
      }
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + window.innerHeight / 3;

      const heroTop = heroRef.current?.offsetTop || 0;
      const expertiseTop = expertiseRef.current?.offsetTop || 0;
      const projectsTop = projectsRef.current?.offsetTop || 0;
      const timelineTop = timelineRef.current?.offsetTop || 0;
      const contactTop = contactRef.current?.offsetTop || 0;

      if (scrollPos >= contactTop - 100) {
        setActiveSection("contact");
      } else if (scrollPos >= timelineTop - 100) {
        setActiveSection("timeline");
      } else if (scrollPos >= projectsTop - 100) {
        setActiveSection("projects");
      } else if (scrollPos >= expertiseTop - 100) {
        setActiveSection("expertise");
      } else {
        setActiveSection("hero");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky navigation bar
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setMobileMenuOpen(false);
  };

  const expertiseData = [
    {
      id: "automation-ai-workflows",
      title: "Automation & AI Workflows",
      icon: <Brain className="w-6 h-6 text-orange-400" />,
      tagline: "autonomous pipelines & intelligent LLMs",
      glowClass: "panel-glow",
      colorTheme: "amber",
      skills: [
        { name: "n8n & Make.com (Integromat)", level: "expert" },
        { name: "WhatsApp Business API", level: "expert" },
        { name: "MS Excel & Google Sheets Automation", level: "expert" },
        { name: "Antigravity, Claude & LLM Toolchains", level: "expert" },
        { name: "Agentic AI & Vector Indexing", level: "expert" },
        { name: "Multi-App Webhooks & Data Pipelines", level: "expert" }
      ],
      tools: ["n8n", "Make.com", "WhatsApp API", "Excel Scripting", "Antigravity", "Claude", "LLMs"]
    },
    {
      id: "frontend-ecosystem",
      title: "Frontend & Web Ecosystem",
      icon: <Layers className="w-6 h-6 text-violet-400" />,
      tagline: "responsive single-page applications",
      glowClass: "panel-glow-purple",
      colorTheme: "violet",
      skills: [
        { name: "Angular 21+ Ecosystem", level: "expert" },
        { name: "React & Modern UI Frameworks", level: "advanced" },
        { name: "TypeScript & SCSS / Tailwind", level: "expert" },
        { name: "RxJS & NgRx State Management", level: "expert" },
        { name: "HTML5, CSS3 & Modern JS", level: "expert" },
        { name: "Angular Material & Bootstrap", level: "expert" }
      ],
      tools: ["Angular 21+", "React", "TypeScript", "SCSS", "RxJS", "HTML5"]
    },
    {
      id: "backend-infrastructure",
      title: "Backend & Cloud Integration",
      icon: <Database className="w-6 h-6 text-emerald-400" />,
      tagline: "scalable API engines & data stores",
      glowClass: "panel-glow-gold",
      colorTheme: "emerald",
      skills: [
        { name: "Node.js, Express.js & .NET Core", level: "expert" },
        { name: "Entity Framework & Dapper ORM", level: "expert" },
        { name: "AWS S3 & IAM Architecture", level: "expert" },
        { name: "PostgreSQL, MongoDB & MSSQL", level: "expert" },
        { name: "Event-Driven RESTful APIs", level: "expert" },
        { name: "Springboot & Java Services", level: "advanced" }
      ],
      tools: ["Node.js", ".NET Core", "AWS S3/IAM", "PostgreSQL", "MongoDB", "MSSQL"]
    }
  ];

  const projectsData = [
    {
      index: "01",
      title: "Smarttaxi Fleet Management",
      scope: "Fleet Logistics & Event Pipeline",
      context: "Automated taxi fleet dispatching, routing, and real-time tracking systems, transforming manual dispatcher workloads into automated event-driven pipelines.",
      deepDive: "Engineered core architecture combining Angular frontend with a scalable Node.js/Express backend. Integrated event-driven webhooks and live Google Maps tracking to replace manual dispatcher dispatching, slashing logistics coordination overhead by up to 40%.",
      tags: ["n8n & Webhooks", "Node.js", "Express.js", "Google Maps API", "Fleet Logistics"],
      link: "https://github.com"
    },
    {
      index: "02",
      title: "Sales Management System",
      scope: "Order Webhooks & Auto-Pipeline",
      context: "Robust B2B/B2C platform with automatic order-receiving webhooks, instant payment verification notifications, and automated pipeline status transitions.",
      deepDive: "Designed end-to-end automated pipelines utilizing .NET Core and Entity Framework for zero-friction order ingestion. Incorporated automated messaging triggers and live executive inventory dashboards, cutting administrative order processing time to near-zero.",
      tags: [".NET Core", "Entity Framework", "MSSQL", "WhatsApp / Notification Triggers", "Sales Automation"],
      link: "https://github.com"
    },
    {
      index: "03",
      title: "Enterprise Admin Dashboards",
      scope: "Legacy Sync & Executive Portals",
      context: "Real-time administrative dashboards integrating automatic data synchronization from multiple legacy databases and Excel sheets, generating instant executive reports.",
      deepDive: "Architected high-performance interfaces with Angular ReactiveForms and FormGroup for streamlined back-office management. Integrated .NET API endpoints that automatically pull, sanitize, and aggregate legacy spreadsheet data into real-time visual analytics.",
      tags: ["Angular 21+", "Excel Auto-Sync", ".NET Core", "Data Pipelines", "Admin Portals"],
      link: "https://github.com"
    },
    {
      index: "04",
      title: "E-commerce Architecture",
      scope: "Transactional & Stock Pipelines",
      context: "Full-stack transactional shopping platforms featuring automatic stock alerts, automated email invoices, and real-time shipping API handler integrations.",
      deepDive: "Implemented Angular 17+ with server-side rendering for optimal speed and search visibility. Engineered automated inventory webhooks, transaction confirmation dispatchers, and AWS cloud backend storage for zero-touch order fulfillment.",
      tags: ["Angular 17+", "SSR", "AWS Cloud", "Inventory Webhooks", "Shipping API"],
      link: "https://github.com"
    }
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Three.js Interactive Background */}
      <ThreeBackground activeSection={activeSection} />

      {/* Floating Header */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          hasScrolled 
            ? "bg-[#030205]/98 md:bg-black/85 backdrop-blur-lg border-b border-white/5 py-3 md:py-4 shadow-lg shadow-black/45" 
            : "bg-[#030205] md:bg-transparent py-3.5 md:py-6 border-b border-white/5 md:border-b-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand Title */}
          <button onClick={() => scrollToSection("hero")} className="flex items-center gap-2.5 text-left select-none">
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 via-violet-500 to-amber-500 p-[1px] flex items-center justify-center">
              <span className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <Brain className="w-4.5 h-4.5 text-orange-400" />
              </span>
            </span>
            <div>
              <span className="font-display font-medium text-white tracking-tight text-sm block leading-none">
                fasalgafoor.k
              </span>
              <span className="font-mono text-[9px] text-gray-400 tracking-wider">BUSINESS AUTOMATION SPECIALIST</span>
            </div>
          </button>

          {/* Nav Items Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("hero")}
              className={`font-mono text-xs tracking-wider uppercase transition-colors ${
                activeSection === "hero" ? "text-orange-400" : "text-gray-400 hover:text-white"
              }`}
            >
              01 // Home
            </button>
            <button
              onClick={() => scrollToSection("expertise")}
              className={`font-mono text-xs tracking-wider uppercase transition-colors ${
                activeSection === "expertise" ? "text-violet-400" : "text-gray-400 hover:text-white"
              }`}
            >
              02 // AI Stack
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className={`font-mono text-xs tracking-wider uppercase transition-colors ${
                activeSection === "projects" ? "text-amber-400" : "text-gray-400 hover:text-white"
              }`}
            >
              03 // Systems
            </button>
            <button
              onClick={() => scrollToSection("timeline")}
              className={`font-mono text-xs tracking-wider uppercase transition-colors ${
                activeSection === "timeline" ? "text-orange-400" : "text-gray-400 hover:text-white"
              }`}
            >
              04 // Timeline
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={`font-mono text-xs tracking-wider uppercase transition-colors ${
                activeSection === "contact" ? "text-violet-405" : "text-gray-400 hover:text-white"
              }`}
            >
              05 // Connect
            </button>
          </nav>

          {/* Action buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setIsChatOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs uppercase bg-white/5 border border-white/10 hover:border-orange-500/20 text-orange-300 hover:text-orange-200 transition-all cursor-pointer hover:bg-orange-500/5 active:scale-95"
            >
              <Terminal className="w-3.5 h-3.5" />
              Explore My Mind
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-400 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-[#07060b]/95 backdrop-blur-lg border-b border-white/10 shadow-2xl p-6 flex flex-col gap-6 md:hidden z-50 animate-fade-in"
            >
              <div className="flex flex-col gap-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToSection("hero");
                  }}
                  className="font-mono text-sm tracking-wider uppercase text-left py-3.5 border-b border-white/5 text-gray-300"
                >
                  <span className="text-orange-400 mr-2">01 //</span> Home
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToSection("expertise");
                  }}
                  className="font-mono text-sm tracking-wider uppercase text-left py-3.5 border-b border-white/5 text-gray-300"
                >
                  <span className="text-violet-400 mr-2">02 //</span> AI Stack
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToSection("projects");
                  }}
                  className="font-mono text-sm tracking-wider uppercase text-left py-3.5 border-b border-white/5 text-gray-300"
                >
                  <span className="text-amber-400 mr-2">03 //</span> Systems
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToSection("timeline");
                  }}
                  className="font-mono text-sm tracking-wider uppercase text-left py-3.5 border-b border-white/5 text-gray-300"
                >
                  <span className="text-orange-400 mr-2">04 //</span> Timeline
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToSection("contact");
                  }}
                  className="font-mono text-sm tracking-wider uppercase text-left py-3.5 text-gray-300"
                >
                  <span className="text-violet-400 mr-2">05 //</span> Connect
                </button>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsChatOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-mono text-xs uppercase bg-gradient-to-tr from-orange-600/90 to-amber-600/90 hover:opacity-90 active:scale-95 text-white"
              >
                <Terminal className="w-3.5 h-3.5" />
                Explore My Mind
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Floating Status Bar - Anti-AI-slop custom high-end literal indicator */}
      <div className="fixed bottom-6 left-6 z-30 hidden lg:flex items-center gap-3 px-4 py-2.5 bg-black/50 backdrop-blur-md rounded-full border border-white/10 select-none">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="font-mono text-[10px] text-gray-400 tracking-wider">
          SYSTEM CORE: <span className="text-emerald-400 font-bold">ONLINE</span>
        </span>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 select-text">
        {/* HERO SECTION */}
        <section
          ref={heroRef}
          id="hero"
          className="min-h-screen flex flex-col justify-center pt-28 pb-16 md:pb-24 relative overflow-hidden"
        >
          {/* Subtle decorative glow overlay */}
          <div className="absolute top-1/4 left-1/3 -z-20 w-80 h-80 rounded-full bg-orange-500/10 blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-8">
              {/* Status cluster tag */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full"
              >
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                <span className="font-mono text-[10px] uppercase text-gray-300 tracking-widest">
                  01 / AUTOMATION INTELLIGENCE
                </span>
              </motion.div>

              {/* Custom Lowercase Display Headline with Cinematic Reveal */}
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-medium leading-[1.05] tracking-tighter text-white lowercase">
                <span className="block mb-2 text-white">
                  <span className="inline-block bg-gradient-to-r from-amber-500/10 via-amber-600/10 to-orange-500/10 border border-amber-500/20 rounded-full px-4 py-0.5 sm:px-5 sm:py-1 text-[#fffcf0] align-middle mr-2.5 sm:mr-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_4px_12px_rgba(0,0,0,0.5)]">
                    <CinematicReveal
                      words="architecting"
                      delay={0.15}
                      wordDelay={0.05}
                    />
                  </span>
                  <CinematicReveal
                    words="business automation systems"
                    delay={0.35}
                    wordDelay={0.05}
                  />
                </span>
                <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-violet-400 bg-clip-text text-transparent italic inline-block mt-1 sm:mt-0">
                  <CinematicReveal
                    words="with intelligent ai workflows."
                    delay={0.45}
                    wordDelay={0.05}
                  />
                </span>
              </h1>

              {/* Structured Minimal Human Subheading with Cinematic Blur Transition */}
              <CinematicSubheading delay={0.8}>
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed font-sans max-w-2xl font-normal">
                  I design, build, and deploy autonomous systems that combine dynamic Angular frontends, robust .NET/Node.js backends, secure AWS infrastructure, and intelligent AI-driven automation workflows (n8n, Make.com) to eliminate repetitive manual work, optimize headcount, and drive business efficiency.
                </p>
              </CinematicSubheading>

              {/* Primary Action Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="flex flex-wrap items-center gap-4 pt-4"
              >
                <button
                  onClick={() => setIsChatOpen(true)}
                  className="group relative px-6 py-3.5 bg-gradient-to-tr from-orange-600 to-amber-600 rounded-full font-mono text-xs uppercase tracking-wider text-white font-semibold flex items-center gap-2.5 transition-all outline-none border border-orange-500/20 active:scale-95 shadow-lg hover:shadow-orange-950/20 shadow-orange-950/10 cursor-pointer"
                >
                  <Terminal className="w-4 h-4 text-orange-200" />
                  Explore My Mind
                  <ChevronRight className="w-4 h-4 text-orange-100 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => scrollToSection("projects")}
                  className="px-6 py-3.5 rounded-full font-mono text-xs uppercase tracking-wider text-gray-300 hover:text-white border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                >
                  View Architecture
                </button>

                {/* Minimal social linkages */}
                <div className="flex items-center gap-1.5 ml-2 md:ml-4 border-l border-white/10 pl-4 md:pl-6">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-white/5 hover:border-white/20 bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all hover:scale-105"
                  >
                    <Github className="w-4.5 h-4.5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-white/5 hover:border-white/20 bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all hover:scale-105"
                  >
                    <Linkedin className="w-4.5 h-4.5" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Photo Column - Tilted cinematic avatar representation */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end mt-8 lg:mt-0 select-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-[4/5] group"
              >
                {/* Ambient Golden Glow Backdrop */}
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-amber-500/15 to-orange-500/15 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-700 -z-10" />

                <ProjectTiltCard
                  maxTilt={12}
                  scale={1.03}
                  className="w-full h-full rounded-2xl border border-white/10 hover:border-amber-500/30 overflow-hidden bg-[#0a0a0c]/80 backdrop-blur-md transition-shadow duration-300 panel-glow-gold flex flex-col relative"
                >
                  <div className="absolute top-3 left-4 z-20 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span className="font-mono text-[8px] uppercase text-gray-450 tracking-widest font-bold">
                      SYSTEM: AUTOMATION_NODE //
                    </span>
                  </div>

                  <div className="flex-1 overflow-hidden relative group/avatar p-3 pb-2 mt-4">
                    <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#101014] border border-white/5 group-hover/avatar:border-amber-500/20 transition-colors duration-500">
                      <Image
                        src={customAvatar || munshidAvatar}
                        alt="Fasal Gafoor K - Business Automation Specialist Photo"
                        className="object-cover transition-transform duration-700 ease-out group-hover/avatar:scale-105"
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        priority
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-85" />
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-white/5 bg-[#09090b]/90 z-20 flex justify-between items-center transform-gpu" style={{ transform: "translateZ(30px)" }}>
                    <div className="space-y-0.5">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 font-bold">
                        SPECIALIST // IDENT
                      </span>
                      <h4 className="font-display font-medium text-sm text-white tracking-wide">
                        Fasal Gafoor K
                      </h4>
                    </div>
                    <div className="font-mono text-[8px] text-orange-400 px-2 py-1 rounded bg-orange-500/10 border border-orange-500/20 uppercase select-none font-bold">
                      BUSINESS AUTOMATION SPECIALIST
                    </div>
                  </div>
                </ProjectTiltCard>
              </motion.div>
            </div>
          </div>

          {/* 02 / DEVELOPMENT IDENTITY SECTION */}
          <div className="mt-20 sm:mt-28 border-t border-white/10 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs uppercase text-orange-400 tracking-widest flex items-center gap-1.5 font-bold">
                <Brain className="w-4 h-4 text-orange-400" />
                02 / AUTOMATION ARCHITECTURE
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-white leading-tight lowercase">
                architecting high-impact business automation systems.
              </h3>
              <p className="text-gray-400 font-sans text-sm leading-relaxed max-w-md">
                I turn manual spreadsheets, disconnected admin workflows, and repetitive back-office tasks into zero-touch automated systems powered by full-stack software and AI integrations.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#09080d]/40 backdrop-blur-md p-6 rounded-2xl border border-white/5">
              <div className="space-y-3">
                <span className="block font-mono text-[9px] text-orange-450 uppercase tracking-widest font-bold">
                  {"// The Pillars of My Work:"}
                </span>
                <ul className="space-y-2 text-xs text-gray-300 font-sans">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400/80 flex-shrink-0" />
                    End-to-End Business Automation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400/80 flex-shrink-0" />
                    Custom Admin Portals & Dashboards
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400/80 flex-shrink-0" />
                    Agentic AI & Workflow Integrations (n8n, Make)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400/80 flex-shrink-0" />
                    Messaging Automation (WhatsApp Business API)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400/80 flex-shrink-0" />
                    Spreadsheet & Legacy System Pipelines (Excel / Sheets)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400/80 flex-shrink-0" />
                    Automated E-Commerce & Fleet Pipelines
                  </li>
                </ul>
              </div>

              <div className="space-y-4 border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-6 flex flex-col justify-between">
                <div>
                  <span className="block font-mono text-[9px] text-orange-450 uppercase tracking-widest font-bold mb-2">
                    {"// Building & Automating With"}
                  </span>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    n8n, Make.com, WhatsApp Business API, MS Excel & Sheets Automation, Angular 21+, .NET Core, Node.js, AWS, PostgreSQL, and LLMs (Claude, Antigravity).
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  <span className="text-[9px] font-mono bg-orange-500/10 border border-orange-500/20 text-orange-300 px-2.5 py-1 rounded">N8N & MAKE</span>
                  <span className="text-[9px] font-mono bg-orange-500/10 border border-orange-500/20 text-orange-300 px-2.5 py-1 rounded">WHATSAPP API</span>
                  <span className="text-[9px] font-mono bg-white/5 border border-white/5 text-gray-400 px-2.5 py-1 rounded">ANGULAR 21+</span>
                  <span className="text-[9px] font-mono bg-white/5 border border-white/5 text-gray-400 px-2.5 py-1 rounded">.NET CORE</span>
                  <span className="text-[9px] font-mono bg-white/5 border border-white/5 text-gray-400 px-2.5 py-1 rounded">AWS</span>
                </div>
              </div>
            </div>
          </div>

          {/* 06 / SYSTEM METRICS SECTION */}
          <div className="mt-16 sm:mt-24 border-t border-white/10 pt-12">
            <span className="font-mono text-xs uppercase text-violet-400 tracking-widest flex items-center gap-1.5 font-bold mb-8">
              <TrendingUp className="w-4 h-4 text-violet-400" />
              06 / AUTOMATION METRICS & ROI
            </span>
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
              <div className="p-4 bg-white/5 border border-white/5 hover:border-violet-500/20 rounded-xl space-y-1 group transition-all text-left">
                <span className="block text-2xl font-semibold text-white tracking-tight group-hover:text-violet-450 transition-colors">4+</span>
                <span className="block text-[9px] font-mono text-gray-450 uppercase tracking-widest leading-normal">Years Engineering</span>
              </div>
              <div className="p-4 bg-white/5 border border-white/5 hover:border-violet-500/20 rounded-xl space-y-1 group transition-all text-left">
                <span className="block text-2xl font-semibold text-white tracking-tight group-hover:text-violet-450 transition-colors">10+</span>
                <span className="block text-[9px] font-mono text-gray-450 uppercase tracking-widest leading-normal">Automated Systems Built</span>
              </div>
              <div className="p-4 bg-white/5 border border-white/5 hover:border-violet-500/20 rounded-xl space-y-1 group transition-all text-left">
                <span className="block text-2xl font-semibold text-white tracking-tight group-hover:text-violet-450 transition-colors">40%</span>
                <span className="block text-[9px] font-mono text-gray-450 uppercase tracking-widest leading-normal">Logistics Overhead Cut</span>
              </div>
              <div className="p-4 bg-white/5 border border-white/5 hover:border-violet-500/20 rounded-xl space-y-1 group transition-all text-left">
                <span className="block text-2xl font-semibold text-white tracking-tight group-hover:text-violet-450 transition-colors">Near-Zero</span>
                <span className="block text-[9px] font-mono text-gray-450 uppercase tracking-widest leading-normal">Order Processing Time</span>
              </div>
              <div className="p-4 bg-white/5 border border-white/5 hover:border-violet-500/20 rounded-xl space-y-1 group transition-all text-left">
                <span className="block text-2xl font-semibold text-white tracking-tight group-hover:text-violet-450 transition-colors">Zero-Touch</span>
                <span className="block text-[9px] font-mono text-gray-450 uppercase tracking-widest leading-normal">Excel & Legacy Sync</span>
              </div>
              <div className="p-4 bg-white/5 border border-white/5 hover:border-violet-500/20 rounded-xl space-y-1 group transition-all text-left">
                <span className="block text-2xl font-semibold text-white tracking-tight group-hover:text-violet-450 transition-colors">Agentic</span>
                <span className="block text-[9px] font-mono text-gray-450 uppercase tracking-widest leading-normal">n8n / AI Pipelines</span>
              </div>
            </div>
          </div>
        </section>

        {/* CORE EXPERTISE (THE AI STACK) */}
        <section
          ref={expertiseRef}
          id="expertise"
          className="py-24 md:py-32 relative border-t border-white/5 overflow-hidden"
        >
          {/* Ambient Background Elements (Floating Abstract 3D Torus and Chain Link) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* Ambient Torus Left */}
            <div className="absolute left-[-8%] top-[12%] opacity-15 animate-float select-none">
              <svg width="280" height="280" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="torusGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c084fc" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient id="torusGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#312e81" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <ellipse cx="100" cy="100" rx="80" ry="40" stroke="url(#torusGrad1)" strokeWidth="1" strokeDasharray="3 3" transform="rotate(-30, 100, 100)" />
                <ellipse cx="100" cy="100" rx="80" ry="40" stroke="url(#torusGrad1)" strokeWidth="1.5" transform="rotate(0, 100, 100)" />
                <ellipse cx="100" cy="100" rx="80" ry="40" stroke="url(#torusGrad1)" strokeWidth="1" strokeDasharray="5 2" transform="rotate(30, 100, 100)" />
                <ellipse cx="100" cy="100" rx="80" ry="40" stroke="url(#torusGrad1)" strokeWidth="1" transform="rotate(60, 100, 100)" />
                <ellipse cx="100" cy="100" rx="80" ry="40" stroke="url(#torusGrad2)" strokeWidth="1.2" transform="rotate(90, 100, 100)" />
                <ellipse cx="100" cy="100" rx="80" ry="40" stroke="url(#torusGrad2)" strokeWidth="1" transform="rotate(120, 100, 100)" />
                <circle cx="100" cy="100" r="30" stroke="url(#torusGrad1)" strokeWidth="1" opacity="0.5" />
                <circle cx="100" cy="100" r="10" stroke="url(#torusGrad2)" strokeWidth="0.8" opacity="0.3" />
              </svg>
            </div>

            {/* Ambient Chain Link / Linked Rings Right */}
            <div className="absolute right-[-10%] bottom-[18%] opacity-20 animate-float-reverse select-none">
              <svg width="300" height="300" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="chainGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#fb923c" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient id="chainGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ffedd5" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#ea580c" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <g className="animate-spin-slow" style={{ transformOrigin: "80px 100px" }}>
                  <circle cx="80" cy="100" r="45" stroke="url(#chainGrad1)" strokeWidth="1.5" strokeDasharray="6 3" />
                  <circle cx="80" cy="100" r="35" stroke="url(#chainGrad2)" strokeWidth="1" />
                </g>
                <g style={{ transform: "rotate(45deg)", transformOrigin: "120px 100px" }}>
                  <circle cx="120" cy="100" r="45" stroke="url(#chainGrad1)" strokeWidth="1" />
                  <circle cx="120" cy="100" r="35" stroke="url(#chainGrad2)" strokeWidth="2" strokeDasharray="4 2" />
                </g>
                <line x1="40" y1="100" x2="160" y2="100" stroke="url(#chainGrad2)" strokeWidth="0.5" strokeDasharray="2 4" />
              </svg>
            </div>
            
            {/* Ambient Wave Decor */}
            <div className="absolute left-[35%] bottom-[8%] opacity-10 animate-pulse select-none">
              <svg width="220" height="120" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,50 Q25,20 50,50 T100,50 T150,50 T200,50" stroke="#a78bfa" strokeWidth="0.8" />
                <path d="M0,55 Q25,25 50,55 T100,55 T150,55 T200,55" stroke="#f59e0b" strokeWidth="0.5" opacity="0.6" />
              </svg>
            </div>
          </div>

          <div className="relative z-10">
            {/* Section Heading */}
            <div className="space-y-3 mb-16">
              <span className="font-mono text-xs uppercase text-violet-400 tracking-widest flex items-center gap-1.5 font-bold">
                <Terminal className="w-3.5 h-3.5" />
                03 / COGNITIVE STACK
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight lowercase">
                <CinematicReveal words="the intelligent" delay={0.1} />{" "}
                <span className="italic block sm:inline text-violet-400">
                  <CinematicReveal words="neural stack." delay={0.25} />
                </span>
              </h2>
              <CinematicSubheading delay={0.4}>
                <p className="text-sm sm:text-base text-gray-400 font-sans max-w-xl">
                  An exhaustive stack built for visual workflow engineering, multi-app webhooks, LLM agent toolchains, high-accuracy reasoning, and fast vector indexing.
                </p>
              </CinematicSubheading>
            </div>

            {/* Core neural grid */}
            <div className="grid md:grid-cols-3 gap-6">
              {expertiseData.map((category) => (
                <TiltCard
                  key={category.id}
                  maxTilt={12}
                  scale={1.03}
                  className={`bg-[#09080e]/90 rounded-2xl p-6 border border-white/10 hover:border-violet-500/30 transition-shadow duration-300 flex flex-col justify-between ${category.glowClass}`}
                >
                  {/* Visual Accent */}
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-tr-2xl bg-gradient-to-bl from-violet-500/5 to-transparent pointer-events-none group-hover:from-violet-500/10" />

                  <div className="transform-gpu" style={{ transform: "translateZ(20px)" }}>
                    <div className="flex items-center justify-between mb-6 transform-gpu" style={{ transform: "translateZ(30px)" }}>
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-violet-500/20 transition-all">
                        {category.icon}
                      </div>
                      <span className="font-mono text-[9px] uppercase text-gray-500 tracking-wider">
                        {category.tagline}
                      </span>
                    </div>

                    <h3 className="text-lg font-display font-medium text-white mb-6 transform-gpu" style={{ transform: "translateZ(40px)" }}>
                      {category.title}
                    </h3>

                    {/* Skills lists */}
                    <ul className="space-y-3 mb-8 transform-gpu" style={{ transform: "translateZ(15px)" }}>
                      {category.skills.map((skill, sIdx) => (
                        <li key={sIdx} className="flex items-start justify-between text-xs font-sans">
                          <span className="text-gray-300 flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
                            {skill.name}
                          </span>
                          <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-white/5 text-gray-500 uppercase tracking-widest font-bold">
                            {skill.level}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Lower Stack Badges */}
                  <div className="border-t border-white/5 pt-5 transform-gpu" style={{ transform: "translateZ(25px)" }}>
                    <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-wider mb-2.5 font-bold">
                      Primary Tools & Frameworks
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {category.tools.map((tool) => (
                        <span
                          key={tool}
                          className="font-mono text-[10px] text-gray-300 bg-white/5 hover:bg-violet-500/15 border border-white/5 hover:border-violet-500/20 rounded px-2.5 py-1 transition-colors"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED INTELLIGENT SYSTEMS */}
        <section
          ref={projectsRef}
          id="projects"
          className="py-24 md:py-32 relative border-t border-white/5 overflow-hidden"
        >
          {/* Ambient Background Elements (Floating Abstract Gold Geometries / Parallax Link) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* Ambient Gold Octahedron wireframe */}
            <div 
              ref={bgShape1Ref}
              className="absolute left-[5%] top-[10%] opacity-20 animate-float select-none will-change-transform"
            >
              <svg width="220" height="220" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="goldGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#d97706" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient id="goldGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#b45309" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path d="M100 20 L150 100 L100 180 L50 100 Z" stroke="url(#goldGrad1)" strokeWidth="1.2" />
                <path d="M50 100 L150 100" stroke="url(#goldGrad1)" strokeWidth="0.8" strokeDasharray="3 3" />
                <path d="M100 20 L100 180" stroke="url(#goldGrad2)" strokeWidth="0.8" />
                <path d="M100 20 L115 100 L100 180" stroke="url(#goldGrad1)" strokeWidth="1" />
                <path d="M100 20 L85 100 L100 180" stroke="url(#goldGrad1)" strokeWidth="1" />
                <circle cx="100" cy="20" r="3" fill="#fbbf24" />
                <circle cx="150" cy="100" r="3" fill="#fbbf24" />
                <circle cx="100" cy="180" r="3" fill="#fbbf24" />
                <circle cx="50" cy="100" r="3" fill="#fbbf24" />
              </svg>
            </div>

            {/* Ambient Gold Interconnected Node Lattice */}
            <div 
              ref={bgShape2Ref}
              className="absolute right-[8%] bottom-[12%] opacity-15 animate-float-reverse select-none will-change-transform"
            >
              <svg width="240" height="240" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="nodeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#ea580c" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <line x1="30" y1="40" x2="100" y2="30" stroke="url(#nodeGrad)" strokeWidth="0.8" />
                <line x1="100" y1="30" x2="170" y2="60" stroke="url(#nodeGrad)" strokeWidth="0.8" />
                <line x1="30" y1="40" x2="60" y2="120" stroke="url(#nodeGrad)" strokeWidth="0.8" />
                <line x1="60" y1="120" x2="130" y2="150" stroke="url(#nodeGrad)" strokeWidth="0.8" />
                <line x1="130" y1="150" x2="170" y2="60" stroke="url(#nodeGrad)" strokeWidth="0.8" />
                <line x1="100" y1="30" x2="130" y2="100" stroke="url(#nodeGrad)" strokeWidth="0.8" />
                <line x1="60" y1="120" x2="130" y2="100" stroke="url(#nodeGrad)" strokeWidth="0.8" />
                <line x1="170" y1="60" x2="130" y2="100" stroke="url(#nodeGrad)" strokeWidth="0.8" strokeDasharray="2 2" />
                <line x1="30" y1="40" x2="130" y2="100" stroke="url(#nodeGrad)" strokeWidth="0.5" strokeDasharray="4 2" />

                <circle cx="30" cy="40" r="4" fill="#f59e0b" className="animate-pulse" />
                <circle cx="100" cy="30" r="5" fill="#fbbf24" />
                <circle cx="170" cy="60" r="4" fill="#f59e0b" />
                <circle cx="60" cy="120" r="5" fill="#fbbf24" />
                <circle cx="130" cy="100" r="6" fill="#f59e0b" />
                <circle cx="130" cy="150" r="4" fill="#ea580c" />
              </svg>
            </div>
          </div>

          <div className="relative z-10">
            {/* Section heading */}
            <div className="space-y-3 mb-16">
              <span className="font-mono text-xs uppercase text-amber-500 tracking-widest flex items-center gap-1.5 font-bold">
                <Layers className="w-3.5 h-3.5" />
                04 / AUTOMATED SYSTEMS & CASE STUDIES
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight lowercase">
                <CinematicReveal words="featured automation" delay={0.1} />{" "}
                <span className="italic block sm:inline text-amber-500">
                  <CinematicReveal words="systems." delay={0.25} />
                </span>
              </h2>
              <CinematicSubheading delay={0.4}>
                <p className="text-sm sm:text-base text-gray-400 font-sans max-w-xl">
                  Real-world deployment case studies demonstrating process automation, zero-touch event pipelines, and human labor overhead reduction.
                </p>
              </CinematicSubheading>
            </div>

            {/* Dynamic Interactive Case Study Cards */}
            <div className="space-y-6">
              {projectsData.map((project, idx) => {
                const isExpanded = expandedProject === idx;
                return (
                  <ProjectTiltCard
                    key={idx}
                    maxTilt={8}
                    scale={1.015}
                    className="group bg-[#09090b]/90 rounded-2xl border border-white/10 hover:border-amber-500/30 transition-shadow duration-300 panel-glow-gold overflow-hidden"
                  >
                    <div
                      onClick={() => setExpandedProject(isExpanded ? null : idx)}
                      className="p-6 sm:p-8 flex flex-col md:flex-row items-start justify-between gap-6 cursor-pointer select-none relative"
                    >
                      {/* Exploded Depth container */}
                      <div className="space-y-4 flex-1 transform-gpu" style={{ transform: "translateZ(30px)" }}>
                        <div className="flex items-center gap-3 transform-gpu" style={{ transform: "translateZ(40px)" }}>
                          <span className="font-mono text-xs text-amber-500 font-bold tracking-wider">
                            INDEX : {project.index} .
                          </span>
                          <span className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-white/5 text-gray-400 uppercase tracking-widest">
                            {project.scope}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-display font-medium text-white group-hover:text-amber-400 transition-colors transform-gpu" style={{ transform: "translateZ(45px)" }}>
                          {project.title}
                        </h3>

                        <p className="text-sm text-gray-400 font-sans leading-relaxed max-w-3xl transform-gpu" style={{ transform: "translateZ(35px)" }}>
                          {project.context}
                        </p>
                      </div>

                      {/* Explicit Interactive Layer: Deep Investigation Call to Action with Outward sliding and forward translation */}
                      <div 
                        className="flex items-center gap-4 self-end md:self-center pr-2 transform-gpu transition-all duration-300 group-hover:translate-x-2"
                        style={{ transform: "translateZ(55px)" }}
                      >
                        <span className="font-mono text-xs text-gray-400 group-hover:text-amber-300 uppercase tracking-widest transition-colors flex items-center gap-1">
                          {isExpanded ? "[ Collapse Details ]" : "[ Deep Investigation ]"}
                          <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-90" : ""}`} />
                        </span>
                      </div>
                    </div>

                    {/* Expandable description panel */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="border-t border-white/10 bg-black/40 transform-gpu"
                          style={{ transform: "translateZ(10px)" }}
                        >
                          <div className="p-6 sm:p-8 space-y-6">
                            <div className="space-y-2 transform-gpu" style={{ transform: "translateZ(20px)" }}>
                              <h4 className="font-mono text-[10px] text-amber-500 uppercase tracking-widest font-bold">
                                Systems Pipeline Investigation & Realized Outcome
                              </h4>
                              <p className="text-sm font-sans text-gray-300 leading-relaxed max-w-3xl">
                                {project.deepDive}
                              </p>
                            </div>

                            {/* Technical Tags */}
                            <div className="flex flex-wrap gap-2 transform-gpu" style={{ transform: "translateZ(15px)" }}>
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="font-mono text-[10px] bg-[#11111e]/80 text-gray-300 px-3 py-1 border border-white/5 rounded-full"
                                >
                                  # {tag}
                                </span>
                              ))}
                            </div>

                            {/* Trigger suggestion in brain chatbot directly referencing this project! */}
                            <div className="flex items-center justify-between border-t border-white/10 pt-6 transform-gpu" style={{ transform: "translateZ(20px)" }}>
                              <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                                Need a custom overview on Index {project.index}?
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setIsChatOpen(true);
                                }}
                                className="font-mono text-xs text-amber-300 hover:text-amber-200 uppercase tracking-widest flex items-center gap-1.5 transition-colors"
                              >
                                Consult Digital Brain
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </ProjectTiltCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* 05 / ENGINEERING TIMELINE */}
        <section
          ref={timelineRef}
          id="timeline"
          className="py-24 md:py-32 relative border-t border-white/5 overflow-hidden"
        >
          {/* Ambient visual overlay */}
          <div className="absolute top-1/3 right-1/4 -z-20 w-80 h-80 rounded-full bg-orange-500/5 blur-[100px] pointer-events-none" />
          
          <div className="relative z-10">
            <div className="space-y-3 mb-16">
              <span className="font-mono text-xs uppercase text-orange-450 tracking-widest flex items-center gap-1.5 font-bold">
                <Briefcase className="w-3.5 h-3.5" />
                05 / CAREER & AUTOMATION MILESTONES
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight lowercase">
                <CinematicReveal words="professional journey &" delay={0.1} />{" "}
                <span className="italic block sm:inline text-orange-400">
                  <CinematicReveal words="milestones." delay={0.25} />
                </span>
              </h2>
              <CinematicSubheading delay={0.4}>
                <p className="text-sm sm:text-base text-gray-400 font-sans max-w-xl">
                  Dedicated experience building business automation solutions, streamlining college administration & accounting software, and architecting enterprise web tools.
                </p>
              </CinematicSubheading>
            </div>

            {/* Timeline structure */}
            <div className="relative max-w-4xl mx-auto pl-6 md:pl-8 border-l border-white/10 space-y-12">
              
              {/* Event 1 */}
              <div className="relative group">
                {/* Node icon and glowing point */}
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-orange-500 border-4 border-[#07060b] group-hover:scale-110 group-hover:bg-amber-400 transition-all shadow-[0_0_12px_rgba(249,115,22,0.6)] animate-pulse" />
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start bg-[#09080d]/40 border border-white/5 group-hover:border-white/10 p-6 md:p-8 rounded-2xl backdrop-blur-md transition-all">
                  <div className="md:col-span-4 space-y-1">
                    <span className="font-mono text-xs text-orange-400 font-bold uppercase tracking-wider">MeshiLogic</span>
                    <h3 className="font-display font-semibold text-lg text-white">Software & Automation Engineer</h3>
                    <span className="inline-block font-mono text-[10px] text-gray-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded uppercase mt-1">2025 — Present</span>
                  </div>
                  <div className="md:col-span-8">
                    <ul className="space-y-2.5 text-xs sm:text-sm text-gray-300 font-sans">
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500/80 mt-1.5 flex-shrink-0" />
                        <span>Lead software and automation initiatives, delivering end-to-end college administration, accounting software, and business automation features using Angular, .NET Core, and AI integration tools.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500/80 mt-1.5 flex-shrink-0" />
                        <span>Architected and developed full-stack application features leveraging Angular 21+ and .NET Core with Entity Framework to streamline academic and financial workflows.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500/80 mt-1.5 flex-shrink-0" />
                        <span>Designed and maintained robust RESTful APIs using .NET to seamlessly integrate automated backend services with client applications.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500/80 mt-1.5 flex-shrink-0" />
                        <span>Developed real-time executive admin dashboards utilizing charts and tables for live data visualization and zero-touch reporting.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Event 2 */}
              <div className="relative group">
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-violet-500 border-4 border-[#07060b] group-hover:scale-110 group-hover:bg-violet-400 transition-all shadow-[0_0_12px_rgba(139,92,246,0.6)]" />
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start bg-[#09080d]/40 border border-white/5 group-hover:border-white/10 p-6 md:p-8 rounded-2xl backdrop-blur-md transition-all">
                  <div className="md:col-span-4 space-y-1">
                    <span className="font-mono text-xs text-violet-400 font-bold uppercase tracking-wider">RGC Dynamics</span>
                    <h3 className="font-display font-semibold text-lg text-white">Angular & Automation Engineer</h3>
                    <span className="inline-block font-mono text-[10px] text-gray-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded uppercase mt-1">2023 — 2025</span>
                  </div>
                  <div className="md:col-span-8">
                    <ul className="space-y-2.5 text-xs sm:text-sm text-gray-300 font-sans">
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 flex-shrink-0" />
                        <span>Translated complex wireframes into high-performance Angular Single Page Applications (SPAs) with ReactiveForms and SCSS.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 flex-shrink-0" />
                        <span>Engineered interactive store locators and real-time delivery tracking dispatch features with Google Maps API.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 flex-shrink-0" />
                        <span>Extensively used RxJS for handling asynchronous data operations, event pipelines, and complex state management.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Event 3 */}
              <div className="relative group">
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-amber-500 border-4 border-[#07060b] group-hover:scale-110 group-hover:bg-amber-400 transition-all shadow-[0_0_12px_rgba(245,158,11,0.6)]" />
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start bg-[#09080d]/40 border border-white/5 group-hover:border-white/10 p-6 md:p-8 rounded-2xl backdrop-blur-md transition-all">
                  <div className="md:col-span-4 space-y-1">
                    <span className="font-mono text-xs text-amber-500 font-bold uppercase tracking-wider">SDU ReSource Pro</span>
                    <h3 className="font-display font-semibold text-lg text-white">Software Engineer & Systems Analyst</h3>
                    <span className="inline-block font-mono text-[10px] text-gray-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded uppercase mt-1">2019 — 2023</span>
                  </div>
                  <div className="md:col-span-8">
                    <ul className="space-y-2.5 text-xs sm:text-sm text-gray-300 font-sans">
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500/80 mt-1.5 flex-shrink-0" />
                        <span>Developed and enhanced E-commerce and ERP web applications, optimizing back-office operations and data pipelines.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500/80 mt-1.5 flex-shrink-0" />
                        <span>Automated repetitive data entry routines and administrative tasks, eliminating human error in insurance industry workflows.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500/80 mt-1.5 flex-shrink-0" />
                        <span>Managed server setups, AWS cloud storage integrations, and hosting environments for reliable service delivery.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* CONTACT / CONNECT */}
        <section
          ref={contactRef}
          id="contact"
          className="py-24 md:py-32 relative border-t border-white/5 overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute top-1/4 left-1/2 -z-20 w-80 h-80 rounded-full bg-orange-500/5 blur-[120px] pointer-events-none" />

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto bg-[#0a0910] border border-white/10 rounded-3xl p-5 sm:p-8 md:p-12 panel-glow">
            {/* Context block */}
            <div className="space-y-6 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="font-mono text-xs uppercase text-orange-400 tracking-widest flex items-center gap-1.5 font-bold">
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                  07 / SYNAPTIC LINK
                </span>
                <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight lowercase">
                  <CinematicReveal words="let's automate your" delay={0.1} />{" "}
                  <span className="italic text-orange-400 block sm:inline">
                    <CinematicReveal words="workflows." delay={0.25} />
                  </span>
                </h2>
                <CinematicSubheading delay={0.4}>
                  <p className="text-sm sm:text-base text-gray-400 font-sans leading-relaxed">
                    Ready to eliminate repetitive manual tasks, reduce labor overhead, and build high-impact business automation engines? Reach out directly to discuss your automation pipeline.
                  </p>
                </CinematicSubheading>
              </div>

              {/* Instant suggestions */}
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 hidden md:block">
                <span className="block font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-2 font-bold">
                  Quick digital mind query
                </span>
                <p className="text-xs text-gray-300 mb-3 font-sans">
                  You can chat with my digital clone immediately. Ask about my n8n, Make, or custom software automation solutions.
                </p>
                <button
                  onClick={() => setIsChatOpen(true)}
                  className="font-mono text-xs text-orange-300 hover:text-orange-200 uppercase tracking-wider flex items-center gap-1.5 transition-colors font-medium"
                >
                  Initiate Brain Connection
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Direct human connections */}
            <div className="space-y-4 sm:space-y-6 flex flex-col justify-center">
              {/* Direct email box */}
              <div className="p-4 sm:p-6 bg-white/5 rounded-2xl border border-white/10 group hover:border-orange-500/30 transition-all">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-400 border border-orange-500/20 flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[9px] sm:text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                        Email Address
                      </span>
                      <span className="block text-xs sm:text-sm font-semibold text-white truncate group-hover:text-orange-300 transition-colors">
                        fasalgafoor.k@gmail.com
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy("fasalgafoor.k@gmail.com", "email")}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-orange-500/20 flex items-center justify-center text-gray-400 hover:text-white transition-all active:scale-95 cursor-pointer flex-shrink-0"
                    title="Copy Email"
                  >
                    {copiedText === "email" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Direct phone box */}
              <div className="p-4 sm:p-6 bg-white/5 rounded-2xl border border-white/10 group hover:border-orange-500/30 transition-all">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-400 border border-orange-500/20 flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[9px] sm:text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                        Telephone Node
                      </span>
                      <span className="block text-xs sm:text-sm font-semibold text-white truncate group-hover:text-orange-300 transition-colors">
                        +91 9747514332
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy("+91 9747514332", "phone")}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-orange-500/20 flex items-center justify-center text-gray-400 hover:text-white transition-all active:scale-95 cursor-pointer flex-shrink-0"
                    title="Copy Number"
                  >
                    {copiedText === "phone" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Mobile quick trigger button directly inline */}
              <button
                onClick={() => setIsChatOpen(true)}
                className="w-full md:hidden flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white/5 border border-white/10 text-orange-300 font-mono text-xs uppercase"
              >
                <Terminal className="w-4 h-4" />
                Explore My Mind AI
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 bg-[#040306]/80 backdrop-blur-md py-12 text-center text-gray-500 select-none">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1">
            <span className="font-mono text-[9px] text-orange-400 block uppercase tracking-widest font-bold">
              08 / FOOTER SIGNAL
            </span>
            <span className="font-display font-medium text-white text-sm block font-bold">Fasal Gafoor K</span>
            <span className="font-mono text-[10px] text-gray-400 block uppercase tracking-widest">
              Automating business processes & engineering full-stack systems
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px] text-gray-400">
            <button onClick={() => scrollToSection("hero")} className="hover:text-white transition-colors">
              [ 01 // Home ]
            </button>
            <button onClick={() => scrollToSection("expertise")} className="hover:text-white transition-colors">
              [ 03 // Stack ]
            </button>
            <button onClick={() => scrollToSection("projects")} className="hover:text-white transition-colors">
              [ 04 // Systems ]
            </button>
            <button onClick={() => scrollToSection("timeline")} className="hover:text-white transition-colors">
              [ 05 // Timeline ]
            </button>
          </div>

          <div className="text-center sm:text-right font-mono text-[10px] text-gray-500">
            © 2026 // FASAL GAFOOR K. INTERNAL STACK v3.0
          </div>
        </div>
      </footer>

      {/* Interactive AI Mind Chatbot Drawer */}
      <MindChatDrawer isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
