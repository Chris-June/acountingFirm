"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
    {
        category: "01 / Advisory",
        title: "Strategic Consulting",
        description: "Navigate mergers, acquisitions, and restructuring with absolute confidence."
    },
    {
        category: "02 / Audit",
        title: "Financial Assurance",
        description: "Rigorous verification processes that ensure compliance and build trust."
    },
    {
        category: "03 / Tax",
        title: "Wealth Preservation",
        description: "Optimized tax strategies for corporations and high-net-worth individuals."
    },
    {
        category: "04 / Private Client",
        title: "Family Office",
        description: "Holistic management of personal wealth, estate planning, and legacy."
    }
];

export function Services() {
    return (
        <section id="services" className="py-32 px-6 md:px-12 lg:px-24 bg-secondary/5">
            <div className="max-w-7xl mx-auto">
                <div className="mb-24 md:flex justify-between items-end">
                    <div>
                        <span className="text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground block mb-4">
                            Expertise
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif text-foreground max-w-md">
                            Capabilities for the ambitious.
                        </h2>
                    </div>
                    <button className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest text-primary hover:opacity-80 transition-opacity mt-8 md:mt-0">
                        View Full Capabilities <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="group cursor-pointer"
                        >
                            <div className="border-t border-border/60 py-6 flex justify-between items-start group-hover:border-primary/50 transition-colors duration-500">
                                <span className="text-xs uppercase tracking-widest text-muted-foreground/70 group-hover:text-primary transition-colors">
                                    {service.category}
                                </span>
                                <ArrowRight className="w-5 h-5 text-muted-foreground/30 group-hover:text-primary -rotate-45 group-hover:rotate-0 transition-all duration-300" />
                            </div>
                            <h3 className="text-3xl font-serif text-foreground mb-4 group-hover:translate-x-2 transition-transform duration-500">
                                {service.title}
                            </h3>
                            <p className="text-muted-foreground font-light max-w-sm group-hover:text-foreground/80 transition-colors">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
