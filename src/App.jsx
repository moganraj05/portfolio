import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Brain,
  ChevronDown,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Eye,
  GitBranch,
  Github,
  GraduationCap,
  Layers,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Phone,
  Send,
  Server,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";

const profileData = {
  name: "Mogan Raj",
  role: "AI Engineer | Full Stack Developer",
  location: "Tamil Nadu, India",
  phone: "+91-8220798429",
  email: "gmoganraj05@gmail.com",
  github: "https://github.com/moganraj05",
  linkedin: "https://linkedin.com/in/moganraj05",
  resume: "/resume.pdf",
  profileImage: "/profile.jpg",
  description:
    "I build intelligent software systems powered by AI, scalable backend architectures, cloud-native applications, and modern web technologies. Passionate about generative AI, prompt engineering, LLM applications, automation, and real-world problem solving.",
};

const aboutData = {
  title: "About Me",
  content:
    "I am an MCA student at VIT University with a strong passion for Artificial Intelligence, Prompt Engineering, Full Stack Development, and Cloud Technologies. I enjoy building practical software solutions that combine intelligent automation with exceptional user experiences.",
  interests: [
    { icon: "Bot", label: "LLM Applications" },
    { icon: "Target", label: "Recommendation Systems" },
    { icon: "Cpu", label: "AI Agents" },
    { icon: "Cloud", label: "Cloud Computing" },
    { icon: "Server", label: "Microservices" },
    { icon: "Code2", label: "Full Stack Development" },
  ],
};

const skillsData = [
  {
    category: "Programming Languages",
    icon: "Code2",
    skills: ["Python", "Java", "JavaScript", "C", "C++"],
  },
  {
    category: "Frontend",
    icon: "Monitor",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: "Server",
    skills: ["Node.js", "Express.js", "Flask"],
  },
  {
    category: "Database",
    icon: "Database",
    skills: ["MongoDB", "MySQL"],
  },
  {
    category: "AI & ML",
    icon: "Brain",
    skills: [
      "Prompt Engineering",
      "LLMs",
      "ChatGPT",
      "Claude",
      "Gemini",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    category: "Cloud & Tools",
    icon: "Cloud",
    skills: ["Git", "GitHub", "Postman", "Cloudflare", "Render", "REST APIs"],
  },
];

const projectsData = [
  {
    title: "AI Chatbot using Groq + LLaMA 3.3 70B",
    shortDesc: "Real-time AI-powered conversational chatbot with safety features",
    description:
      "Built an AI-powered chatbot using Flask and the Groq API, leveraging the LLaMA 3.3 70B model for real-time conversational interactions. Features conversation memory, content filtering, crisis detection, and robust error handling for production-ready deployment.",
    features: [
      "Conversation memory with context retention",
      "Rate limiting and response timeout handling",
      "Harmful-content filtering system",
      "Crisis keyword detection and alerting",
      "Comprehensive logging and monitoring",
      "Real-time AI responses via Groq API",
    ],
    techStack: ["Python", "Flask", "Groq API", "LLaMA 3.3 70B"],
    github: "https://github.com/moganraj05/chatbot-main",
    live: "",
    architecture: [
      { label: "User Interface", desc: "Web-based chat interface" },
      { label: "Flask Server", desc: "Request routing and session management" },
      { label: "Safety Layer", desc: "Content filtering and crisis detection" },
      { label: "Groq API", desc: "LLaMA 3.3 70B inference" },
      { label: "Memory Store", desc: "Conversation context management" },
    ],
    problemStatement:
      "Building a production-ready AI chatbot that maintains conversation context while ensuring user safety through content filtering and crisis detection.",
    challenges: [
      "Managing conversation memory efficiently within API token limits",
      "Implementing robust content safety filters without over-censoring",
      "Handling API rate limits and timeout gracefully",
    ],
    solutions: [
      "Implemented sliding window context management for optimal token usage",
      "Built multi-layer content safety with keyword detection and LLM-based analysis",
      "Added retry logic with exponential backoff and user-friendly error messages",
    ],
    lessons: [
      "Importance of safety-first design in AI applications",
      "Effective prompt engineering for consistent chatbot behavior",
      "Production deployment considerations for LLM-based applications",
    ],
    accent: "cyan",
  },
  {
    title: "InvenTrack - Microservices Inventory System",
    shortDesc: "Enterprise-grade distributed inventory management platform",
    description:
      "Enterprise-grade inventory management platform built using a distributed microservices architecture. Features API gateway, JWT authentication, supplier management, inventory tracking, analytics dashboard, multi-layer caching, and role-based access control.",
    features: [
      "API Gateway with request routing",
      "JWT Authentication and Authorization",
      "Supplier Management Module",
      "Real-time Inventory Tracking",
      "Analytics Dashboard with insights",
      "Multi-layer Caching for performance",
      "Role-Based Access Control (RBAC)",
    ],
    techStack: ["Node.js", "Express", "React", "JWT", "Microservices", "REST APIs"],
    github: "https://github.com/moganraj05/inventrack",
    live: "https://frontend-inventrack.onrender.com/login",
    architecture: [
      { label: "React Frontend", desc: "Dashboard and management UI" },
      { label: "API Gateway", desc: "Request routing and load balancing" },
      { label: "Auth Service", desc: "JWT-based authentication" },
      { label: "Inventory Service", desc: "Stock management and tracking" },
      { label: "Supplier Service", desc: "Vendor management module" },
      { label: "Analytics Service", desc: "Reports and business intelligence" },
    ],
    problemStatement:
      "Creating a scalable inventory management solution that handles multiple services independently while maintaining data consistency and security.",
    challenges: [
      "Designing inter-service communication patterns",
      "Maintaining data consistency across microservices",
      "Implementing efficient caching strategies",
    ],
    solutions: [
      "Used API Gateway pattern for centralized routing and load balancing",
      "Implemented event-driven updates with eventual consistency model",
      "Built multi-layer cache with service-level and gateway-level caching",
    ],
    lessons: [
      "Microservices architecture design and trade-offs",
      "Importance of API contracts between services",
      "Scalability patterns for distributed systems",
    ],
    accent: "violet",
  },
  {
    title: "Weather Forecast Application",
    shortDesc: "Cloud-native weather platform with dynamic themes",
    description:
      "Cloud-native weather forecasting platform with dynamic weather-based themes and real-time forecasting. Built with Cloudflare Workers for serverless backend processing and deployed on Cloudflare Pages for global edge distribution.",
    features: [
      "User Authentication System",
      "City Search with autocomplete",
      "Live Weather Dashboard",
      "Dynamic weather-based themes",
      "Cloudflare Worker Backend",
      "SQL Database Integration",
    ],
    techStack: ["HTML", "CSS", "JavaScript", "Cloudflare Workers", "SQL", "REST APIs"],
    github: "https://github.com/moganraj05/weatherforcast",
    live: "https://weatherforcasting.pages.dev/login",
    architecture: [
      { label: "Frontend", desc: "Dynamic themed weather UI" },
      { label: "Cloudflare Pages", desc: "Edge-deployed static assets" },
      { label: "CF Workers", desc: "Serverless API processing" },
      { label: "D1 Database", desc: "Structured SQL data storage" },
      { label: "OpenWeather API", desc: "Real-time weather data" },
    ],
    problemStatement:
      "Building a fast, globally distributed weather application with minimal infrastructure costs using serverless architecture.",
    challenges: [
      "Implementing serverless backend with Cloudflare Workers limitations",
      "Creating smooth dynamic theme transitions based on weather",
      "Optimizing API calls to minimize latency",
    ],
    solutions: [
      "Leveraged Cloudflare Workers KV for efficient data caching",
      "Built CSS transition system for seamless theme morphing",
      "Implemented smart caching with TTL-based invalidation",
    ],
    lessons: [
      "Edge computing and serverless architecture benefits",
      "Cloudflare ecosystem for full-stack applications",
      "Dynamic UI design based on real-time data",
    ],
    accent: "emerald",
  },
  {
    title: "StreamSphere - MERN Video Platform",
    shortDesc: "Full-stack video streaming platform inspired by YouTube",
    description:
      "Full-stack video streaming platform inspired by YouTube with authentication, analytics, search, and content management. Built with the MERN stack featuring video upload, streaming, social features, and admin controls.",
    features: [
      "Video Upload and Streaming",
      "Likes, Comments and Social Features",
      "Advanced Search Engine",
      "Analytics Dashboard",
      "Admin Controls Panel",
      "JWT Authentication",
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/moganraj05/streamsphere-application",
    live: "",
    architecture: [
      { label: "React Frontend", desc: "Video player and social UI" },
      { label: "Express API", desc: "RESTful backend services" },
      { label: "MongoDB", desc: "Content and user data storage" },
      { label: "Auth Layer", desc: "JWT-based security" },
      { label: "Admin Panel", desc: "Content moderation tools" },
    ],
    problemStatement:
      "Creating a scalable video streaming platform with content management, social features, and analytics capabilities.",
    challenges: [
      "Handling large video file uploads and streaming efficiently",
      "Building a responsive video player with adaptive quality",
      "Implementing real-time analytics for content creators",
    ],
    solutions: [
      "Implemented chunked upload with progress tracking",
      "Built custom video player component with playback controls",
      "Created aggregation pipeline for real-time analytics computation",
    ],
    lessons: [
      "Video streaming protocols and optimization techniques",
      "Building social features at scale",
      "MongoDB aggregation for analytics",
    ],
    accent: "rose",
  },
];

const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "VIT University, Vellore",
    year: "2025 - Present",
    gpa: "GPA: 8.67",
    icon: "GraduationCap",
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "VIT University, Vellore",
    year: "2022 - 2025",
    gpa: "CGPA: 9.02",
    icon: "BookOpen",
  },
  {
    degree: "Higher Secondary (Bio-Maths)",
    institution: "Sunbeam Matric Hr Sec School, Vellore",
    year: "2021 - 2022",
    gpa: "82%",
    icon: "Award",
  },
];

const certificationData = [
  {
    title: "React JS Certification",
    issuer: "Great Learning",
    icon: "Award",
  },
];

const githubRepos = [
  {
    name: "chatbot-main",
    description: "AI chatbot powered by Groq + LLaMA 3.3 70B with safety features",
    language: "Python",
    stars: 0,
    url: "https://github.com/moganraj05/chatbot-main",
  },
  {
    name: "inventrack",
    description: "Microservices-based inventory management system",
    language: "JavaScript",
    stars: 0,
    url: "https://github.com/moganraj05/inventrack",
  },
  {
    name: "weatherforcast",
    description: "Cloud-native weather app with Cloudflare Workers",
    language: "JavaScript",
    stars: 0,
    url: "https://github.com/moganraj05/weatherforcast",
  },
  {
    name: "streamsphere-application",
    description: "MERN-based video streaming platform",
    language: "JavaScript",
    stars: 0,
    url: "https://github.com/moganraj05/streamsphere-application",
  },
];

const iconMap = {
  Award,
  BookOpen,
  Bot,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Monitor,
  Server,
  Sparkles,
  Target,
};

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const particleData = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: 10 + Math.random() * 10,
  size: 1 + Math.random() * 3,
}));

const accentStyles = {
  amber: {
    ring: "border-amber-400/20",
    soft: "bg-amber-400/10 text-amber-200",
    glow: "from-amber-400/30 via-orange-400/10 to-transparent",
    icon: "text-amber-300",
  },
  cyan: {
    ring: "border-cyan-400/20",
    soft: "bg-cyan-400/10 text-cyan-200",
    glow: "from-cyan-400/30 via-sky-400/10 to-transparent",
    icon: "text-cyan-300",
  },
  emerald: {
    ring: "border-emerald-400/20",
    soft: "bg-emerald-400/10 text-emerald-200",
    glow: "from-emerald-400/30 via-teal-400/10 to-transparent",
    icon: "text-emerald-300",
  },
  rose: {
    ring: "border-rose-400/20",
    soft: "bg-rose-400/10 text-rose-200",
    glow: "from-rose-400/30 via-pink-400/10 to-transparent",
    icon: "text-rose-300",
  },
  violet: {
    ring: "border-violet-400/20",
    soft: "bg-violet-400/10 text-violet-200",
    glow: "from-violet-400/30 via-fuchsia-400/10 to-transparent",
    icon: "text-violet-300",
  },
};

function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.11),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(167,139,250,0.12),transparent_24%),radial-gradient(circle_at_50%_85%,rgba(16,185,129,0.08),transparent_22%)]" />
      <motion.div
        className="absolute left-[-8rem] top-20 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl"
        animate={{ x: [0, 80, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        className="absolute right-[-4rem] top-1/3 h-72 w-72 rounded-full bg-violet-400/10 blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, -40, 0] }}
        transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:88px_88px] opacity-25" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,16,0)_0%,rgba(5,8,16,0.64)_55%,rgba(5,8,16,0.9)_100%)]" />
    </div>
  );
}

function ParticleField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particleData.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white/30"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{ y: [0, -22, 0], opacity: [0.1, 0.6, 0.1] }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.id * 0.15,
          }}
        />
      ))}
    </div>
  );
}

function SectionWrapper({ children, id, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`relative py-20 sm:py-24 lg:py-32 ${className}`}
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

function SectionTitle({ title, subtitle, align = "center" }) {
  const leftAligned = align === "left";

  return (
    <div className={`mb-12 sm:mb-16 ${leftAligned ? "text-left" : "text-center"}`}>
      <motion.span
        className="mb-5 inline-flex rounded-full border border-white/12 bg-white/6 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-300"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
      >
        Portfolio Highlights
      </motion.span>
      <motion.h2
        className={`text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl ${
          leftAligned ? "max-w-3xl" : "mx-auto max-w-4xl"
        }`}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.05 }}
        viewport={{ once: true }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          className={`mt-5 text-pretty text-base leading-8 text-zinc-300 sm:text-lg ${
            leftAligned ? "max-w-2xl" : "mx-auto max-w-3xl"
          }`}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        className={`mt-7 h-px w-28 bg-gradient-to-r from-cyan-300 via-violet-300 to-transparent ${
          leftAligned ? "" : "mx-auto"
        }`}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.16 }}
        viewport={{ once: true }}
      />
    </div>
  );
}

function GlassCard({ children, className = "", hover = true }) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.055] shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl ${className}`}
      whileHover={
        hover
          ? {
              y: -6,
              borderColor: "rgba(255,255,255,0.18)",
              transition: { duration: 0.25 },
            }
          : undefined
      }
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_40%,transparent_100%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

function PrimaryButton({ children, className = "", ...props }) {
  return (
    <motion.a
      className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#22d3ee,#3b82f6)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(34,211,238,0.18)] transition-transform ${className}`}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.a>
  );
}

function SecondaryButton({ as = "button", children, className = "", ...props }) {
  const Component = motion[as] || motion.button;

  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-3.5 text-sm font-medium text-zinc-100 transition-all hover:border-white/18 hover:bg-white/[0.08] ${className}`}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </Component>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (href) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "border-b border-white/8 bg-[#070b12]/72 backdrop-blur-2xl" : "bg-transparent"
        }`}
        initial={{ y: -88 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Container>
          <div className="flex h-18 items-center justify-between md:h-20">
            <button
              onClick={() => scrollToSection("#hero")}
              className="flex items-center gap-3 text-left"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#22d3ee,#8b5cf6)] text-sm font-black text-white">
                M
              </div>
              <div>
                <div className="text-sm font-semibold tracking-wide text-white">Mogan Raj</div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                  Portfolio
                </div>
              </div>
            </button>

            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="rounded-full px-4 py-2 text-sm text-zinc-300 transition-colors hover:text-white"
                >
                  {link.label}
                </button>
              ))}
              <SecondaryButton
                as="a"
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-3 px-4 py-2.5"
              >
                <Github size={16} />
                GitHub
              </SecondaryButton>
            </div>

            <button
              onClick={() => setMobileOpen((value) => !value)}
              className="rounded-2xl border border-white/12 bg-white/[0.05] p-3 text-zinc-100 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </Container>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#060a11]/94 px-6 pt-28 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="mx-auto flex max-w-md flex-col gap-4">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="rounded-3xl border border-white/10 bg-white/[0.06] px-5 py-4 text-left text-base font-medium text-white"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <ParticleField />
      <Container className="relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <motion.div
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Open to internship opportunities
            </motion.div>

            <motion.h1
              className="text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Building AI products that feel sharp, useful, and human.
            </motion.h1>

            <motion.p
              className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
            >
              {profileData.description}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3 text-sm text-zinc-300"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
            >
              <span className="rounded-full border border-white/10 bg-white/6 px-4 py-2">{profileData.role}</span>
              <span className="rounded-full border border-white/10 bg-white/6 px-4 py-2">{profileData.location}</span>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <PrimaryButton href={profileData.resume} download>
                <Download size={16} />
                Download Resume
              </PrimaryButton>
              <SecondaryButton
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Eye size={16} />
                View Projects
              </SecondaryButton>
              <SecondaryButton
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Send size={16} />
                Contact Me
              </SecondaryButton>
            </motion.div>
          </motion.div>

          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18 }}
          >
            <div className="relative w-full max-w-[25rem]">
              <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(145deg,rgba(34,211,238,0.18),rgba(139,92,246,0.12),transparent)] blur-2xl" />
              <GlassCard className="p-5 sm:p-6">
                <div className="rounded-[1.6rem] border border-white/10 bg-[#0a111d] p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs uppercase tracking-[0.22em] text-zinc-500">Profile</div>
                      <div className="mt-1 text-2xl font-semibold text-white">{profileData.name}</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/6 p-3 text-cyan-200">
                      <Sparkles size={18} />
                    </div>
                  </div>

                  <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-white/10">
                    <img
                      src={profileData.profileImage}
                      alt={profileData.name}
                      className="h-[20rem] w-full object-cover sm:h-[24rem]"
                    />
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-xs uppercase tracking-[0.18em] text-zinc-500">Focus</div>
                      <div className="mt-2 text-sm font-medium leading-6 text-zinc-200">
                        AI systems, backend architecture, and polished web experiences
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-xs uppercase tracking-[0.18em] text-zinc-500">Strength</div>
                      <div className="mt-2 text-sm font-medium leading-6 text-zinc-200">
                        Turning complex ideas into practical, production-ready solutions
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-14 flex items-center gap-3 text-sm text-zinc-500"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          <ChevronDown size={16} />
          Scroll to explore
        </motion.div>
      </Container>
    </section>
  );
}

function AboutSection() {
  return (
    <SectionWrapper id="about">
      <Container>
        <SectionTitle
          title={aboutData.title}
          subtitle="A focused builder combining AI thinking, software engineering fundamentals, and a strong eye for practical user experience."
        />

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <GlassCard className="h-full p-8 sm:p-10" hover={false}>
              <p className="text-lg leading-8 text-zinc-200 sm:text-[1.1rem]">{aboutData.content}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
                    <MapPin size={14} className="text-cyan-300" />
                    Location
                  </div>
                  <div className="mt-2 text-base font-medium text-white">{profileData.location}</div>
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
                    <GraduationCap size={14} className="text-violet-300" />
                    Education
                  </div>
                  <div className="mt-2 text-base font-medium text-white">VIT University</div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {aboutData.interests.map((interest, index) => {
              const IconComponent = iconMap[interest.icon];
              return (
                <motion.div
                  key={interest.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="h-full p-5 sm:p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(34,211,238,0.16),rgba(139,92,246,0.16))] text-cyan-100">
                      {IconComponent ? <IconComponent size={20} /> : null}
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-white">{interest.label}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      Building stronger projects in this area with real implementation focus.
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <Container>
        <SectionTitle
          title="Technical Skills"
          subtitle="A rounded stack across AI, backend systems, frontend development, and the tooling needed to ship end-to-end products."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillsData.map((category, index) => {
            const IconComponent = iconMap[category.icon];
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <GlassCard className="h-full p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(34,211,238,0.14),rgba(139,92,246,0.14))]">
                      {IconComponent ? <IconComponent size={20} className="text-cyan-200" /> : null}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{category.category}</h3>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2 text-sm text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </SectionWrapper>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const accent = accentStyles[project.accent];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] border border-white/12 bg-[#07111b] shadow-[0_30px_120px_rgba(0,0,0,0.45)]"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.96 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={`h-1.5 w-full bg-gradient-to-r ${accent.glow.replace("opacity-60", "")}`} />
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex items-start justify-between gap-5">
            <div className="max-w-3xl">
              <div className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${accent.soft}`}>
                Featured project
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-4 text-base leading-8 text-zinc-300">{project.description}</p>
            </div>
            <button
              onClick={onClose}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 text-zinc-300"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {project.techStack.map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2 text-sm text-zinc-200">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-10 grid gap-10">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                <Target size={18} className="text-cyan-300" />
                Problem statement
              </h3>
              <p className="mt-3 max-w-4xl text-base leading-8 text-zinc-300">{project.problemStatement}</p>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                <Layers size={18} className="text-violet-300" />
                Architecture
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {project.architecture.map((item) => (
                  <div key={item.label} className="rounded-3xl border border-white/10 bg-white/[0.05] p-5">
                    <div className="text-base font-semibold text-white">{item.label}</div>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                <Star size={18} className="text-amber-300" />
                Key features
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div key={feature} className="flex gap-3 rounded-2xl border border-white/8 bg-black/18 p-4">
                    <ChevronRight size={16} className="mt-1 shrink-0 text-cyan-300" />
                    <p className="text-sm leading-6 text-zinc-300">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <InfoList
                icon={<Zap size={18} className="text-rose-300" />}
                title="Challenges"
                items={project.challenges}
                dotClass="bg-rose-300"
              />
              <InfoList
                icon={<Lightbulb size={18} className="text-emerald-300" />}
                title="Solutions"
                items={project.solutions}
                dotClass="bg-emerald-300"
              />
            </div>

            <InfoList
              icon={<BookOpen size={18} className="text-sky-300" />}
              title="Lessons learned"
              items={project.lessons}
              dotClass="bg-sky-300"
            />
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-white/10 pt-8">
            <SecondaryButton as="a" href={project.github} target="_blank" rel="noopener noreferrer">
              <Github size={16} />
              View Source Code
            </SecondaryButton>
            {project.live ? (
              <PrimaryButton href={project.live} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} />
                Live Demo
              </PrimaryButton>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function InfoList({ icon, title, items, dotClass }) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
        {icon}
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-7 text-zinc-300">
            <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${dotClass}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <SectionWrapper id="projects">
      <Container>
        <SectionTitle
          title="Featured Projects"
          subtitle="A selection of systems that combine product thinking, technical depth, and production-minded execution."
        />

        <div className="grid gap-6 xl:grid-cols-2">
          {projectsData.map((project, index) => {
            const accent = accentStyles[project.accent];

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <GlassCard className="h-full p-6 sm:p-7">
                  <div className={`mb-6 h-1 w-24 rounded-full bg-gradient-to-r ${accent.glow.replace(" opacity-60", "")}`} />
                  <h3 className="text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
                  <p className="mt-3 text-base leading-7 text-zinc-300">{project.shortDesc}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-zinc-200">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {project.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm leading-6 text-zinc-300">
                        <ChevronRight size={16} className="mt-1 shrink-0 text-cyan-300" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <SecondaryButton onClick={() => setSelectedProject(project)}>
                      <Eye size={16} />
                      Explore Details
                    </SecondaryButton>
                    <SecondaryButton as="a" href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github size={16} />
                      GitHub
                    </SecondaryButton>
                    {project.live ? (
                      <PrimaryButton href={project.live} target="_blank" rel="noopener noreferrer" className="px-5">
                        <ExternalLink size={16} />
                        Live Demo
                      </PrimaryButton>
                    ) : null}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </Container>

      <AnimatePresence>
        {selectedProject ? (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        ) : null}
      </AnimatePresence>
    </SectionWrapper>
  );
}

function EducationSection() {
  return (
    <SectionWrapper id="education">
      <Container>
        <SectionTitle title="Education" subtitle="Academic progress with a strong focus on computer science fundamentals and practical software building." />

        <div className="mx-auto max-w-4xl">
          <div className="relative pl-0 sm:pl-4">
            <div className="absolute left-6 top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-cyan-300/70 via-violet-300/45 to-transparent sm:block" />
            <div className="space-y-5">
              {educationData.map((item, index) => {
                const IconComponent = iconMap[item.icon];

                return (
                  <motion.div
                    key={item.degree}
                    className="relative sm:pl-18"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    viewport={{ once: true }}
                  >
                    <div className="absolute left-0 top-3 hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] sm:flex">
                      {IconComponent ? <IconComponent size={18} className="text-cyan-200" /> : null}
                    </div>

                    <GlassCard className="p-6 sm:p-7">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
                          <p className="mt-2 text-sm leading-6 text-zinc-400">{item.institution}</p>
                        </div>
                        <span className="inline-flex w-fit rounded-full border border-cyan-400/18 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200">
                          {item.year}
                        </span>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1.5 text-sm font-medium text-emerald-200">
                        <TrendingUp size={15} />
                        {item.gpa}
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

function CertificationSection() {
  return (
    <SectionWrapper id="certifications">
      <Container>
        <SectionTitle title="Certifications" subtitle="Credentials and leadership experiences that reinforce both technical skills and teamwork." />

        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          {certificationData.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <GlassCard className="h-full p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-200">
                    <Award size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{cert.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{cert.issuer}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            viewport={{ once: true }}
          >
            <GlassCard className="h-full p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200">
                  <Users size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Hackathon Coordinator</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    Led coordination of a hackathon on secure mobile and web development, creating technical problem statements and evaluation criteria.
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

function GitHubSection() {
  return (
    <SectionWrapper id="github">
      <Container>
        <SectionTitle
          title="Open Source and GitHub"
          subtitle="A quick view of repositories that reflect ongoing experimentation, full-stack builds, and AI-related work."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {githubRepos.map((repo, index) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <GlassCard className="h-full p-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                    <GitBranch size={18} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-semibold text-white">{repo.name}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-400">{repo.description}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
                      <span className="inline-flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${repo.language === "Python" ? "bg-sky-300" : "bg-amber-300"}`} />
                        {repo.language}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Star size={14} />
                        {repo.stars}
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <SecondaryButton
            as="a"
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6"
          >
            <Github size={16} />
            Visit GitHub Profile
            <ArrowRight size={15} />
          </SecondaryButton>
        </div>
      </Container>
    </SectionWrapper>
  );
}

function ContactCard({ icon, label, value, href, accent }) {
  const content = (
    <GlassCard className="h-full p-5" hover={Boolean(href)}>
      <div className="flex items-start gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent}`}>
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">{label}</div>
          <div className="mt-2 break-words text-base font-medium text-white">{value}</div>
        </div>
      </div>
    </GlassCard>
  );

  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
      {content}
    </a>
  ) : (
    content
  );
}

function ContactSection() {
  return (
    <SectionWrapper id="contact">
      <Container>
        <SectionTitle
          title="Get In Touch"
          subtitle="I am open to internships, collaborations, and practical AI or software opportunities where I can build and learn fast."
        />

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
          >
            <GlassCard className="h-full p-7 sm:p-8" hover={false}>
              <h3 className="text-2xl font-semibold text-white">Let&apos;s Connect</h3>
              <p className="mt-4 max-w-xl text-base leading-8 text-zinc-300">
                Whether you&apos;re looking for an AI Engineer intern, a Prompt Engineer, or a Full Stack Developer, I&apos;d love to hear from you. Let&apos;s build something useful together.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <ContactCard
                  label="Email"
                  value={profileData.email}
                  href={`mailto:${profileData.email}`}
                  accent="bg-cyan-400/10 text-cyan-200"
                  icon={<Mail size={18} />}
                />
                <ContactCard
                  label="Phone"
                  value={profileData.phone}
                  href={`tel:${profileData.phone}`}
                  accent="bg-violet-400/10 text-violet-200"
                  icon={<Phone size={18} />}
                />
                <ContactCard
                  label="GitHub"
                  value="moganraj05"
                  href={profileData.github}
                  accent="bg-white/10 text-white"
                  icon={<Github size={18} />}
                />
                <ContactCard
                  label="LinkedIn"
                  value="Mogan Raj"
                  href={profileData.linkedin}
                  accent="bg-sky-400/10 text-sky-200"
                  icon={<Linkedin size={18} />}
                />
              </div>

              <div className="mt-4">
                <ContactCard
                  label="Location"
                  value={profileData.location}
                  accent="bg-emerald-400/10 text-emerald-200"
                  icon={<MapPin size={18} />}
                />
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-7 sm:p-8" hover={false}>
              <form
                action="https://formsubmit.co/gmoganraj05@gmail.com"
                method="POST"
                className="space-y-5"
              >
                <input type="hidden" name="_subject" value="New portfolio contact message" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" value="/thanks.html" />
                <FormField
                  label="Name"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                />
                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                />
                <FormField
                  label="Message"
                  name="message"
                  multiline
                  placeholder="Tell me about your project or opportunity..."
                />

                <motion.button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#22d3ee,#3b82f6)] px-6 py-4 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(34,211,238,0.18)]"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <Send size={16} />
                  Send Message
                </motion.button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

function FormField({
  label,
  name,
  placeholder,
  multiline = false,
  type = "text",
  autoComplete,
}) {
  const baseClass =
    "w-full rounded-2xl border border-white/10 bg-[#09111b] px-4 py-3.5 text-sm text-white outline-none transition focus:border-cyan-300/45 focus:bg-[#0b1521] placeholder:text-zinc-500";

  return (
    <label className="block">
      <span className="mb-2.5 block text-sm font-medium text-zinc-300">{label}</span>
      {multiline ? (
        <textarea
          name={name}
          rows={6}
          required
          className={`${baseClass} resize-none`}
          placeholder={placeholder}
        />
      ) : (
        <input
          name={name}
          type={type}
          required
          autoComplete={autoComplete}
          className={baseClass}
          placeholder={placeholder}
        />
      )}
    </label>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/8 py-10">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#22d3ee,#8b5cf6)] text-sm font-black text-white">
              M
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Mogan Raj</div>
              <div className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                Designed and developed with care
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 bg-white/[0.05] p-3 text-zinc-300 transition hover:text-white">
              <Github size={16} />
            </a>
            <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 bg-white/[0.05] p-3 text-zinc-300 transition hover:text-white">
              <Linkedin size={16} />
            </a>
            <a href={`mailto:${profileData.email}`} className="rounded-full border border-white/10 bg-white/[0.05] p-3 text-zinc-300 transition hover:text-white">
              <Mail size={16} />
            </a>
          </div>

          <p className="text-sm leading-7 text-zinc-500">
            Built with React, Tailwind CSS, and Framer Motion.
            <br />
            Deployed for a fast and modern portfolio experience.
          </p>
        </div>
      </Container>
    </footer>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 420);
    window.addEventListener("scroll", toggle);
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-[#09111b]/90 text-white shadow-[0_20px_45px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronDown size={18} className="rotate-180" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050810] text-white">
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CertificationSection />
        <GitHubSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
