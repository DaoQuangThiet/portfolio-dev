"use client";

import { motion } from 'framer-motion';
import { Bot, Code2, Cpu, Database, Palette, Server } from 'lucide-react';
import { profile, skills } from '@/lib/portfolio';

// Same order as `skills`
const skillIcons = [
    <Code2 key="frameworks" className="w-6 h-6 text-violet-400" />,
    <Palette key="ui" className="w-6 h-6 text-pink-400" />,
    <Database key="state" className="w-6 h-6 text-blue-400" />,
    <Server key="api" className="w-6 h-6 text-amber-400" />,
    <Cpu key="tools" className="w-6 h-6 text-emerald-400" />,
    <Bot key="ai" className="w-6 h-6 text-cyan-400" />,
];

const About = () => {
    return (
        <section id="about" aria-label={`About ${profile.name}`} className="py-20 bg-slate-900/30 relative">
            <div className="container mx-auto px-4 md:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
                    <p className="text-lg text-slate-400 leading-relaxed">
                        I am a <span className="text-violet-400 font-semibold">{profile.role}</span> with {profile.years} years of experience building web applications with React.js, Next.js, and TypeScript.
                        Currently at AirQuay Vina, I develop an <span className="text-pink-400">AI-powered marketplace</span> connecting clients with freelancers.
                        I care about front-end architecture, performance, and user experience, and I use AI tools in my daily work.
                        My next steps are expanding into full-stack development and growing into a <span className="text-violet-400">Tech Lead</span> role.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-slate-800/40 p-6 rounded-xl border border-slate-700/50 hover:border-violet-500/50 transition-colors group"
                        >
                            <div className="mb-4 bg-slate-900/50 w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                {skillIcons[index]}
                            </div>
                            <h3 className="text-xl font-semibold mb-4 text-slate-200">{skill.category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {skill.items.map((item, i) => (
                                    <span key={i} className="text-sm px-2 py-1 bg-slate-700/50 text-slate-300 rounded hover:text-white transition-colors">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;

