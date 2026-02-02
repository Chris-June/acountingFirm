"use client";

import { motion } from "framer-motion";

export function Team() {
    return (
        <section id="team" className="py-32 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
                <div className="md:w-1/2">
                    <span className="text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground block mb-6">
                        Leadership
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-12">
                        Stewards of capital.
                    </h2>
                    <p className="text-lg font-light text-muted-foreground max-w-md leading-relaxed">
                        Our partners bring decades of experience from global financial centers. We operate with a shared commitment to discretion, integrity, and intellectual rigor.
                    </p>
                </div>

                <div className="md:w-1/2 grid grid-cols-1 gap-12">
                    {[
                        { name: "Eleanor Vance", role: "Managing Partner", bio: "Former VP at Global Treasury, 20+ years in corporate restructuring." },
                        { name: "Julian Thorne", role: "Head of Advisory", bio: "Specialist in cross-border taxation and family wealth governance." },
                        { name: "Sarah Lin", role: "Director of Audit", bio: "Expert in forensic accounting and regulatory compliance." }
                    ].map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.8 }}
                            className="pb-8 border-b border-border/40"
                        >
                            <div className="flex justify-between items-baseline mb-2">
                                <h3 className="text-2xl font-serif text-foreground">{member.name}</h3>
                                <span className="text-xs uppercase tracking-widest text-primary/80">{member.role}</span>
                            </div>
                            <p className="text-muted-foreground font-light">{member.bio}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
