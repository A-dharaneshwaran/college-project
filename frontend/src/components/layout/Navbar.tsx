'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Landmark, GraduationCap, Users, Calendar, Phone, Award, Building2, BookOpen, FlaskConical, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { name: 'Home', href: '/', icon: Landmark },
        { name: 'About', href: '/about', icon: Award },
        { name: 'Departments', href: '/departments', icon: Building2 },
        { name: 'Admissions', href: '/admissions', icon: GraduationCap },
        { name: 'Academics', href: '/academics', icon: BookOpen },
        { name: 'Facilities', href: '/facilities', icon: Landmark },
        { name: 'Placements', href: '/placements', icon: Briefcase },
        { name: 'Research', href: '/research', icon: FlaskConical },
        { name: 'Events', href: '/events', icon: Calendar },
        { name: 'Alumni', href: '/alumni', icon: Users },
        { name: 'Contact', href: '/contact', icon: Phone },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="bg-primary p-2 rounded-xl shadow-lg transform group-hover:rotate-12 transition-transform duration-300 border border-white/20">
                            <span className="text-accent font-black text-xl">KCE</span>
                        </div>
                        <div className="flex flex-col">
                            <span className={`text-2xl font-black tracking-tight leading-none ${scrolled ? 'text-primary' : 'text-white'}`}>KATHIR</span>
                            <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${scrolled ? 'text-secondary' : 'text-accent'}`}>College of Engineering</span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-2 flex-wrap">
                        {menuItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`px-4 py-2 rounded-md text-sm font-semibold nav-link ${scrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-accent'}`}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link
                            href="/login"
                            className="ml-4 px-6 py-2.5 bg-accent text-primary font-bold rounded-full hover:bg-primary hover:text-white transition-all duration-300 shadow-xl transform hover:scale-105 whitespace-nowrap"
                        >
                            Portal Login
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`p-2 rounded-xl transition-colors ${scrolled ? 'text-primary hover:bg-muted' : 'text-white hover:bg-white/10'}`}
                        >
                            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        className="fixed inset-0 z-50 lg:hidden bg-primary/98 backdrop-blur-2xl p-8"
                    >
                        <div className="flex justify-between items-center mb-12">
                            <div className="flex items-center space-x-4 text-white">
                                <div className="bg-accent p-2 rounded-xl text-primary font-black text-xl px-3">
                                    KCE
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-2xl font-black">KATHIR</span>
                                    <span className="text-[10px] text-accent tracking-widest font-bold">COLLEGE OF ENGG</span>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="bg-white/10 p-2 rounded-full text-white hover:text-accent">
                                <X className="h-8 w-8" />
                            </button>
                        </div>
                        <div className="flex flex-col space-y-6">
                            {menuItems.map((item, i) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    key={item.name}
                                >
                                    <Link
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center space-x-5 text-white/90 text-xl font-bold hover:text-accent transition-colors py-2 border-b border-white/5"
                                    >
                                        <item.icon className="h-6 w-6 text-accent" />
                                        <span>{item.name}</span>
                                    </Link>
                                </motion.div>
                            ))}
                            <Link
                                href="/login"
                                onClick={() => setIsOpen(false)}
                                className="mt-8 w-full py-5 text-center bg-accent text-primary font-extrabold text-xl rounded-2xl shadow-2xl shadow-accent/20"
                            >
                                Portal Login
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
