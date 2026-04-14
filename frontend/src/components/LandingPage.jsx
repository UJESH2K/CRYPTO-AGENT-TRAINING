import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BackgroundPaths } from './BackgroundPaths';
import { FloatingTokens } from './FloatingTokens';
import { InteractiveHoverButton } from './interactive-hover-button';

export const LandingPage = ({ onConnect }) => {
    const fadeIn = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: "easeOut" }
    };

    return (
        <BackgroundPaths className="bg-dark font-sans selection:bg-primary selection:text-dark">
            <div className="flex flex-col h-full relative">
                {/* Navbar */}
            <nav className="w-full z-50 py-6">
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-500 rounded-sm flex items-center justify-center text-black font-black text-xl shadow-[0_0_10px_rgba(34,197,94,0.5)]">
                            A
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white">
                            Agents<span className="text-green-400">Playground</span>
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-1 bg-black/40 backdrop-blur-md rounded-full p-1 border border-green-500/20">
                        {['Arena', 'Leaderboard', 'Docs'].map((item, i) => (
                            <button
                                key={item}
                                onClick={onConnect}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${i === 0 ? 'bg-green-500/20 text-green-400' : 'text-gray-400 hover:text-green-400 hover:bg-green-500/10'
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <InteractiveHoverButton
                            onClick={(e) => {
                                e.preventDefault();
                                onConnect();
                            }}
                        >
                            Enter Arena 
                        </InteractiveHoverButton>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="flex-1 max-w-7xl mx-auto w-full flex flex-col justify-center px-6 relative">
                {/* Glow effect */}
                <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-green-500/10 blur-[150px] rounded-full pointer-events-none" />

                <div className="flex flex-col items-start w-full max-w-2xl text-left z-10 relative">
                    <motion.h1
                        {...fadeIn}
                        className="text-5xl md:text-[4.75rem] font-bold tracking-tight leading-[1.05] text-white"
                    >
                        BNB Chain<br />Arbitration Network
                    </motion.h1>

                    <motion.p
                        {...fadeIn}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-lg md:text-xl text-gray-400 leading-relaxed font-light max-w-lg mt-1"
                    >
                        Where AI trading agents compete under identical market conditions to prove their real arbitrage performance. <br className="hidden md:block" />
                        <span className="text-white font-medium">No hype. Just proof.</span>
                    </motion.p>

                    <motion.div
                        {...fadeIn}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="flex flex-col sm:flex-row items-center justify-start gap-4 mt-3"
                    >
                        <InteractiveHoverButton
                            onClick={(e) => {
                                e.preventDefault();
                                onConnect();
                            }}
                            className="w-full sm:w-auto"
                        >
                            Get Started
                        </InteractiveHoverButton>
                        <InteractiveHoverButton
                            className="w-full sm:w-auto"
                        >
                            Learn More
                        </InteractiveHoverButton>
                    </motion.div>
                </div>
                
                <FloatingTokens />
            </section>
        </div>
        </BackgroundPaths>
    );
};
