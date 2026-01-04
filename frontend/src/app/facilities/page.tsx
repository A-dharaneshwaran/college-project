'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Library, Wifi, Utensils, Bus, Stethoscope, Dumbbell } from 'lucide-react';

const FacilitiesPage = () => {
    const facilities = [
        {
            title: 'Central Library',
            desc: 'A vast collection of 50,000+ books, journals, and digital resources. Fully air-conditioned with discussion rooms.',
            icon: Library,
            color: 'bg-emerald-50 text-emerald-600',
            image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80'
        },
        {
            title: 'Smart Hostels',
            desc: 'Separate hostels for boys and girls with high-speed Wi-Fi, 24/7 security, and hygienic mess facilities.',
            icon: Wifi,
            color: 'bg-blue-50 text-blue-600',
            image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80'
        },
        {
            title: 'Sports Complex',
            desc: 'Indoor stadium, cricket ground, basketball courts, and a modern gym for physical fitness.',
            icon: Dumbbell,
            color: 'bg-orange-50 text-orange-600',
            image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80'
        },
        {
            title: 'Cafeteria',
            desc: 'Multi-cuisine spacious cafeteria serving healthy and nutritious food at subsidized rates.',
            icon: Utensils,
            color: 'bg-yellow-50 text-yellow-600',
            image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80'
        },
        {
            title: 'Transport',
            desc: 'Fleet of 50+ buses covering all major routes in the city for safe and comfortable commuting.',
            icon: Bus,
            color: 'bg-purple-50 text-purple-600',
            image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80'
        },
        {
            title: 'Medical Center',
            desc: '24/7 on-campus medical facility with ambulance service and visiting specialist doctors.',
            icon: Stethoscope,
            color: 'bg-red-50 text-red-600',
            image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80'
        }
    ];

    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-primary py-20 text-white text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl font-bold font-heading mb-6 italic">Campus <span className="text-accent underline decoration-2 underline-offset-4">Facilities</span></h1>
                    <p className="max-w-2xl mx-auto text-xl text-white/70">
                        World-class infrastructure designed to provide a comfortable and enriching campus life.
                    </p>
                </div>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {facilities.map((facility, i) => (
                        <motion.div
                            key={facility.title}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-3xl overflow-hidden shadow-lg border border-border group"
                        >
                            <div className="h-48 relative overflow-hidden">
                                <Image
                                    src={facility.image}
                                    alt={facility.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur rounded-full shadow-sm">
                                    <facility.icon className={`h-6 w-6 ${facility.color.split(' ')[1]}`} />
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-primary mb-3">{facility.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{facility.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default FacilitiesPage;
