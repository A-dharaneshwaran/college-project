'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Cpu, Database, Blocks, Globe, Zap, Settings, ArrowRight } from 'lucide-react';

const departments = [
    {
        name: 'Computer Science & Engineering',
        slug: 'cse',
        icon: Database,
        desc: 'Specializing in AI, Machine Learning, Data Science and Full Stack Development.',
        count: '600+ Students',
        labs: '12+ State-of-the-art Labs'
    },
    {
        name: 'Electronics & Communication',
        slug: 'ece',
        icon: Cpu,
        desc: 'Focusing on VLSI, Embedded Systems, and 5G Communications Technology.',
        count: '450+ Students',
        labs: '10+ Speciality Labs'
    },
    {
        name: 'Information Technology',
        slug: 'it',
        icon: Globe,
        desc: 'Bridging the gap between software engineering and business management.',
        count: '400+ Students',
        labs: '8+ Labs'
    },
    {
        name: 'Artificial Intelligence & ML',
        slug: 'aiml',
        icon: Blocks,
        desc: 'The future of computing. Research-driven curriculum with industry projects.',
        count: '240+ Students',
        labs: 'AI Research Center'
    },
    {
        name: 'Electrical & Electronics',
        slug: 'eee',
        icon: Zap,
        desc: 'Power systems, renewable energy, and industrial automation experts.',
        count: '300+ Students',
        labs: 'High Voltage Lab'
    },
    {
        name: 'Mechanical Engineering',
        slug: 'me',
        icon: Settings,
        desc: 'Robotics, Thermodynamics, and Advanced Manufacturing systems.',
        count: '400+ Students',
        labs: 'Robotics Center'
    }
];

const DepartmentsPage = () => {
    return (
        <div className="pt-24 min-h-screen pb-24">
            <section className="bg-primary py-20 text-white text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl font-bold font-heading mb-6 italic tracking-tight">Academic <span className="text-accent underline decoration-2 underline-offset-4">Departments</span></h1>
                    <p className="max-w-2xl mx-auto text-xl text-white/70">
                        Highly specialized departments equipped with world-class faculty and facilities.
                    </p>
                </div>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {departments.map((dept, i) => (
                        <motion.div
                            key={dept.slug}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white border-2 border-border p-8 rounded-[2rem] hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all group"
                        >
                            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                <dept.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-primary mb-4 min-h-[4rem] flex items-center">{dept.name}</h3>
                            <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                                {dept.desc}
                            </p>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-muted px-4 py-2 rounded-xl text-[10px] font-bold uppercase text-primary/60">{dept.count}</div>
                                <div className="bg-muted px-4 py-2 rounded-xl text-[10px] font-bold uppercase text-primary/60">{dept.labs}</div>
                            </div>

                            <Link
                                href={`/departments/${dept.slug}`}
                                className="flex items-center space-x-2 text-primary font-bold hover:text-accent group-hover:translate-x-2 transition-all"
                            >
                                <span>View Department</span>
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default DepartmentsPage;
