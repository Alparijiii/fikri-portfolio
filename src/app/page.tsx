"use client";

import React, { useState, useEffect } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { 
  ArrowUpRight,
  Sun, 
  Moon, 
  CheckCircle2,
  Briefcase,
  MapPin,
  Clock,
  Download,
  Mail, 
  Github, 
  Linkedin, 
  Instagram
} from "lucide-react";
import ProjectDialog from "../components/ProjectDialog";

// --- 1. UTILITIES & HOOKS ---

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function useJakartaTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { 
        timeZone: "Asia/Jakarta", 
        hour: "2-digit", 
        minute: "2-digit",
        hour12: false
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000 * 60);
    return () => clearInterval(interval);
  }, []);
  return time;
}

// --- 2. DATA (Content Engine) ---

const DATA = {
  en: {
    roleTitle: "Full-Stack Systems Engineer",
    roleDesc: (
      <>
        Engineering <span className="text-blue-500 font-medium">robust</span> digital solutions with a focus on data integrity. 
        Bridging the gap between complex backend logic and refined user experiences.
      </>
    ),
    meta: {
      location: "Jakarta, ID",
      exp: "2+ Yrs Exp",
      status: "Available"
    },
    sections: {
      stack: "01 / Technical DNA",
      stackSub: "CONTINUOUSLY EVOLVING STACK",
      work: "02 / Engineering Logs",
      workSub: "SELECTED CASE STUDIES (2023-2025)",
      philosophy: "03 / Philosophy"
    },
    philosophyBody: (
      <>
        I believe good code is often <span className="font-medium text-base">boring</span>. 
        Reliable systems work quietly, behave predictably, and are easy to reason about. 
        Clean UI means nothing without solid data logic underneath. 
        I focus on building systems that stay understandable long after the first release.
      </>
    ),
    actions: {
      email: "Email Me",
      resume: "Resume",
      touch: "Get in touch",
      download: "Download CV"
    },
    projects: [
      {
        title: "Rumah Trubus",
        role: "Lead Full-Stack Engineer",
        desc: "E-catalog and order management system for a small business operating outside marketplaces. Designed to keep product data, pricing, and orders structured while maintaining manual checkout via chat.",
        tech: ["Next.js", "PostgreSQL", "Server Actions"],
        impact: "Reduced order handling errors",
        githubUrl: "https://github.com/Alparijiii/Rumah-Trubus",
        deployUrl: "https://rumah-trubus.vercel.app",
        imageUrl: "/rumah-trubus.png"
      },
      // {
      //   title: "Circle App",
      //   role: "Backend-Focused Full-Stack Engineer",
      //   desc: "Social discussion platform inspired by Threads. Built with real-time updates, scalable API design, and state synchronization across clients.",
      //   tech: ["Express", "React", "PostgreSQL", "Redis"],
      //   impact: "Real-time feed & interaction",
      //   githubUrl: "",
      //   deployUrl: ""
      // },
      {
        title: "Maem",
        role: "Full-Stack Engineer",
        desc: "Weekly meal planning web app with AI-assisted recommendations to help users plan meals more efficiently.",
        tech: ["Next.js", "Gemini API"],
        impact: "Faster meal planning flow",
        githubUrl: "https://github.com/Alparijiii/maem",
        deployUrl: "https://maem.vercel.app",
        imageUrl: "/maem.png"
      },
      {
        title: "FoodS",
        role: "Mobile & Backend Engineer",
        desc: "Mobile app to track food expiry dates and notify users before items go bad. Focused on simple data input and reliable reminders.",
        tech: ["React Native", "Express", "PostgreSQL"],
        impact: "Reduced food waste risk",
        githubUrl: "https://github.com/Alparijiii/FoodS",
        deployUrl: "https://expo.dev/accounts/alparijii/projects/foods/builds/661fa110-032c-4f9e-9450-e32b94acf8e1",
        imageUrl: "/FoodS.png"
      }
    ]
  },
  id: {
    roleTitle: "Full-Stack Systems Engineer",
    roleDesc: (
      <>
        Merancang solusi digital yang <span className="text-blue-500 font-medium">tangguh</span> dengan fokus pada integritas data. 
        Menjembatani logika backend yang kompleks dengan pengalaman pengguna yang halus.
      </>
    ),
    meta: {
      location: "Jakarta, ID",
      exp: "2+ Thn Pengalaman",
      status: "Tersedia"
    },
    sections: {
      stack: "01 / DNA Teknis",
      stackSub: "TEKNOLOGI YANG DIGUNAKAN",
      work: "02 / Catatan Engineering",
      workSub: "STUDI KASUS PILIHAN (2023-2025)",
      philosophy: "03 / Filosofi"
    },
    philosophyBody: (
      <>
        Saya percaya kode yang baik itu seringkali <span className="font-medium text-base">membosankan</span>. 
        Sistem yang andal bekerja dalam diam, dapat diprediksi, dan mudah dipahami. 
        UI yang bersih tidak ada artinya tanpa logika data yang kuat di bawahnya. 
        Saya fokus membangun sistem yang tetap mudah dipahami jauh setelah rilis pertama.
      </>
    ),
    actions: {
      email: "Kirim Email",
      resume: "Unduh CV",
      touch: "Hubungi Saya",
      download: "Unduh CV"
    },
    projects: [
      {
        title: "Rumah Trubus",
        role: "Lead Full-Stack Engineer",
        desc: "Sistem manajemen pesanan dan e-katalog untuk bisnis UMKM. Dirancang untuk menjaga data produk dan pesanan tetap terstruktur sambil mempertahankan checkout manual via chat.",
        tech: ["Next.js", "PostgreSQL", "Server Actions"],
        impact: "Mengurangi error pesanan",
        githubUrl: "https://github.com/Alparijiii/Rumah-Trubus",
        deployUrl: "https://rumah-trubus.vercel.app",
        imageUrl: "/rumah-trubus.png"
      },
      // {
      //   title: "Circle App",
      //   role: "Backend-Focused Full-Stack Engineer",
      //   desc: "Platform diskusi sosial yang terinspirasi dari Threads. Dibangun dengan pembaruan real-time, desain API yang scalable, dan sinkronisasi state antar klien.",
      //   tech: ["Express", "React", "PostgreSQL", "Redis"],
      //   impact: "Interaksi Real-time",
      //   githubUrl: "",
      //   deployUrl: ""
      // },
      {
        title: "Maem",
        role: "Full-Stack Engineer",
        desc: "Aplikasi perencanaan makan mingguan dengan rekomendasi AI untuk membantu pengguna merencanakan makanan dengan lebih efisien.",
        tech: ["Next.js", "Gemini API"],
        impact: "Efisiensi perencanaan",
        githubUrl: "https://github.com/Alparijiii/maem",
        deployUrl: "https://maem.vercel.app",
        imageUrl: "/maem.png"
      },
      {
        title: "FoodS",
        role: "Mobile & Backend Engineer",
        desc: "Aplikasi mobile untuk melacak tanggal kedaluwarsa makanan. Fokus pada input data yang sederhana dan pengingat yang dapat diandalkan.",
        tech: ["React Native", "Express", "PostgreSQL"],
        impact: "Kurangi limbah makanan",
        githubUrl: "https://github.com/Alparijiii/FoodS",
        deployUrl: "https://expo.dev/accounts/alparijii/projects/foods/builds/661fa110-032c-4f9e-9450-e32b94acf8e1",
        imageUrl: "/FoodS.png"
      }
    ]
  }
};

const techStack = [
  { name: "JavaScript", slug: "javascript" },
  { name: "TypeScript", slug: "typescript" },
  { name: "PHP", slug: "php" },
  { name: "Dart", slug: "dart" },
  { name: "R Language", slug: "r" },

  { name: "Node.js", slug: "nodedotjs" },
  { name: "Express.js", slug: "express" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "React", slug: "react" },

  { name: "Expo", slug: "expo" },
  { name: "React Native", slug: "react" },
  { name: "Flutter", slug: "flutter" },

  { name: "Laravel", slug: "laravel" },

  { name: "Prisma", slug: "prisma" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Supabase", slug: "supabase" },
  { name: "MySQL", slug: "mysql" },
];


// --- 3. ATOMIC COMPONENTS ---

const Badge = ({ children, variant = "default", isDark }: { children: React.ReactNode, variant?: "default" | "outline" | "success", isDark: boolean }) => {
  const variants = {
    default: isDark ? "bg-neutral-800 text-neutral-300 border-transparent" : "bg-neutral-100 text-neutral-600 border-transparent",
    outline: isDark ? "border-neutral-700 text-neutral-400 bg-transparent" : "border-neutral-200 text-neutral-500 bg-transparent",
    success: isDark ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
  };

  return (
    <span className={cn("inline-flex items-center px-2 py-1 rounded text-[10px] font-mono font-medium border", variants[variant])}>
      {children}
    </span>
  );
};

const SectionHeader = ({ title, subtitle, isDark }: { title: string, subtitle?: string, isDark: boolean }) => (
  <div className={cn(
    "mb-8 flex items-baseline justify-between border-b pb-2",
    isDark ? "border-neutral-800" : "border-neutral-200"
  )}>
    <h2 className={cn(
      "text-sm font-mono uppercase tracking-widest flex items-center gap-2",
      isDark ? "text-neutral-400" : "text-neutral-500"
    )}>
      <span className={cn(
        "w-1.5 h-1.5 rounded-full",
        isDark ? "bg-neutral-600" : "bg-neutral-400"
      )}></span>
      {title}
    </h2>
    {subtitle && <span className="text-[10px] font-mono hidden sm:block text-neutral-400">{subtitle}</span>}
  </div>
);

const Toast = ({ message, visible, isDark }: { message: string; visible: boolean; isDark: boolean }) => (
  <div className={cn(
    "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 text-xs font-medium rounded-full shadow-lg transition-all duration-300 transform border",
    isDark 
      ? "bg-white text-black border-neutral-200" 
      : "bg-neutral-900 text-white border-neutral-800",
    visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
  )}>
    <div className="flex items-center gap-2">
      <CheckCircle2 size={14} className="text-emerald-500" />
      {message}
    </div>
  </div>
);

const ProjectRow = ({ 
  title, role, desc, tech, impact, onClick, isDark 
}: { 
  title: string, role: string, desc: string, tech: string[], impact: string, onClick?: () => void, isDark: boolean
}) => (
  <div 
    onClick={onClick}
    className={cn(
      "group block relative pl-4 border-l-2 border-transparent transition-all duration-300 py-6 md:py-8 cursor-pointer",
      "hover:border-blue-500/50 hover:bg-blue-500/2", // Aksen halus pas di-hover
      "dark:hover:border-neutral-600 dark:hover:bg-white/2"
    )}
  >
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 items-start">
      <div className="md:col-span-4">
        <h3 className={cn(
          "text-base font-bold tracking-tight transition-colors duration-300",
          isDark ? "text-neutral-100" : "text-neutral-950", // Dark: Putih Abu, Light: Hitam Pekat
          isDark ? "group-hover:text-blue-400" : "group-hover:text-blue-700" // Hover kontras
        )}>
          {title}
        </h3>
        <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mt-1.5">
          {role}
        </p>
      </div>
      
      {/* Col 2: Context & Tech */}
      <div className="md:col-span-5 space-y-3">
        <p className={cn(
          "text-sm leading-relaxed transition-colors",
          isDark ? "text-neutral-400" : "text-neutral-600"
        )}>
          {desc}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {tech.map(t => <Badge key={t} variant="outline" isDark={isDark}>{t}</Badge>)}
        </div>
      </div>

      {/* Col 3: Impact - Visual Feedback */}
      <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between h-full gap-4 md:gap-0">
        <Badge variant="success" isDark={isDark}>{impact}</Badge>
        <div className={cn(
          "transition-all duration-300 transform opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0",
          isDark ? "text-blue-400" : "text-blue-600"
        )}>
          <ArrowUpRight size={18} />
        </div>
      </div>
    </div>
  </div>
);

// --- 4. MAIN LAYOUT ---

export default function MasterpiecePortfolio() {
  const time = useJakartaTime();
  const [isDark, setIsDark] = useState(true);
  const [lang, setLang] = useState<"en" | "id">("en"); 
  const [toast, setToast] = useState(false);
  const [activeProject, setActiveProject] = useState<typeof DATA.en.projects[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const toggleTheme = () => setIsDark(!isDark);
  const toggleLang = () => setLang(prev => prev === "en" ? "id" : "en");
  
  const content = DATA[lang];

  const handleCopy = () => {
    navigator.clipboard.writeText("fikrialfarizi248@gmail.com"); 
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  const handleProjectClick = (project: typeof DATA.en.projects[0]) => {
    setActiveProject(project);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setTimeout(() => setActiveProject(null), 300);
  };

  return (
    <div className={cn(
      "min-h-screen font-sans transition-colors duration-500 selection:bg-blue-500/20 selection:text-blue-500",
      isDark ? "bg-[#050505] text-neutral-300" : "bg-[#F5F5F7] text-neutral-800"
    )}>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 lg:pt-24 pb-24">
        
        {/* --- LEFT SIDEBAR: FIXED --- */}
        <header className="lg:col-span-4 lg:sticky lg:top-24 lg:h-[calc(100vh-12rem)] flex flex-col justify-between">
          
          <div className="space-y-8">
            
            {/* HEADER TOP ROW: IDENTITY + COMPACT CONTROLS */}
            <div className="flex items-start justify-between">
              
              <div className="flex items-center gap-5">
                <div className={cn(
                  "relative shrink-0 h-24 w-24 rounded-full overflow-hidden border-2 transition-all duration-500",
                  isDark ? "border-neutral-800" : "border-neutral-200",
                  "grayscale hover:grayscale-0"
                )}>
                  <img 
                    src="/itsme.png" 
                    alt="Profile" 
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" 
                  />
                </div>
                
                <div className="flex flex-col justify-center gap-1">
                  <h2 className={cn(
                    "flex flex-col text-2xl font-bold tracking-tight leading-[0.9]", 
                    isDark ? "text-white" : "text-neutral-900"
                  )}>
                    <span className={isDark ? "text-neutral-400" : "text-neutral-500"}>Muhammad</span>
                    <span>Fikri Alfarizi</span>
                  </h2>
                  <div className="flex items-center gap-1.5 mt-1">
                    <MapPin size={12} className={isDark ? "text-neutral-500" : "text-neutral-400"} />
                    <span className={cn(
                      "text-[10px] font-mono uppercase tracking-widest", 
                      isDark ? "text-neutral-500" : "text-neutral-500"
                    )}>
                      {content.meta.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* COMPACT CONTROLS (Small & Tucked Top Right) */}
              <div className="flex flex-col sm:flex-row gap-2">
                 <button 
                  onClick={toggleLang} 
                  className={cn(
                    "h-8 w-8 flex items-center justify-center rounded-full border transition-all hover:scale-105 active:scale-95 text-[10px] font-mono font-bold",
                    isDark 
                      ? "border-neutral-800 bg-neutral-900/50 text-neutral-400 hover:text-white" 
                      : "border-neutral-200 bg-white text-neutral-600 hover:text-black"
                  )}
                  title="Switch Language"
                >
                  {lang === 'en' ? 'EN' : 'ID'}
                </button>

                <button 
                  onClick={toggleTheme} 
                  className={cn(
                    "h-8 w-8 flex items-center justify-center rounded-full border transition-all hover:scale-105 active:scale-95",
                    isDark 
                      ? "border-neutral-800 bg-neutral-900/50 text-neutral-400 hover:text-white" 
                      : "border-neutral-200 bg-white text-neutral-600 hover:text-black"
                  )}
                  title="Toggle Theme"
                >
                  {isDark ? <Sun size={14} /> : <Moon size={14} />}
                </button>
              </div>
            </div>

            {/* 3. CONTEXT (With Translation) */}
            <div className="space-y-4">
              <h1 className={cn("text-4xl lg:text-5xl font-bold tracking-tight", isDark ? "text-white" : "text-neutral-900")}>
                Full Stack <br />
                Systems Engineer.
              </h1>
              <p className={cn("text-base leading-relaxed max-w-sm", isDark ? "text-neutral-400" : "text-neutral-600")}>
                {content.roleDesc}
              </p>
            </div>

            {/* 4. META DATA: Clean & Balanced Row */}
            <div className={cn(
              "py-6 border-y border-dashed space-y-4",
              isDark ? "border-neutral-800" : "border-neutral-200"
            )}>
              {/* Baris Atas: Jam & Pengalaman */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock size={14} className="text-neutral-400" />
                  <span className="text-[11px] font-mono font-medium text-neutral-500">{time} WIB</span>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase size={14} className="text-neutral-400" />
                  <span className="text-[11px] font-mono font-medium text-neutral-500">{content.meta.exp}</span>
                </div>
              </div>

              {/* Baris Bawah: Status (Full Width Accent) */}
              <div className={cn(
                "flex items-center justify-center gap-3 py-2 rounded-lg border",
                isDark ? "bg-emerald-500/5 border-emerald-500/10" : "bg-emerald-50 border-emerald-100"
              )}>
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-500">
                  {content.meta.status}
                </span>
              </div>
            </div>
          </div>

          {/* 5. ACTIONS (Desktop) */}
          <div className="hidden lg:flex flex-col gap-3">
            <button onClick={handleCopy} className={cn(
              "flex items-center justify-between w-full px-5 py-4 rounded-xl font-medium transition-all group border shadow-sm",
              isDark 
                ? "bg-neutral-900 hover:bg-neutral-800 border-neutral-800 text-white" 
                : "bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-900"
            )}>
              <span className="flex items-center gap-3 text-sm"><Mail size={16}/> {content.actions.touch}</span>
              <span className="text-xs font-mono text-neutral-500 group-hover:text-neutral-400">CMD+C</span>
            </button>
            <a 
              href="/CV_Muhammad_Fikri.docx" // Path ke file lu di folder public
              download="CV_Muhammad_Fikri_Alfarizi.docx" // Nama file pas ke-download nanti
              className={cn(
                "flex items-center justify-between w-full px-5 py-4 rounded-xl font-medium transition-all group border",
                isDark 
                  ? "bg-transparent hover:bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white" 
                  : "bg-transparent hover:bg-white border-neutral-200 text-neutral-600 hover:text-black"
              )}
            >
              <span className="flex items-center gap-3 text-sm">
                <Download size={16}/> {content.actions.download}
              </span>
              <span className="text-xs font-mono text-neutral-500 group-hover:text-neutral-400">PDF</span>
            </a>
          </div>
        </header>

        {/* --- RIGHT CONTENT --- */}
        <main className="lg:col-span-8 space-y-24">

          {/* SECTION 2: TECH STACK */}
          <section id="stack" className=" overflow-hidden">
            <SectionHeader title={content.sections.stack} subtitle={content.sections.stackSub} isDark={isDark} />
            <div className="relative flex overflow-hidden group mt-6">
              <div className={cn("absolute inset-y-0 left-0 w-20 z-10 pointer-events-none bg-linear-to-r to-transparent", isDark ? "from-[#050505]" : "from-[#F5F5F7]")} />
              <div className={cn("absolute inset-y-0 right-0 w-20 z-10 pointer-events-none bg-linear-to-l to-transparent", isDark ? "from-[#050505]" : "from-[#F5F5F7]")} />

              <div className="flex animate-infinite-scroll whitespace-nowrap gap-4 py-4 pr-4 pause-on-hover">
                {[...techStack, ...techStack].map((t, idx) => (
                  <div 
                    key={idx} 
                    className={cn(
                      "flex items-center gap-3 px-5 py-2.5 rounded-full border transition-all duration-300 cursor-default",
                      isDark 
                        ? "bg-neutral-900/40 border-neutral-800/50 hover:border-neutral-600 hover:bg-neutral-800/80"
                        : "bg-white border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50 shadow-sm"
                    )}
                  >
                    <img 
                      src={`https://cdn.simpleicons.org/${t.slug}/${isDark ? 'white' : 'black'}`} 
                      className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" 
                      alt={t.name} 
                    />
                    <span className={cn(
                      "text-sm pr-5 font-medium tracking-tight transition-colors",
                      isDark ? "text-neutral-400 group-hover:text-neutral-100" : "text-neutral-600 group-hover:text-neutral-900"
                    )}>
                      {t.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
          
          {/* SECTION 1: WORK */}
          <section id="work">
            <SectionHeader title={content.sections.work} subtitle={content.sections.workSub} isDark={isDark} />
            <div className="space-y-0">
              {content.projects.map((project, idx) => (
                <ProjectRow 
                  key={idx}
                  title={project.title}
                  role={project.role}
                  desc={project.desc}
                  tech={project.tech}
                  impact={project.impact}
                  onClick={() => handleProjectClick(project)}
                  isDark={isDark}
                />
              ))}
            </div>
          </section>

          {/* SECTION 3: PHILOSOPHY */}
          <section>
            <SectionHeader title={content.sections.philosophy} isDark={isDark} />
            <div className="prose max-w-none">
              <p className={cn("text-base leading-relaxed", isDark ? "text-neutral-400" : "text-neutral-600")}>
                {content.philosophyBody}
              </p>
            </div>
          </section>

          {/* FOOTER */}
          <footer className={cn(
            "pt-12 border-t flex flex-col sm:flex-row justify-between items-center gap-6 text-xs font-mono",
            isDark ? "border-neutral-800 text-neutral-500" : "border-neutral-200 text-neutral-500"
          )}>
            <p>© 2026 Bre.Dev. All rights reserved.</p>
            
            <div className="flex items-center gap-6">
              {[
                { 
                  name: "GITHUB", 
                  icon: <Github size={14} />, 
                  href: "https://github.com/Alparijiii" 
                },
                { 
                  name: "LINKEDIN", 
                  icon: <Linkedin size={14} />, 
                  href: "https://www.linkedin.com/in/mfikrialfarizi" 
                },
                { 
                  name: "INSTAGRAM", 
                  icon: <Instagram size={14} />, 
                  href: "https://www.instagram.com/_alparijiii" 
                },
              ].map((social) => (
                <a 
                  key={social.name} 
                  href={social.href} 
                  target="_blank" // Biar buka di tab baru
                  rel="noopener noreferrer" // Security best practice
                  className={cn(
                    "flex items-center gap-2 transition-all duration-300 group",
                    isDark ? "hover:text-white" : "hover:text-black"
                  )}
                >
                  <span className="opacity-70 group-hover:opacity-100 transition-opacity">
                    {social.icon}
                  </span>
                  <span className="hidden sm:inline tracking-widest">
                    {social.name}
                  </span>
                </a>
              ))}
            </div>
          </footer>
        </main>
      </div>

      {/* MOBILE ACTIONS */}
      <div className="lg:hidden fixed bottom-6 left-6 right-6 z-50">
        <div className={cn(
          "flex items-center justify-between p-2 rounded-2xl shadow-xl border backdrop-blur-md",
          isDark ? "bg-neutral-900/90 border-neutral-800 text-white" : "bg-white/90 border-neutral-200 text-neutral-900"
        )}>
          <button onClick={handleCopy} className="flex-1 py-3 font-medium text-sm text-center active:scale-95 transition-transform">
            {content.actions.email}
          </button>
          <div className={cn("w-px h-6 mx-2", isDark ? "bg-neutral-700" : "bg-neutral-200")}></div>
          <button className="flex-1 py-3 font-medium text-sm text-center active:scale-95 transition-transform">
            {content.actions.resume}
          </button>
        </div>
      </div>

      <Toast message={lang === 'en' ? "Email copied to clipboard" : "Email disalin ke clipboard"} visible={toast} isDark={isDark} />
      
      <ProjectDialog 
        project={activeProject}
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        isDark={isDark}
      />
    </div>
  );
}