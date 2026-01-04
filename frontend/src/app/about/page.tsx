'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Target, Eye, Milestone, Award, Users, ShieldCheck } from 'lucide-react';

const AboutPage = () => {
    const milestones = [
        { year: '1995', title: 'Foundation', desc: 'Kathir College was founded with a vision to provide quality technical education to the engineering aspirants.' },
        { year: '2005', title: 'NBA Accreditation', desc: 'Received NBA accreditation for all core engineering branches.' },
        { year: '2015', title: 'Innovation Center', desc: 'Established our state-of-the-art incubation and startup incubation cell.' },
        { year: '2023', title: 'NAAC A+', desc: 'Highest standard grade awarded by NAAC for institutional excellence.' },
    ];

    return (
        <div className="pt-24 min-h-screen">
            {/* Header */}
            <section className="bg-primary py-20 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-10 left-10 w-64 h-64 bg-accent rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-bold font-heading mb-6"
                    >
                        About <span className="text-accent underline decoration-2 underline-offset-8 italic font-serif">Kathir</span>
                    </motion.h1>
                    <p className="max-w-2xl mx-auto text-xl text-white/70">
                        A legacy of excellence, a future of innovation. Discover how we've been shaping careers for over three decades.
                    </p>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="p-10 bg-white border border-border rounded-[2.5rem] shadow-xl shadow-primary/5 flex flex-col items-center text-center"
                    >
                        <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center mb-8 border border-primary/10">
                            <Eye className="h-10 w-10 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold font-heading text-primary mb-6">Our Vision</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            To be a premier global institution that fosters innovative research, academic excellence, and ethical leadership to serve humanity through technology.
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="p-10 bg-white border border-border rounded-[2.5rem] shadow-xl shadow-primary/5 flex flex-col items-center text-center"
                    >
                        <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center mb-8 border border-accent/20">
                            <Target className="h-10 w-10 text-accent" />
                        </div>
                        <h2 className="text-3xl font-bold font-heading text-primary mb-6">Our Mission</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            To provide a transformative learning experience through industry-aligned curriculum, world-class infrastructure, and a culture of continuous inquiry.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Leadership Message */}
            <section className="py-24 bg-muted/30">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="w-full lg:w-1/2 relative">
                            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent rounded-full -z-10 opacity-20" />
                            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-white">
                                <Image
                                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
                                    alt="Chairman"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-10 text-white">
                                    <h3 className="text-2xl font-bold">Dr. Rajesh Kumar</h3>
                                    <p className="text-accent font-medium">Chairman & Founder</p>
                                </div>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2">
                            <h2 className="text-4xl font-bold text-primary mb-8 font-heading">Message from the Chairman</h2>
                            <div className="prose prose-lg text-muted-foreground">
                                <p className="mb-6 italic">"Education is not the learning of facts, but the training of the mind to think. At Kathir, we believe in unlocking the potential of every individual student."</p>
                                <p className="mb-6">For nearly three decades, Kathir College of Engineering has been at the forefront of engineering education. We have always strived to bridge the gap between academia and industry by providing our students with hands-on experience and exposure to the latest technologies.</p>
                                <p>Our goal is to produce not just engineers, but problem solvers and innovators who can make a real difference in the world. I welcome you to join our vibrant community and embark on a journey of discovery and growth.</p>
                            </div>
                            <div className="mt-10 flex items-center space-x-4">
                                <div className="h-px w-20 bg-primary/20" />
                                <span className="font-serif italic text-2xl text-primary font-bold opacity-70">Rajesh Kumar</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Milestones */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 text-center mb-16">
                    <h2 className="text-4xl font-bold text-primary font-heading mb-4">Our Journey</h2>
                    <p className="text-muted-foreground">Step into our history and see how we grew over the years.</p>
                </div>
                <div className="max-w-5xl mx-auto px-4">
                    <div className="relative border-l-4 border-dotted border-border ml-6 md:ml-0 md:border-l-0 md:flex md:justify-between">
                        {milestones.map((ms, idx) => (
                            <div key={idx} className="mb-12 md:mb-0 md:w-1/4 relative px-8">
                                <div className="absolute top-0 left-[-10px] md:left-1/2 md:-translate-x-1/2 w-8 h-8 bg-accent rounded-full border-4 border-white shadow-lg" />
                                <div className="pt-10 md:text-center">
                                    <span className="block text-3xl font-black text-primary/10 mb-2">{ms.year}</span>
                                    <h4 className="text-xl font-bold text-primary mb-3">{ms.title}</h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{ms.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
