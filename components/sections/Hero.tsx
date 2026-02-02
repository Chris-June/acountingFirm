"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20">
            <div className="max-w-4xl mx-auto md:mx-0 z-10">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight leading-[1.1] mb-8 text-foreground"
                >
                    Precision in <br />
                    <span className="text-muted-foreground/80 italic">every decision.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed font-light"
                >
                    We provide strategic accounting and advisory services for those who demand clarity, authority, and long-term vision.
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-12 left-6 md:left-12 flex flex-col gap-2 text-sm text-muted-foreground/50 tracking-widest uppercase"
            >
                <span>Est. 2024</span>
                <span>New York • London</span>
            </motion.div>
        </section>
    );
}
