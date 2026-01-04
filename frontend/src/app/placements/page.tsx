'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Building, Briefcase } from 'lucide-react';

const PlacementsPage = () => {
    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-primary py-20 text-white text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl font-bold font-heading mb-6 italic">Career & <span className="text-accent underline decoration-2 underline-offset-4">Placements</span></h1>
                    <p className="max-w-2xl mx-auto text-xl text-white/70">
                        Launching careers with global opportunities. Our students work at the world's best companies.
                    </p>
                </div>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-4">
                {/* Placement Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
                    {[
                        { label: 'Offers Made', value: '1200+', icon: Briefcase, color: 'text-blue-600' },
                        { label: 'Highest Package', value: '₹52 LPA', icon: TrendingUp, color: 'text-green-600' },
                        { label: 'Average Package', value: '₹8.5 LPA', icon: Users, color: 'text-purple-600' },
                        { label: 'Recruiters', value: '300+', icon: Building, color: 'text-orange-600' }
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-6 rounded-2xl border border-border shadow-sm text-center"
                        >
                            <stat.icon className={`h-8 w-8 mx-auto mb-4 ${stat.color}`} />
                            <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                            <div className="text-muted-foreground font-bold text-sm uppercase tracking-wide">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Top Recruiters */}
                <div className="text-center mb-20">
                    <h2 className="text-3xl font-bold text-primary mb-10">Our Top Recruiters</h2>
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Using text placeholders for logos as per instruction */}
                        <div className="text-2xl font-black text-gray-400">GOOGLE</div>
                        <div className="text-2xl font-black text-gray-400">MICROSOFT</div>
                        <div className="text-2xl font-black text-gray-400">AMAZON</div>
                        <div className="text-2xl font-black text-gray-400">META</div>
                        <div className="text-2xl font-black text-gray-400">TCS</div>
                        <div className="text-2xl font-black text-gray-400">INFOSYS</div>
                        <div className="text-2xl font-black text-gray-400">WIPRO</div>
                        <div className="text-2xl font-black text-gray-400">ACCENTURE</div>
                        <div className="text-2xl font-black text-gray-400">DELOITTE</div>
                        <div className="text-2xl font-black text-gray-400">IBM</div>
                        <div className="text-2xl font-black text-gray-400">ORACLE</div>
                        <div className="text-2xl font-black text-gray-400">CISCO</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PlacementsPage;
