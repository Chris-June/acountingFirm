"use client";

import { Button } from "@/components/ui/button";

export function Contact() {
    return (
        <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 bg-secondary/5 min-h-[80vh] flex flex-col justify-between">
            <div className="max-w-4xl">
                <span className="text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground block mb-8">
                    Contact
                </span>
                <h2 className="text-5xl md:text-7xl font-serif text-foreground mb-12 leading-tight">
                    Let us structure <br /> your future.
                </h2>
                <Button size="lg" className="rounded-none px-8 py-6 text-lg bg-foreground text-background hover:bg-foreground/90">
                    Schedule a Consultation
                </Button>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end border-t border-border/30 pt-12 mt-20">
                <div className="mb-8 md:mb-0">
                    <h4 className="font-serif text-xl mb-4">Advisory & Co.</h4>
                    <p className="text-muted-foreground font-light text-sm">
                        100 Bishopsgate<br />
                        London, EC2M 1GT<br />
                        United Kingdom
                    </p>
                </div>
                <div className="flex gap-8 text-sm text-muted-foreground uppercase tracking-wider">
                    <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
                    <a href="#" className="hover:text-foreground transition-colors">Legal</a>
                    <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
                </div>
            </div>
        </section>
    );
}
