'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, Award, GraduationCap, Download, FileText } from 'lucide-react';

const AcademicsPage = () => {
    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-primary py-20 text-white text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl font-bold font-heading mb-6 italic">Academic <span className="text-accent underline decoration-2 underline-offset-4">Excellence</span></h1>
                    <p className="max-w-2xl mx-auto text-xl text-white/70">
                        Fostering intellectual growth through a rigorous and innovative curriculum.
                    </p>
                </div>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-4">
                {/* Academic Calendar */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold text-primary mb-10 flex items-center">
                        <Calendar className="mr-3 text-accent" />
                        Academic Calendar 2024-25
                    </h2>
                    <div className="bg-white border border-border rounded-3xl overflow-hidden shadow-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
                            <div className="p-8">
                                <h3 className="text-xl font-bold text-primary mb-6">Odd Semester (Aug - Dec)</h3>
                                <ul className="space-y-6">
                                    {[
                                        { date: 'Aug 01', event: 'Commencement of Classes' },
                                        { date: 'Sep 15', event: 'First Mid-Term Examinations' },
                                        { date: 'Oct 20', event: 'Tech Fest "Kathir Fest 2024"' },
                                        { date: 'Nov 15', event: 'Second Mid-Term Examinations' },
                                        { date: 'Dec 05', event: 'End Semester Examinations' }
                                    ].map((item, i) => (
                                        <li key={i} className="flex">
                                            <div className="w-16 font-bold text-accent shrink-0">{item.date}</div>
                                            <div className="text-muted-foreground">{item.event}</div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="p-8">
                                <h3 className="text-xl font-bold text-primary mb-6">Even Semester (Jan - May)</h3>
                                <ul className="space-y-6">
                                    {[
                                        { date: 'Jan 05', event: 'Commencement of Classes' },
                                        { date: 'Feb 12', event: 'Sports Meet' },
                                        { date: 'Mar 10', event: 'First Mid-Term Examinations' },
                                        { date: 'Apr 25', event: 'Project Submissions' },
                                        { date: 'May 10', event: 'End Semester Examinations' }
                                    ].map((item, i) => (
                                        <li key={i} className="flex">
                                            <div className="w-16 font-bold text-accent shrink-0">{item.date}</div>
                                            <div className="text-muted-foreground">{item.event}</div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Resources & Regulations */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-3xl border border-border hover:shadow-xl transition-all">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                            <BookOpen className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-4">Curriculum & Syllabus</h3>
                        <p className="text-muted-foreground mb-6 text-sm">Detailed syllabus for all branches and semesters under the R-24 Regulation.</p>
                        <button className="flex items-center text-blue-600 font-bold text-sm hover:underline">
                            <span>View Syllabus</span>
                            <Download className="ml-2 h-4 w-4" />
                        </button>
                    </motion.div>

                    <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-3xl border border-border hover:shadow-xl transition-all">
                        <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-6">
                            <FileText className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-4">Exam Regulations</h3>
                        <p className="text-muted-foreground mb-6 text-sm">Rules regarding attendance, evaluation patterns, and grading systems.</p>
                        <button className="flex items-center text-orange-600 font-bold text-sm hover:underline">
                            <span>Download PDF</span>
                            <Download className="ml-2 h-4 w-4" />
                        </button>
                    </motion.div>

                    <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-3xl border border-border hover:shadow-xl transition-all">
                        <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-6">
                            <Award className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-4">Results Portal</h3>
                        <p className="text-muted-foreground mb-6 text-sm">Check your semester results, download grade cards and provisional certificates.</p>
                        <button className="flex items-center text-teal-600 font-bold text-sm hover:underline">
                            <span>Go to Results</span>
                            <GraduationCap className="ml-2 h-4 w-4" />
                        </button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default AcademicsPage;
