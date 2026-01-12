import Image from "next/image";
import Link from "next/link";
import { 
  MapPin, 
  Mail, 
  Linkedin, 
  Github, 
  Globe, 
  ExternalLink, 
  Briefcase, 
  GraduationCap, 
  Terminal,
  Layers,
  Sparkles,
  Phone,
  Instagram
} from "lucide-react";

export default function CreativeCV() {
  return (
    <main className="min-h-screen bg-slate-200 flex items-center justify-center p-4 md:p-8 font-sans text-slate-800">
      
      <div className="max-w-6xl w-full bg-white shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-[350px_1fr] items-stretch">
        
        {/* === SIDEBAR (DARK MODE) === */}
        <aside className="bg-slate-900 text-slate-300 p-8 flex flex-col gap-10 relative">
          
          {/* Dekorasi Background - Static Gradient */}
          <div className="absolute top-0 left-0 w-full h-96 bg-linear-to-b from-blue-900/20 to-transparent pointer-events-none" />
          
          {/* 1. PROFILE HEADER */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-44 h-44 rounded-full border-4 border-slate-700 shadow-xl mb-6 relative overflow-hidden">
              <Image 
                src="/itsme.png"
                alt="Muhammad Fikri Alfarizi"
                fill
                className="object-cover"
              />
            </div>
            
            <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
              Muhammad <br/> Fikri Alfarizi
            </h1>
            <div className="px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-md shadow-blue-900/50">
              Full Stack Developer
            </div>

            {/* Contact Compact */}
            <div className="w-full flex flex-col gap-3 text-sm">
               <ContactRow icon={<Mail size={16}/>} text="fikrialfarizi248@gmail.com" />
               <ContactRow icon={<Phone size={16}/>} text="+62 895 3799 14441" />
               <ContactRow icon={<Globe size={16}/>} text="fikri-portfolio.vercel.app" highlighted />
               <div className="flex items-center justify-center gap-2 text-slate-500 mt-2 text-xs">
                  <MapPin size={12}/> Tangerang, Indonesia
               </div>
            </div>
          </div>

          {/* 2. SKILLS (Core & Tools) */}
          <div className="relative z-10">
            <SidebarTitle icon={<Terminal size={16} />} title="Tech Stack" />
            
            <div className="space-y-4">
               <div>
                  <p className="text-xs text-slate-500 font-bold mb-2 uppercase">Core Expertise</p>
                  <div className="flex flex-wrap gap-2">
                    {['TypeScript', 'Next.js 14', 'Node.js', 'PostgreSQL', 'Prisma'].map(s => <Badge key={s} text={s} active />)}
                  </div>
               </div>
               <div>
                  <p className="text-xs text-slate-500 font-bold mb-2 uppercase">Tools & Environment</p>
                  <div className="flex flex-wrap gap-2">
                    {['Gemini AI', 'Tailwind', 'Git', 'Supabase', 'Midtrans', 'Figma'].map(s => <Badge key={s} text={s} />)}
                  </div>
               </div>
            </div>
          </div>

          {/* 3. LANGUAGES & INTERESTS */}
          <div className="relative z-10">
             <SidebarTitle icon={<Sparkles size={16} />} title="Personal" />
             <div className="text-sm space-y-3 text-slate-400">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span>English</span>
                  <span className="text-white font-medium">Professional</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span>Arabic</span>
                  <span className="text-white font-medium">Passive / Reading</span>
                </div>
                <div className="pt-1 text-xs leading-relaxed">
                   <span className="text-blue-400 font-bold">Interests:</span> Middle East Tech Ecosystem, AI Implementation, System Architecture.
                </div>
             </div>
          </div>

          {/* 4. SOCIAL MEDIA */}
            <div className="w-full flex flex-col gap-3 text-sm">
                <h1 className="text-white font-bold text-sm border-b border-slate-800 pb-2">Social Media</h1>
               <ContactRow icon={<Github size={16}/>} text="github.com/Alparijiii" />
               <ContactRow icon={<Linkedin size={16}/>} text="in/mfikrialfarizi" />
               <ContactRow icon={<Instagram size={16}/>} text="instagram.com/_alparijii" />
            </div>

          {/* 5. EDUCATION */}
          <div className="mt-0 bg-slate-800/50 p-5 rounded-2xl border border-slate-700/50">
             <div className="flex items-center gap-2 mb-3 text-slate-400">
                <GraduationCap size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">Education</span>
             </div>
             
             <div className="mb-4">
                <h4 className="text-white font-bold text-sm">Universitas Terbuka</h4>
                <p className="text-xs text-slate-400">Bachelor of Information Systems</p>
                <div className="mt-1 flex justify-between items-center text-[10px] text-blue-400 uppercase font-bold">
                   <span>2023 - 2027 (Exp)</span>
                   <span>Online</span>
                </div>
             </div>

             <div className="pt-3 border-t border-slate-700">
                <h4 className="text-white font-bold text-sm">DumbWays Bootcamp</h4>
                <p className="text-xs text-slate-400">Full Stack Development</p>
                <div className="mt-1 flex justify-between items-center text-[10px] text-blue-400 font-bold">
                   <span>Nov 2025</span>
                   <span>INTENSIVE</span>
                </div>
             </div>
          </div>

        </aside>


        {/* === MAIN CONTENT (LIGHT MODE) === */}
        <main className="p-10 md:p-14 bg-white flex flex-col gap-12">
          
          {/* SUMMARY */}
          <section>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Building <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500">Scalable Solutions</span> <br/>
              for Real World Problems.
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg max-w-2xl">
              Full Stack Developer focusing on operational efficiency and AI integration. 
              Combining manufacturing discipline with the flexibility of the <strong className="text-slate-900">Next.js Ecosystem</strong> to create reliable applications.
            </p>
          </section>

          {/* PROJECTS */}
          <section className="">
            <SectionTitle icon={<Layers size={20} />} title="Featured Projects" />
            
            <div className="grid grid-cols-1 gap-8">
              
              {/* Project 1 */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-500">
                <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Rumah Trubus</h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">SME Order Management</p>
                    </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Transforming SME manual records into a centralized digital system. Significantly reduced order <i>human-errors</i> using strict data validation.
                </p>
                <TechStack list={['TypeScript', 'Next.js', 'Supabase']} />
              </div>

              {/* Project 2 - Dark Card */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-500">
                 <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        Maem <span className="bg-blue-600 text-[10px] px-2 py-0.5 rounded text-white">AI Powered</span>
                      </h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Meal Planner App</p>
                    </div>
                    <div className="flex gap-2">
                    </div>
                </div>
                <p className="text-sm leading-relaxed mb-4 text-slate-400">
                  Integrating <b>Gemini AI</b> for personalized menu recommendations. Focusing on <i>Prompt Engineering</i> to generate consistent JSON output.
                </p>
                <TechStack list={['TypeScript', 'Next.js', 'Gemini API']} />
              </div>

               {/* Project 3 */}
               <div className="bg-white rounded-2xl p-6 border border-slate-500">
                <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">FoodS</h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Inventory Mobile App</p>
                    </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Expiration tracking mobile application with automated notifications. Custom Express.js backend for real-time synchronization.
                </p>
                <TechStack list={['TypeScript', 'React Native', 'Expo', 'Express.js', 'PostgreSQL', 'Prisma']} />
              </div>

            </div>
          </section>

          {/* EXPERIENCE */}
          <section>
            <SectionTitle icon={<Briefcase size={20} />} title="Professional History" />
            <div className="space-y-6">
              
              <div className="flex gap-4">
                 <div className="mt-1.5 min-w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_0_4px_rgba(37,99,235,0.2)]"></div>
                 <div>
                    <h4 className="text-lg font-bold text-slate-900">Full Stack Developer Trainee</h4>
                    <div className="text-sm font-semibold text-blue-600 mb-2">PT DumbWays Indonesia • <span className="text-slate-400 font-normal">Dec 2025</span></div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                       Building modular frontend architecture and secure backend APIs. Active collaboration using Gitflow.
                    </p>
                 </div>
              </div>

              <div className="flex gap-4">
                 <div className="mt-1.5 min-w-3 h-3 rounded-full bg-slate-300"></div>
                 <div>
                    <h4 className="text-lg font-bold text-slate-900">Production Operator</h4>
                    <div className="text-sm font-semibold text-slate-500 mb-2">PT Acryl Textile Mills • <span className="text-slate-400 font-normal">March 2024 - Oct 2025</span></div>
                    <p className="text-sm text-slate-500 leading-relaxed">
                       Maintaining quality standards in a high-pressure environment. Training detail-oriented mindset now applied in code debugging.
                    </p>
                 </div>
              </div>
              
              <div className="flex gap-4">
                 <div className="mt-1.5 min-w-3 h-3 rounded-full bg-slate-300"></div>
                 <div>
                    <h4 className="text-lg font-bold text-slate-900">Operations Staff</h4>
                    <div className="text-sm font-semibold text-slate-500 mb-2">CV Primatama Jaya • <span className="text-slate-400 font-normal">Jan 2023 - March 2024</span></div>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Managed inventory records for incoming and outgoing stock.
                      Supported daily retail operations to ensure smooth business processes.
                    </p>
                 </div>
              </div>

            </div>
          </section>

        </main>
      </div>
    </main>
  );
}

// === COMPONENTS (STATIC STYLE) ===

function ContactRow({ icon, text, highlighted }: any) {
   return (
      <div className={`
         flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold
         ${highlighted 
            ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' 
            : 'bg-slate-800 text-slate-300'}
      `}>
         {icon} <span>{text}</span>
      </div>
   )
}

function SidebarTitle({ icon, title }: any) {
   return (
      <h3 className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">
         {icon} {title}
      </h3>
   )
}

function Badge({ text, active }: any) {
  return (
    <span className={`
      px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider
      ${active 
        ? 'bg-blue-900/30 text-blue-300 border border-blue-800' 
        : 'bg-slate-800 text-slate-500 border border-slate-700'}
    `}>
      {text}
    </span>
  )
}

function SectionTitle({ icon, title }: any) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">{icon}</div>
      <h3 className="text-lg font-bold uppercase tracking-widest text-slate-900">{title}</h3>
    </div>
  )
}

function TechStack({ list, dark }: any) {
   return (
      <div className="flex flex-wrap gap-2">
         {list.map((item: string) => (
            <span key={item} className={`
               px-2 py-1 rounded text-[10px] font-bold uppercase
               ${dark 
                  ? 'bg-slate-800 text-slate-400' 
                  : 'bg-slate-100 text-slate-500 border border-slate-200'}
            `}>
               {item}
            </span>
         ))}
      </div>
   )
}

function LinkIcon({ href, isGithub, dark }: any) {
   return (
      <Link href={href} target="_blank" className={`
         p-2 rounded-lg
         ${dark 
            ? 'bg-slate-800 text-white' 
            : 'bg-slate-100 text-slate-400'}
      `}>
         {isGithub ? <Github size={18}/> : <ExternalLink size={18}/>}
      </Link>
   )
}