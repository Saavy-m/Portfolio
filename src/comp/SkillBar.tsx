import React from 'react';
import { motion } from 'framer-motion';

interface SkillGroup {
  title: string;
  accent: string;
  skills: string[];
}

interface SystemNode {
  label: string;
  value: string;
  accent: string;
}

const systemNodes: SystemNode[] = [
  { label: 'Frontend', value: 'React / Next / Vue', accent: 'from-cyan-400 to-blue-500' },
  { label: 'Backend', value: 'Node / Nest / Express', accent: 'from-amber-300 to-orange-500' },
  { label: 'AI + Automation', value: 'RAG / Voice AI / CRM', accent: 'from-fuchsia-400 to-rose-500' },
  { label: 'Cloud', value: 'Docker / AWS / Queues', accent: 'from-emerald-300 to-teal-500' },
];

const skillGroups: SkillGroup[] = [
  {
    title: 'Languages + Data',
    accent: 'from-cyan-400 to-blue-500',
    skills: ['JavaScript', 'TypeScript', 'Python', 'C++', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Frontend',
    accent: 'from-emerald-300 to-teal-500',
    skills: ['ReactJS', 'NextJS', 'VueJS', 'HTML', 'CSS', 'ShadCN UI', 'TailwindCSS', 'Redux', 'Zustand', 'TanStack', 'Figma', 'Flutter', 'Dart'],
  },
  {
    title: 'Backend + Realtime',
    accent: 'from-amber-300 to-orange-500',
    skills: ['NodeJS', 'ExpressJS', 'NestJS', 'REST APIs', 'GraphQL', 'tRPC', 'OAuth', 'WebSockets', 'Socket.io', 'WebRTC', 'Temporal', 'Gevent'],
  },
  {
    title: 'Infrastructure + AI',
    accent: 'from-fuchsia-400 to-rose-500',
    skills: ['Docker', 'Git', 'GitHub', 'Redis', 'Kafka', 'Load Balancers', 'AWS S3', 'AWS SQS', 'Lambda', 'OpenSearch', 'Supabase', 'RAG', 'Voice AI Agents', 'CRM Automation', 'Web3', 'Blockchain'],
  },
];

const primaryStack = ['TypeScript', 'ReactJS', 'NextJS', 'NodeJS', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'AWS SQS', 'RAG'];

const SkillsCarousel: React.FC = () => {
  return (
    <section className="w-full bg-stone-950 px-4 py-14 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-left">
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400 font-semibold">Stack</p>
          <h1 className="text-3xl text-blue-400 font-semibold font-Madimi mt-3">Engineering Skills</h1>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          className="relative min-h-[520px] overflow-hidden rounded-lg border border-white/10 bg-slate-950 p-6 text-white shadow-2xl shadow-black/30"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.55 } }}
          viewport={{ once: true }}
        >
          <div className="absolute left-1/2 top-12 h-72 w-72 -translate-x-1/2 rounded-full border border-white/10"></div>
          <div className="absolute left-1/2 top-24 h-48 w-48 -translate-x-1/2 rounded-full border border-white/10"></div>
          <div className="absolute right-0 top-0 h-48 w-48 bg-cyan-400/20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 h-56 w-56 bg-amber-300/20 blur-3xl"></div>

          <div className="relative flex min-h-[472px] flex-col">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-lime-200">Product Systems</p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-white md:text-5xl">Full-stack execution map</h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {systemNodes.map((node, index) => (
                <motion.div
                  key={node.label}
                  className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.08] p-4 backdrop-blur"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: index * 0.08 } }}
                  viewport={{ once: true }}
                >
                  <div className={`mb-4 h-1 w-14 rounded-full bg-gradient-to-r ${node.accent}`}></div>
                  <p className="text-sm font-bold text-white">{node.label}</p>
                  <p className="mt-2 text-sm text-slate-300">{node.value}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto pt-8">
              <div className="flex flex-wrap gap-2">
                {primaryStack.map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 bg-white px-3 py-2 text-sm font-bold text-slate-950">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-4">
          {skillGroups.map((group, index) => (
            <motion.article
              key={group.title}
              className="relative overflow-hidden rounded-lg border border-white/10 bg-stone-50 p-5 shadow-xl shadow-black/10"
              initial={{ opacity: 0, x: 42 }}
              whileInView={{ opacity: 1, x: 0, transition: { duration: 0.45, delay: index * 0.06 } }}
              viewport={{ once: true }}
            >
              <div className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${group.accent}`}></div>
              <div className="flex items-center gap-4 pl-3">
                <h3 className="text-2xl font-black text-slate-950">{group.title}</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2 pl-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-950"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsCarousel;