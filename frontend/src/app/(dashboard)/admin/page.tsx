'use client';

import React from 'react';
import {
    Users,
    GraduationCap,
    Briefcase,
    FileText,
    ArrowUpRight,
    Clock,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
    const stats = [
        { label: 'Total Students', value: '5,240', change: '+12%', icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Faculty Members', value: '248', change: '+3%', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
        { label: 'Placements 2024', value: '890', change: '+24%', icon: Briefcase, color: 'text-orange-600', bg: 'bg-orange-50' },
        { label: 'Applications', value: '1,420', change: '+8%', icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    ];

    const recentApplications = [
        { id: '1', name: 'Alice Smith', course: 'B.Tech CSE', status: 'Pending', time: '2 mins ago' },
        { id: '2', name: 'Bob Johnson', course: 'B.Tech ECE', status: 'Approved', time: '1 hour ago' },
        { id: '3', name: 'Charlie Davis', course: 'B.Tech AI&ML', status: 'Rejected', time: '3 hours ago' },
        { id: '4', name: 'David Wilson', course: 'B.Tech IT', status: 'Pending', time: 'Yesterday' },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-primary rounded-[2rem] p-8 text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold mb-2">Welcome back, Administrator!</h1>
                    <p className="text-white/70">Here's what happening across Kathir College today. You have 3 pending tasks.</p>
                </div>
                <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 pointer-events-none">
                    <div className="absolute right-[-20%] top-[-20%] w-full h-full bg-accent rounded-full blur-[100px]" />
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                            <div className="flex items-center text-xs font-bold text-emerald-600">
                                <ArrowUpRight className="h-3 w-3 mr-1" />
                                {stat.change}
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-primary mb-1">{stat.value}</h3>
                        <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Applications Table */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-border overflow-hidden shadow-sm">
                    <div className="p-6 border-b border-border flex justify-between items-center">
                        <h3 className="font-bold text-primary">Recent Admissions</h3>
                        <button className="text-primary/60 text-xs font-bold hover:text-primary">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-muted/50 border-b border-border">
                                    <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground">Student Name</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground">Course</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground">Applied</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {recentApplications.map((app) => (
                                    <tr key={app.id} className="hover:bg-muted/30 transition-all">
                                        <td className="px-6 py-4 font-bold text-primary">{app.name}</td>
                                        <td className="px-6 py-4 text-muted-foreground text-sm">{app.course}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${app.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                                                app.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                                    'bg-orange-100 text-orange-700'
                                                }`}>
                                                {app.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-muted-foreground text-xs flex items-center">
                                            <Clock className="h-3 w-3 mr-1" />
                                            {app.time}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Notices / Action Panel */}
                <div className="space-y-6">
                    <div className="bg-white rounded-3xl border border-border p-6 shadow-sm">
                        <h3 className="font-bold text-primary mb-6">Upcoming Events</h3>
                        <div className="space-y-6">
                            {[
                                { title: 'Kathir Fest 2024', date: 'Oct 12', type: 'Event', color: 'bg-blue-600' },
                                { title: 'Mid-Sem Examination', date: 'Nov 20', type: 'Academic', color: 'bg-purple-600' },
                                { title: 'Alumni Meetup', date: 'Dec 05', type: 'Social', color: 'bg-orange-600' }
                            ].map((event, i) => (
                                <div key={i} className="flex items-start space-x-4">
                                    <div className="text-center w-12 shrink-0">
                                        <div className="text-xs font-bold text-muted-foreground uppercase">{event.date.split(' ')[0]}</div>
                                        <div className="text-xl font-bold text-primary">{event.date.split(' ')[1]}</div>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-primary mb-1">{event.title}</h4>
                                        <span className={`text-[10px] text-white px-2 py-0.5 rounded font-bold uppercase ${event.color}`}>{event.type}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-8 py-3 border border-border rounded-xl text-primary font-bold text-sm hover:bg-muted transition-all">
                            View Calendar
                        </button>
                    </div>

                    <div className="bg-accent/10 border border-accent/20 rounded-3xl p-6 relative overflow-hidden">
                        <div className="relative z-10">
                            <h4 className="font-bold text-primary mb-2">Need Help?</h4>
                            <p className="text-sm text-primary/70 mb-4">Contact IT support if you face any issues with the portal.</p>
                            <button className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-lg">Open Ticket</button>
                        </div>
                        <AlertCircle className="absolute bottom-[-20px] right-[-20px] h-32 w-32 text-accent opacity-20 pointer-events-none" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
