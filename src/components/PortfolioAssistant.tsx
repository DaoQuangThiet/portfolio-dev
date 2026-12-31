"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Bot, Sparkles, Minimize2, X } from 'lucide-react';
import { education, jobs, profile, projects, skills } from '@/lib/portfolio';

interface Message {
    id: string;
    type: 'bot' | 'user';
    text: string;
    timestamp: Date;
}

// ── Unique ID generator ────────────────────────────────────────────────────────
let msgIdCounter = 0;
const nextMsgId = () => (++msgIdCounter).toString();

// ── Inline markdown renderer ───────────────────────────────────────────────────
function renderMarkdown(text: string) {
    const parts: React.ReactNode[] = [];
    const regex = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)/g;
    let lastIndex = 0;
    let key = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push(text.slice(lastIndex, match.index));
        }
        if (match[1] !== undefined) {
            parts.push(<strong key={key++} className="font-semibold text-white">{match[1]}</strong>);
        } else if (match[2] !== undefined) {
            parts.push(<em key={key++}>{match[2]}</em>);
        } else if (match[3] !== undefined) {
            parts.push(
                <a key={key++} href={match[4]} target="_blank" rel="noopener noreferrer"
                   className="text-violet-400 underline hover:text-violet-300">
                    {match[3]}
                </a>
            );
        }
        lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
        parts.push(text.slice(lastIndex));
    }
    return parts;
}

// ── Response generator (outside component — uses only module-level data) ───────
function generateResponse(input: string): string {
    const lowerInput = input.toLowerCase();
    const mentions = (...words: string[]) => words.some(word => lowerInput.includes(word));

    // ── Greetings ──────────────────────────────────────────────────────
    if (lowerInput.match(/^(hi|hello|hey|greetings|howdy|sup|yo)[\s!?]*$/)) {
        return "Hello! Great to have you here. I can tell you about Thiết's work history, projects, or tech stack. What would you like to know?";
    }

    // ── Specific Company / Experience ──────────────────────────────────
    const job = jobs.find(j => mentions(...j.aliases));
    if (job) {
        return `At **${job.company}** as *${job.role}* (${job.period}): ${job.points.join(" ")}`;
    }

    // ── Specific Project ───────────────────────────────────────────────
    const project = projects.find(p => mentions(...p.aliases));
    if (project) {
        return `**${project.title}** (${project.period}): ${project.desc} Built using: ${project.tags.join(', ')}. Key highlights: ${project.fullDesc.join(" | ")}`;
    }

    // ── Identity ───────────────────────────────────────────────────────
    if (mentions('who are you', 'your name', 'about yourself', 'intro')) {
        return `I'm Thiết's Portfolio Assistant! I can help you explore his ${profile.years} years of professional experience, technical skills, projects, and education. Try asking: 'What is your tech stack?' or 'Tell me about the freelancer marketplace'.`;
    }

    // ── About / Bio ────────────────────────────────────────────────────
    if (mentions('about') && mentions('thiet', 'thiết', 'you')) {
        return `${profile.name} is a **${profile.role}** based in Hà Nội with ${profile.years} years of experience building web applications with React.js, Next.js, and TypeScript. He currently works at **${jobs[0].company}** on an AI-powered marketplace connecting clients with freelancers, and aims to grow into a Tech Lead role.`;
    }

    // ── Why Hire (before Contact, which also matches "hire") ───────────
    if (mentions('why hire', 'why should', 'strength', 'value', 'best at', 'why you')) {
        return `Thiết brings ${profile.years} years of hands-on **React.js, Next.js, and TypeScript** experience across marketplaces, e-commerce, and management systems. He has delivered products both in teams and on his own, including one for a Japanese customer, and uses AI tools in his daily work.`;
    }

    // ── Broad: Experience / Career ─────────────────────────────────────
    if (mentions('experience', 'history', 'career', 'work', 'job', 'background')) {
        const career = jobs.map(j => `**${j.role}** at ${j.company} (${j.period})`).join(' | ');
        return `Thiết has **${profile.years} years** of experience in frontend development: ${career}. Ask about any company to learn more!`;
    }

    // ── Broad: Projects ────────────────────────────────────────────────
    if (mentions('project', 'built', 'portfolio', 'case study')) {
        const list = projects.map((p, i) => `${i + 1}) **${p.title}**`).join(', ');
        return `Thiết has worked on ${projects.length} main projects: ${list}. Which one would you like to explore?`;
    }

    // ── Skills / Tech Stack ────────────────────────────────────────────
    if (mentions('skill', 'tech', 'stack', 'language', 'framework', 'tool')) {
        return `Thiết's tech stack: ${skills.map(s => `**${s.category}**: ${s.items.join(', ')}`).join(' | ')}`;
    }

    // ── Specific skill queries ─────────────────────────────────────────
    const skill = skills.flatMap(s => s.items).find(item => mentions(item.toLowerCase().replace('.js', '')));
    if (skill) {
        const usedIn = projects.filter(p => p.tags.includes(skill) || (skill === 'React.js' && p.tags.includes('Next.js'))).map(p => p.title);
        return `Yes, **${skill}** is part of Thiết's toolkit.${usedIn.length ? ` He used it in: ${usedIn.join(', ')}.` : ''}`;
    }

    // ── Education ──────────────────────────────────────────────────────
    if (mentions('education', 'degree', 'college', 'university', 'study', 'qualification')) {
        return `Thiết's education: ${education.map(e => `**${e.degree}** from ${e.school} (${e.year}). ${e.details} ${e.score}`).join(' | ')}`;
    }

    // ── Contact / Hire ─────────────────────────────────────────────────
    if (mentions('contact', 'email', 'hire', 'reach', 'call', 'phone', 'available')) {
        return `Thiết is open to new opportunities! Email: [${profile.email}](mailto:${profile.email}) | Phone: ${profile.phone} | [LinkedIn](${profile.linkedin})`;
    }

    // ── Resume / CV ────────────────────────────────────────────────────
    if (mentions('resume', 'cv', 'download')) {
        return `You can download Thiết's CV here: [Download CV](${profile.cv})`;
    }

    // ── Social Links ───────────────────────────────────────────────────
    if (mentions('github', 'linkedin', 'social', 'profile', 'website')) {
        return `Find Thiết online: [GitHub](${profile.github}) | [LinkedIn](${profile.linkedin}) | [Website](${profile.website})`;
    }

    // ── Default fallback ───────────────────────────────────────────────
    return "I'm still learning! Try asking about 'Experience', 'Projects', 'Tech Stack', 'Education', or something specific like 'Tell me about the dating app'.";
}

// ── Component ──────────────────────────────────────────────────────────────────

const PortfolioAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showGreeting, setShowGreeting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!isOpen) setShowGreeting(true);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isOpen) setShowGreeting(false);
    }, [isOpen]);

    const [messages, setMessages] = useState<Message[]>([
        {
            id: nextMsgId(),
            type: 'bot',
            text: "Hi there! I'm Thiết's Portfolio Assistant. Ask me about his React/Next.js skills, projects, or professional background!",
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
        };
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, isOpen]);

    const sendMessage = (text: string) => {
        if (!text.trim() || isTyping) return;

        setMessages(prev => [...prev, {
            id: nextMsgId(),
            type: 'user',
            text,
            timestamp: new Date()
        }]);
        setIsTyping(true);

        typingTimerRef.current = setTimeout(() => {
            setMessages(prev => [...prev, {
                id: nextMsgId(),
                type: 'bot',
                text: generateResponse(text),
                timestamp: new Date()
            }]);
            setIsTyping(false);
            typingTimerRef.current = null;
        }, 1000);
    };

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        sendMessage(inputValue);
        setInputValue('');
    };

    const quickAsks = ["Experience", "Projects", "Skills", "Education", "Contact"];

    return (
        <>
            {/* Greeting Bubble */}
            <AnimatePresence>
                {!isOpen && showGreeting && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed bottom-24 right-6 z-50 max-w-[280px]"
                    >
                        <div className="bg-slate-800 text-slate-200 px-4 py-3 rounded-2xl rounded-br-sm shadow-xl border border-slate-700/50 flex items-start gap-3 relative before:content-[''] before:absolute before:bottom-[-6px] before:right-6 before:w-3 before:h-3 before:bg-slate-800 before:border-r before:border-b before:border-slate-700/50 before:rotate-45">
                            <div className="flex-1">
                                <p className="text-sm font-medium">👋 Hi there! I can help you explore my projects and experience.</p>
                            </div>
                            <button
                                onClick={() => setShowGreeting(false)}
                                className="p-1 hover:bg-slate-700 rounded-full transition-colors text-slate-400 hover:text-white"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <motion.button
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all duration-300 ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'bg-violet-600 text-white'
                    }`}
            >
                <MessageSquare className="w-6 h-6" />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.9 }}
                        className="fixed bottom-6 right-6 w-[90vw] md:w-[380px] h-[600px] max-h-[85vh] bg-slate-900 border border-slate-700/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 backdrop-blur-xl"
                        style={{ boxShadow: '0 0 50px -12px rgba(0,0,0,0.5)' }}
                    >
                        <div className="p-4 border-b border-slate-700/50 bg-slate-800/50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center relative">
                                    <Bot className="w-6 h-6 text-white" />
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-100">Assistant</h3>
                                    <p className="text-xs text-violet-400 flex items-center gap-1">
                                        <Sparkles className="w-3 h-3" /> Online
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white"
                            >
                                <Minimize2 className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                            {messages.map((msg) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={msg.id}
                                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl shadow-sm ${msg.type === 'user'
                                            ? 'bg-violet-600 text-white rounded-tr-sm'
                                            : 'bg-slate-800 text-slate-200 border border-slate-700/50 rounded-tl-sm'
                                            }`}
                                    >
                                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                            {msg.type === 'bot' ? renderMarkdown(msg.text) : msg.text}
                                        </p>
                                        <span className="text-[10px] opacity-50 mt-1 block px-1">
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-800 border border-slate-700/50 p-3 rounded-2xl rounded-tl-sm flex gap-2 items-center">
                                        <span className="w-2 h-2 bg-violet-500/50 rounded-full animate-bounce"></span>
                                        <span className="w-2 h-2 bg-violet-500/50 rounded-full animate-bounce delay-75"></span>
                                        <span className="w-2 h-2 bg-violet-500/50 rounded-full animate-bounce delay-150"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {messages.length < 4 && !isTyping && (
                            <div className="px-4 pb-2">
                                <p className="text-xs text-slate-500 mb-2 pl-1">Suggested topics:</p>
                                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                                    {quickAsks.map(qa => (
                                        <button
                                            key={qa}
                                            onClick={() => sendMessage(qa)}
                                            className="whitespace-nowrap px-3 py-1.5 bg-slate-800/50 border border-slate-700 hover:border-violet-500/50 hover:bg-violet-500/10 rounded-full text-xs text-slate-300 transition-colors"
                                        >
                                            {qa}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-700/50 bg-slate-800/30">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Ask me anything..."
                                    className="flex-1 bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-violet-500/50 transition-colors placeholder:text-slate-600"
                                />
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim() || isTyping}
                                    className="bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2.5 rounded-xl transition-colors shadow-lg shadow-violet-600/20"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default PortfolioAssistant;
