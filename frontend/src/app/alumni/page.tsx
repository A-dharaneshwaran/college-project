'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Handshake, Globe, Heart } from 'lucide-react';

const AlumniPage = () => {
    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-primary py-20 text-white text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl font-bold font-heading mb-6 italic">Our <span className="text-accent underline decoration-2 underline-offset-4">Alumni</span> Network</h1>
                    <p className="max-w-2xl mx-auto text-xl text-white/70">
                        Connecting thousands of graduates across the globe. Once a Kathirian, always a Kathirian.
                    </p>
                </div>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-4">
                {/* Success Stories */}
                <h2 className="text-3xl font-bold text-primary mb-12 text-center">Success Stories</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
                    {[
                        { name: 'Satya N.', batch: '1998', role: 'CEO at TechCorp', quote: 'The foundation I received at Kathir was instrumental in my journey to the top.', image: 'https://i.pravatar.cc/300?img=11' },
                        { name: 'Priya M.', batch: '2005', role: 'Scientist at ISRO', quote: 'Kathir taught me to dream big and never give up on innovation.', image: 'https://i.pravatar.cc/300?img=5' },
                        { name: 'David R.', batch: '2012', role: 'Founder of UnicornAI', quote: 'The entrepreneurship cell gave me the first push to start my own venture.', image: 'https://i.pravatar.cc/300?img=3' }
                    ].map((person, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-[2.5rem] border border-border shadow-lg relative text-center"
                        >
                            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-accent mb-6 shadow-md">
                                <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-1">{person.name}</h3>
                            <p className="text-xs font-bold text-accent uppercase tracking-widest mb-4">Batch of {person.batch}</p>
                            <div className="text-sm font-medium text-primary/80 mb-6">{person.role}</div>
                            <p className="text-muted-foreground italic">"{person.quote}"</p>
                        </motion.div>
                    ))}
                </div>

                {/* Join Network CTA */}
                <div className="bg-primary rounded-[3rem] p-12 text-white relative overflow-hidden text-center">
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <Handshake className="h-16 w-16 text-accent mx-auto mb-6" />
                        <h2 className="text-4xl font-bold mb-6">Join the Community</h2>
                        <p className="text-xl text-white/70 mb-10">
                            Connect with mentors, find job opportunities, and give back to your alma mater. Register on the exclusive alumni portal today.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                            <button className="px-8 py-4 bg-accent text-primary font-bold rounded-xl hover:bg-white transition-all shadow-xl">
                                Register as Alumni
                            </button>
                            <button className="px-8 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all flex items-center justify-center">
                                <Heart className="mr-2 h-5 w-5 text-red-400" />
                                Make a Contribution
                            </button>
                        </div>
                    </div>
                    {/* Background Decorations */}
                    <Globe className="absolute top-10 left-10 h-64 w-64 text-white opacity-5 pointer-events-none animate-pulse" />
                    <Users className="absolute bottom-10 right-10 h-64 w-64 text-white opacity-5 pointer-events-none" />
                </div>
            </section>
        </div>
    );
};

export default AlumniPage;
