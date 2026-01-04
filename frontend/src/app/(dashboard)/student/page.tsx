'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, Clock, Award, FileText, AlertCircle } from 'lucide-react';

const StudentDashboard = () => {
    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-white p-8 rounded-[2rem] border border-border flex justify-between items-center shadow-sm">
                <div>
                    <h1 className="text-3xl font-bold text-primary mb-2">Hello, Rahul! 👋</h1>
                    <p className="text-muted-foreground">B.Tech CSE • 3rd Year • Sem 6</p>
                </div>
                <div className="text-right hidden md:block">
                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Attendance</div>
                    <div className="text-4xl font-bold text-emerald-600">85%</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Timetable/Classes */}
                    <div className="bg-white rounded-3xl border border-border p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-primary mb-6 flex items-center">
                            <Clock className="mr-2 text-accent" />
                            Today's Schedule
                        </h2>
                        <div className="space-y-4">
                            {[
                                { time: '09:30 AM', subject: 'Cloud Computing', room: 'LH-101', type: 'Lecture' },
                                { time: '11:00 AM', subject: 'Machine Learning', room: 'Lab-A', type: 'Lab' },
                                { time: '02:00 PM', subject: 'Web Technologies', room: 'LH-101', type: 'Lecture' }
                            ].map((cls, i) => (
                                <div key={i} className="flex items-center p-4 bg-muted/30 rounded-2xl hover:bg-muted/50 transition-all border border-transparent hover:border-border">
                                    <div className="w-24 font-bold text-primary">{cls.time}</div>
                                    <div className="flex-1">
                                        <div className="font-bold text-primary">{cls.subject}</div>
                                        <div className="text-xs text-muted-foreground">{cls.room}</div>
                                    </div>
                                    <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${cls.type === 'Lab' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                        {cls.type}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Assignments */}
                    <div className="bg-white rounded-3xl border border-border p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-primary mb-6 flex items-center">
                            <FileText className="mr-2 text-accent" />
                            Pending Assignments
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { subject: 'Cloud Computing', title: 'AWS EC2 Setup Report', due: 'Tomorrow' },
                                { subject: 'Web Tech', title: 'React Component Lifecycle', due: 'Jan 15' }
                            ].map((asg, i) => (
                                <div key={i} className="p-5 border border-border rounded-2xl bg-orange-50/50">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-bold text-orange-600 uppercase bg-orange-100 px-2 py-0.5 rounded">{asg.subject}</span>
                                        <span className="text-xs font-bold text-red-500">{asg.due}</span>
                                    </div>
                                    <h3 className="font-bold text-primary">{asg.title}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-8">
                    {/* Notifications */}
                    <div className="bg-primary/5 rounded-3xl p-6 border border-primary/10">
                        <h3 className="font-bold text-primary mb-4 flex items-center">
                            <AlertCircle className="h-5 w-5 mr-2" />
                            Notices
                        </h3>
                        <ul className="space-y-4">
                            <li className="text-sm">
                                <span className="block font-bold text-primary mb-1">Exam Fee Deadline Extended</span>
                                <span className="block text-muted-foreground text-xs">Due date is now Jan 20th.</span>
                            </li>
                            <li className="text-sm border-t border-primary/10 pt-4">
                                <span className="block font-bold text-primary mb-1">New Library Books</span>
                                <span className="block text-muted-foreground text-xs">Latest editions of AI textbooks available.</span>
                            </li>
                        </ul>
                    </div>

                    {/* Results Quick View */}
                    <div className="bg-gradient-to-br from-primary to-blue-900 rounded-3xl p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="font-bold mb-4 flex items-center">
                                <Award className="h-5 w-5 mr-2 text-accent" />
                                Last Sem SGPA
                            </h3>
                            <div className="text-5xl font-black mb-2">9.2</div>
                            <p className="text-white/60 text-xs">Great job! You are in the top 5%.</p>
                            <button className="mt-6 w-full py-2 bg-white/10 border border-white/20 rounded-xl font-bold text-sm hover:bg-white hover:text-primary transition-all">
                                View Full Results
                            </button>
                        </div>
                        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-accent rounded-full opacity-20 blur-2xl" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
