'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Microscope, FlaskConical, Lightbulb, Rocket, Globe, Award } from 'lucide-react';

const ResearchPage = () => {
    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-primary py-20 text-white text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl font-bold font-heading mb-6 italic">Research & <span className="text-accent underline decoration-2 underline-offset-4">Innovation</span></h1>
                    <p className="max-w-2xl mx-auto text-xl text-white/70">
                        Pushing the boundaries of knowledge. Our labs are hubs of creativity and discovery.
                    </p>
                </div>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-4">
                {/* Statistics Row */}
                <div className="flex flex-wrap justify-center gap-8 mb-20">
                    {[
                        { label: 'Published Papers', value: '500+', icon: Globe },
                        { label: 'Patents Filed', value: '45+', icon: Lightbulb },
                        { label: 'Funded Projects', value: '₹10 Cr+', icon: Award },
                        { label: 'Startups Incubated', value: '25+', icon: Rocket }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-8 rounded-3xl border border-border text-center shadow-lg w-full md:w-64"
                        >
                            <stat.icon className="h-10 w-10 text-accent mx-auto mb-4" />
                            <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                            <div className="text-sm font-bold text-muted-foreground uppercase">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Research Centers */}
                <h2 className="text-3xl font-bold text-primary mb-10 text-center">Centers of Excellence</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            title: 'AI & Robotics Lab',
                            desc: 'Focused on autonomous systems, computer vision, and human-robot interaction.',
                            image: 'https://images.unsplash.com/photo-1535378437327-10d489b889a7?auto=format&fit=crop&w=800&q=80'
                        },
                        {
                            title: 'Renewable Energy Center',
                            desc: 'Developing next-gen solar cells and smart grid technologies for a sustainable future.',
                            image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80'
                        },
                        {
                            title: 'IoT & Smart Cities',
                            desc: 'Building interconnected systems for urban automation and efficient resource management.',
                            image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80'
                        }
                    ].map((center, i) => (
                        <div key={i} className="group relative overflow-hidden rounded-[2rem] aspect-square">
                            <img src={center.image} alt={center.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 flex flex-col justify-end">
                                <h3 className="text-2xl font-bold text-white mb-2">{center.title}</h3>
                                <p className="text-white/80 line-clamp-3">{center.desc}</p>
                                <button className="mt-4 px-6 py-2 bg-accent text-primary font-bold rounded-full w-fit hover:bg-white transition-colors">
                                    Explore Lab
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default ResearchPage;
