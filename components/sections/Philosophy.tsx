"use client";

import { motion } from "framer-motion";

export function Philosophy() {
    return (
        <section id="philosophy" className="py-32 px-6 md:px-12 lg:px-24 bg-background/50 backdrop-blur-sm border-t border-border/20">
            <div className="flex flex-col md:flex-row gap-16 md:gap-32 items-start max-w-7xl mx-auto">
                <div className="md:w-1/3 sticky top-32">
                    <h2 className="text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground mb-4">
                        Philosophy
                    </h2>
                    <h3 className="text-3xl md:text-4xl font-serif text-foreground">
                        Clear thinking in a complex world.
                    </h3>
                </div>

                <div className="md:w-2/3 space-y-8 text-lg font-light leading-relaxed text-muted-foreground">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        True wealth management goes beyond balances and ledgers. It is about understanding the narrative behind the numbers. We believe in a disciplined, structural approach to financial advisory—one that prioritizes stability over speculation and precision over noise.
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        Our methodology is rooted in the principles of architectural integrity. We build financial structures designed to withstand market volatility while capturing measured growth. Every strategy is bespoke, every detail scrutinized.
                    </motion.p>

                    <div className="grid grid-cols-2 gap-8 pt-12 border-t border-border/40 mt-12">
                        {[
                            { title: "Rigorous Analysis", desc: "Data-driven insights minus the clutter." },
                            { title: "Strategic Vision", desc: "Planning for decades, not quarters." },
                        ].map((item, i) => (
                            <div key={i}>
                                <h4 className="text-foreground font-serif text-xl mb-2">{item.title}</h4>
                                <p className="text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
