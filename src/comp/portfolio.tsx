import React from 'react'
import { motion } from 'framer-motion';
import img from '../assets/imgage.png'
import RedoAnimText from "./text";
import pattern from '../assets/hero_pattern.jpg'
import round from '../assets/rounded_border.png'
import aboutme from '../assets/man-analysis-business-accounting-laptop-45719380.webp'
import SkillsCarousel from './SkillBar'
import Footer from './Footer';
import ProjectTile from './projects'
import CalendlyWidget from './CalendlyEmbed';

const githubUrl = 'https://github.com/Saavy-m';
const linkedinUrl = 'https://www.linkedin.com/in/satyam-shukla-28a417283/';

const profileHighlights = [
  'SaaS and AI product development',
  'Backend architecture and automation workflows',
  'Real-time systems, APIs, and DevOps delivery',
];

const workExperiences = [
  {
    role: 'Full Stack Developer',
    company: 'Voone AI',
    location: 'Barcelona, Spain | Remote',
    period: 'Jan 2026 - Present',
    signal: 'Voice AI, CRM automation, SaaS delivery',
    bullets: [
      'Built and scaled SaaS products with a focus on backend architecture, automation workflows, and AI-powered applications.',
      'Created Voice AI agents for marketing campaigns and integrated CRM workflows across HubSpot, GHL, and related tools.',
      'Worked across frontend, backend, and DevOps workflows to deliver production-ready features.',
    ],
  },
  {
    role: 'Full Stack Engineer',
    company: 'Aizen Automation',
    location: 'Warsaw, Poland | Remote',
    period: 'Apr 2025 - Jan 2026',
    signal: 'Client platforms, document systems, DevOps',
    bullets: [
      'Developed client projects including Shortfrm.ai for content creators and K&B Lawfirm, a document-heavy platform managing over 400k files.',
      'Contributed to OutSpark, the company SaaS product, with backend and DevOps work focused on scalability and robustness.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Talentloom Learning',
    location: 'India | Remote',
    period: 'Dec 2024 - Apr 2025',
    signal: 'React delivery, WebSocket migration',
    bullets: [
      'Converted Figma designs into a React frontend and migrated polling-based systems to WebSockets to reduce server calls.',
      'Assisted with budget preparation, monthly reporting, and workflow documentation.',
    ],
  },
  {
    role: 'AI Engineer Intern',
    company: 'Orbyte AI',
    location: 'West Bengal, India | Remote',
    period: 'Sept 2024 - Dec 2024',
    signal: 'AI product integrations',
    bullets: [
      'Integrated frontend web applications with backend AI systems across product enhancement work.',
      'Supported product improvements for PactPro, OfizzPro, and InsightPro.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Ballerine',
    location: 'New York, USA | Remote',
    period: 'Sept 2024 - Dec 2024',
    signal: 'Back-office systems, SendGrid, analytics APIs',
    bullets: [
      'Developed an admin panel for the back office with user-specific information and analytics.',
      'Built integrated backend email support using SendGrid and implemented statistics APIs for Ballerine BackOffice V2.',
    ],
  },
];

const portfolio: React.FC = () => {

  return (
    <div className='overflow-x-hidden'>
    <div id='Home' className='h-full w-full flex-col justify-center items-center '>
      <div className='flex justify-center items-center min-h-screen w-full overflow-hidden bg-cover bg-center ' style={{ backgroundImage: `url(${pattern})` }}>

        <div className='flex flex-col h-max w-full md:flex-col lg:flex-row justify-center items-center md:mt-[8%] lg:mt-[8%]'>

          <div className='flex-col justify-center flex md:w-1/2 items-center text-left mt-28 md:mt-0 lg:mt-0'>
            <h1 className='text-2xl md:text-4xl font-bold text-white flex text-left '>Hi , I'm </h1>
            <h1 className='text-4xl md:text-7xl font-Pacifico text-blue-500 mt-2 '>Satyam Shukla</h1>
            <h2 className='text-2xl md:text-4xl mt-8 font-extralight font-Madimi text-white'>a <RedoAnimText /></h2>

            <p className='hidden md:flex mt-16 text-white font-serif w-[70%] text-center'>Full Stack Engineer building scalable SaaS products, AI workflows, real-time systems, and production-ready web platforms.
            </p>
            <div className='mt-16 text-white font-serif w-[80%] flex flex-col md:flex-row justify-center gap-4 items-center'>
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => { window.location.href = '#contact'; }} className='w-32 h-12 bg-blue-700 rounded-lg mt-2 p-2 '>Hire Me</motion.button>
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => { window.open('/Satyam%202026.pdf', '_blank'); }} className='w-36 h-12 border border-blue-500 rounded-lg mt-2 p-2 text-blue-100'>Resume</motion.button>
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => { window.location.href = '#projects'; }}  className='w-56 h-12 mt-2 p-2 text-md md:text-lg text-blue-500'>View Portfolio</motion.button>
            </div>
            <div className='mt-6 flex flex-col md:flex-row gap-3 w-[80%] justify-center items-center'>
              <motion.a whileTap={{ scale: 0.92 }} href={githubUrl} target='_blank' rel='noreferrer' className='w-48 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-center text-sm font-bold text-white shadow-lg shadow-black/20 hover:border-blue-400 hover:bg-blue-700/40'>GitHub @Saavy-m</motion.a>
              <motion.a whileTap={{ scale: 0.92 }} href={linkedinUrl} target='_blank' rel='noreferrer' className='w-48 rounded-lg border border-blue-400/50 bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-950/30 hover:bg-blue-700'>LinkedIn Profile</motion.a>
            </div>
          </div>

          <div className='md:w-1/2 flex flex-col items-center mt-10 md:mt-0'>

            <div className='absolute mt-20 h-[80%] ml-52 md:ml-80'>
              <div className=''>
                <div className='bg-gray-200 text-blue-500 md:h-24 md:w-40 h-14 w-28 md:text-xl text-md rounded-lg p-1 flex flex-row'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="mt-2 lucide lucide-plus"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                  <p className='ml-2 text-sm md:text-xl mt-2 text-black font-Madimi'>Designer & Developer</p>
                </div>
                <div className='bg-gray-200 text-blue-500 md:h-24 md:w-40 h-14 w-28 md:text-xl text-md rounded-lg p-1 mt-3 flex flex-row'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="mt-2 lucide lucide-plus"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                  <p className='ml-2 text-sm md:text-xl mt-2 text-black font-Madimi'>Team Oriented</p>
                </div>
                <div className='bg-gray-200 text-blue-500 md:h-24 md:w-40 h-14 w-28 md:text-xl text-md rounded-lg p-1 mt-3 flex flex-row'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="mt-2 lucide lucide-plus"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                  <p className='ml-2 text-sm md:text-xl mt-2 text-black font-Madimi'>Problem Solver</p>
                </div>
              </div>
            </div>
            <img src={round} alt="round" className='md:mr-32 md:ml-0 ml-12 md:mt-0 mt-6 absolute h-[250px] w-[180px] md:h-[550px] md:w-[350px]' />
            <img src={img} alt="Image" className='mr-32 rounded-full mt-10 border-4 border-black shadow-lg h-[250px] w-[180px] md:h-[450px] md:w-[350px] ml-20' />

          </div>
        </div>

        <CalendlyWidget />

        <div className='hidden md:flex fixed right-2 h-40 w-10 rounded-full bg-slate-200 shadow-white shadow-md flex-col justify-center items-center p-2 mr-4'>
          <svg onClick={() => { window.location.href = githubUrl; }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="hover:cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y+1 hover:scale-105 mt-1 p-0.5 lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
          <svg onClick={() => { window.location.href = 'https://www.instagram.com/satyam_135/'; }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="hover:cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y+1 hover:scale-105 mt-1 p-0.5 lucide lucide-at-sign"><circle cx="12" cy="12" r="4" /><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" /></svg>
          <svg onClick={() => { window.location.href = githubUrl; }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="hover:cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y+1 hover:scale-105 mt-1 p-0.5 lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
          <svg onClick={() => { window.location.href = linkedinUrl; }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="hover:cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y+1 hover:scale-105 mt-1 p-0.5 lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
        </div>

      </div>
      <section id="about"  className='flex flex-col w-full md:flex-row justify-evenly items-center mt-24'>
        <div className='flex items-center md:w-1/2'>
          <motion.img
            src={aboutme}
            alt="AboutMe"
            className='h-4/5 w-4/5 rounded-lg ml-10'
            initial={{
              opacity: 0,
              x: -100 
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              transition: {
                duration: 1 
              }
            }}
            viewport={{ once: true }} 
          />
        </div>
        <motion.div
          className='md:w-1/2 flex flex-col justify-start items-center'
          initial={{
            opacity: 0,
            x: 100
          }}
          whileInView={{
            opacity: 1,
            x: 0, 
            transition: {
              duration: 1
            }
          }}
          viewport={{ once: true }} 
        >
          <h1 className='text-2xl text-blue-500 font-semibold font-Madimi mb-4 mt-6'>Full Stack Engineer with product ownership</h1>
          <p className='w-2/3 text-xl mt-6 text-gray-600 font-serif'>I build production-ready web products across frontend, backend, AI integrations, and cloud workflows. My recent work focuses on SaaS platforms, Voice AI agents, CRM automation, real-time systems, REST APIs, and scalable backend architecture.</p>
          <p className='w-2/3 text-lg mt-4 text-gray-600 font-serif'>I am strongest where product thinking meets engineering execution: taking a feature from design, through system design and implementation, into a reliable deployment that teams and customers can use.</p>
          <div className='w-2/3 mt-8 grid grid-cols-1 md:grid-cols-3 gap-3'>
            {profileHighlights.map((highlight) => (
              <div key={highlight} className='rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm'>
                {highlight}
              </div>
            ))}
          </div>
          <div className='mt-10 grid md:grid-cols-2 grid-cols-1 gap-6 md:ml-2'>
            <div className='flex flex-col'><h1 className='text-lg font-bold font-sans'>NAME</h1><p className='font-serif font-thin text-md text-gray-600'>Satyam Shukla</p></div>
            <div className='flex flex-col md:ml-20'><h1 className='text-lg font-bold font-sans'>ROLE</h1><p className='font-serif font-thin text-md text-gray-600'>Full Stack Engineer</p></div>
            <div className='flex flex-col'><h1 className='text-lg font-bold font-sans'>EMAIL</h1><p className='font-serif font-thin text-md text-gray-600'>satyamofficial4916@gmail.com</p></div>
            <div className='flex flex-col md:ml-20'><h1 className='text-lg font-bold font-sans'>FOCUS</h1><p className='font-serif font-thin text-md text-gray-600'>SaaS, AI, Backend, DevOps</p></div>
          </div>
        </motion.div>
      </section>

      <section id='experience' className='w-full scroll-mt-28 flex flex-col justify-center items-center mt-24 bg-gradient-to-b from-white via-blue-50 to-white py-20'>
        <div className='w-[88%] max-w-6xl'>
          <div className='mb-12 flex flex-col gap-4 text-left'>
            <p className='text-sm uppercase tracking-[0.25em] text-slate-500 font-semibold'>Experience</p>
            <h1 className='text-3xl md:text-5xl text-blue-500 font-semibold font-Madimi'>Work Experience</h1>
            <p className='max-w-3xl text-lg text-slate-600 font-serif'>Remote full-stack work across SaaS products, AI workflows, backend systems, real-time features, and production deployments.</p>
          </div>

          <div className='grid gap-6'>
              {workExperiences.map((experience, index) => (
                <motion.article
                  key={`${experience.company}-${experience.period}`}
                  className='overflow-hidden rounded-lg border border-blue-100 bg-white shadow-xl shadow-blue-100/70'
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0, transition: { duration: 0.55 } }}
                  viewport={{ once: true }}
                >
                  <div className='grid md:grid-cols-[260px_1fr]'>
                    <div className='relative flex flex-col justify-between bg-blue-700 p-6 text-white'>
                      <span className='absolute right-5 top-4 text-6xl font-black text-white/10'>0{index + 1}</span>
                      <div>
                        <p className='text-sm font-bold uppercase tracking-[0.2em] text-blue-100'>{experience.period}</p>
                        <h2 className='mt-6 text-2xl font-bold leading-tight'>{experience.role}</h2>
                      </div>
                      <div className='mt-10'>
                        <p className='text-xl font-semibold'>{experience.company}</p>
                        <p className='mt-2 text-sm text-blue-100'>{experience.location}</p>
                      </div>
                    </div>
                    <div className='p-6 md:p-8'>
                      <div className='mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between'>
                        <span className='w-max rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700'>{experience.signal}</span>
                        <span className='hidden md:block h-px flex-1 bg-blue-100'></span>
                      </div>
                      <div className='grid gap-3 md:grid-cols-3'>
                        {experience.bullets.map((bullet) => (
                          <div key={bullet} className='flex gap-3 rounded-md border border-slate-100 bg-slate-50 p-4 text-sm leading-6 text-slate-700'>
                            <span className='mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-500'></span>
                            <p>{bullet}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
          </div>
        </div>
      </section>

      <div id='skills' className='w-full scroll-mt-28 flex flex-col md:flex-col justify-evenly items-center mt-24'>
        <SkillsCarousel />
      </div>
      <div id ='projects' className='mt-24 flex flex-col justify-center items-center'>
        <h1 className='text-3xl text-blue-500 font-semibold font-Madimi mb-8 mt-6'>Projects</h1>
      <ProjectTile/>

      </div>
      <section id="contact" className='flex flex-col justify-center items-center h-max w-max'>
        <h1 className='text-2xl text-white font-semibold font-Madimi mb-4 mt-6'>Get in touch </h1>
        <div className='bg-black w-full md:w-screen'>
        <Footer />
        </div>
      </section>
    </div>
    </div>
  )
}

export default portfolio

