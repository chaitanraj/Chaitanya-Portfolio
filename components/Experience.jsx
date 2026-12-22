"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Briefcase, Calendar, ChevronDown } from "lucide-react";
import { experience } from "@/lib/data";

export default function Experience() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-60px" });
    const [openItems, setOpenItems] = useState({});

    const toggleItem = (company) => {
        setOpenItems((prev) => ({ ...prev, [company]: !prev[company] }));
    };

    return (
        <section id="experience" ref={ref} className="relative">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Section Title */}
                    <motion.h2
                        initial={{ opacity: 0, y: 12 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                        transition={{ delay: 0.1 }}
                        className="text-heading font-bold heading-font text-gradient mb-8 sm:mb-12"
                    >
                        Experience
                    </motion.h2>

                    {/* Timeline */}
                    <div className="relative">
                        {/* Timeline Line - Orange to Pink to Purple gradient */}
                        <motion.div
                            initial={{ scaleY: 0 }}
                            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                            transition={{ duration: 1, ease: "easeInOut" }}
                            className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 top-[38px] sm:top-[50px] bottom-0 w-[2px] origin-top"
                            style={{
                                background: "linear-gradient(to bottom, #ff7a18, #ff4d6d, #c918ff 85%, transparent)"
                            }}
                        />

                        <div className="space-y-8 sm:space-y-12">
                            {experience.map((exp, index) => (
                                <motion.div
                                    key={exp.company}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                    transition={{ delay: 0.2 + index * 0.15, duration: 0.45, ease: "easeOut" }}
                                    className={`relative flex flex-col md:flex-row items-start gap-4 sm:gap-6 ${index % 2 === 1 ? "md:flex-row-reverse" : ""
                                        }`}
                                >
                                    {/* Timeline Dot - Orange glow */}
                                    <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-[30px] sm:top-[42px] z-10">
                                        <div className="w-4 h-4 rounded-full bg-[#ff7a18] ring-4 ring-[#ff7a18]/20 shadow-[0_0_20px_rgba(255,122,24,0.5)]" />
                                    </div>
                                    <div
                                        aria-hidden="true"
                                        className={`absolute top-[37px] sm:top-[49px] left-2 w-6 h-[2px] bg-[#ff7a18]/50 ${index % 2 === 1 ? "md:left-1/2" : "md:left-auto md:right-1/2"
                                            }`}
                                    />

                                    {/* Content Card */}
                                    <div className="ml-8 md:ml-0 w-[calc(100%-32px)] md:w-[calc(50%-24px)]">
                                        <div
                                            className="glass-card hover:border-[#ff7a18]/30 transition-colors"
                                            style={{ backdropFilter: "none", WebkitBackdropFilter: "none" }}
                                        >
                                            <div className="relative p-4 sm:p-6">
                                                <div className="flex items-start gap-3">
                                                    <div className="p-2.5 sm:p-3 rounded-lg bg-[#ff7a18]/10 border border-[#ff7a18]/20">
                                                        <Briefcase size={20} className="text-[#ff7a18] sm:h-6 sm:w-6" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="text-base sm:text-lg font-bold heading-font theme-text-primary">
                                                            {exp.role}
                                                        </h3>
                                                        <p className="text-[#ff9a3d] font-medium text-sm">
                                                            {exp.company}
                                                        </p>
                                                        <div className="flex items-center gap-2 theme-text-muted mt-1">
                                                            <Calendar size={13} className="sm:h-[14px] sm:w-[14px]" />
                                                            <span className="text-xs sm:text-sm text-[#ff7a18]">{exp.duration}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => toggleItem(exp.company)}
                                                    aria-expanded={!!openItems[exp.company]}
                                                    aria-label={`${openItems[exp.company] ? "Hide details" : "View details"} for ${exp.role} at ${exp.company}`}
                                                    className="mt-4 pt-3 w-full flex items-center justify-between border-t theme-divider text-xs sm:text-sm font-medium theme-text-secondary hover:text-[#ff7a18] transition-colors cursor-pointer focus-visible:outline-none after:absolute after:inset-0 after:rounded-[20px] focus-visible:after:ring-2 focus-visible:after:ring-[#ff7a18]/60"
                                                >
                                                    <span>{openItems[exp.company] ? "Hide details" : "View details"}</span>
                                                    <ChevronDown
                                                        size={16}
                                                        className={`transition-transform duration-300 ${openItems[exp.company] ? "rotate-180" : ""}`}
                                                    />
                                                </button>
                                            </div>

                                            {/* Bullet Points */}
                                            <AnimatePresence initial={false}>
                                                {openItems[exp.company] && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{
                                                            height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                                                            opacity: { duration: 0.2, ease: "easeOut" },
                                                        }}
                                                        className="overflow-hidden [contain:layout_paint]"
                                                    >
                                                        <ul className="px-4 pb-4 sm:px-6 sm:pb-6 space-y-1.5 sm:space-y-2">
                                                            {exp.bullets.map((bullet, i) => (
                                                                <li key={i} className="flex items-start gap-2 theme-text-muted text-xs sm:text-sm">
                                                                    <span className="text-[#ff7a18] mt-1">▸</span>
                                                                    <span>{bullet}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>

                                    {/* Empty space for alternating layout */}
                                    <div className="hidden md:block md:w-[calc(50%-24px)]" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}


