'use client';

import React from 'react';
import { Users, BookOpen, Calendar, Upload, ClipboardCheck } from 'lucide-react';

const FacultyDashboard = () => {
    return (
        <div className="space-y-8">
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'My Classes', value: '4', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Total Students', value: '240', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'Pending Evaluations', value: '12', icon: ClipboardCheck, color: 'text-orange-600', bg: 'bg-orange-50' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-border shadow-sm flex items-center space-x-4">
                        <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon className="h-6 w-6" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-primary">{stat.value}</div>
                            <div className="text-sm text-muted-foreground">{stat.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Class Schedule */}
                <div className="bg-white rounded-3xl border border-border p-8 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-primary">Today's Lectures</h2>
                        <button className="text-xs font-bold text-accent bg-primary px-3 py-1 rounded-full">Add Extra Class</button>
                    </div>
                    <div className="space-y-4">
                        {[
                            { time: '09:30 AM', class: 'IV Year CSE A', subject: 'Cloud Computing', room: 'LH-101' },
                            { time: '11:00 AM', class: 'III Year CSE B', subject: 'Machine Learning', room: 'Lab-A' },
                            { time: '02:00 PM', class: 'IV Year CSE A', subject: 'Project Review', room: 'Project Lab' }
                        ].map((cls, i) => (
                            <div key={i} className="flex items-center p-4 border border-border rounded-2xl hover:bg-muted/30 transition-all">
                                <div className="w-20 font-bold text-primary shrink-0">{cls.time}</div>
                                <div className="w-1 h-8 bg-accent rounded-full mx-4" />
                                <div>
                                    <div className="font-bold text-primary">{cls.subject}</div>
                                    <div className="text-xs text-muted-foreground">{cls.class} • {cls.room}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-3xl border border-border p-8 shadow-sm">
                    <h2 className="text-xl font-bold text-primary mb-6">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <button className="p-6 rounded-2xl bg-muted/30 border border-border hover:bg-primary hover:text-white hover:border-primary transition-all group flex flex-col items-center justify-center text-center">
                            <Upload className="h-8 w-8 mb-3 text-primary group-hover:text-white" />
                            <span className="font-bold text-sm">Upload Material</span>
                        </button>
                        <button className="p-6 rounded-2xl bg-muted/30 border border-border hover:bg-primary hover:text-white hover:border-primary transition-all group flex flex-col items-center justify-center text-center">
                            <ClipboardCheck className="h-8 w-8 mb-3 text-primary group-hover:text-white" />
                            <span className="font-bold text-sm">Post Assignment</span>
                        </button>
                        <button className="p-6 rounded-2xl bg-muted/30 border border-border hover:bg-primary hover:text-white hover:border-primary transition-all group flex flex-col items-center justify-center text-center">
                            <Users className="h-8 w-8 mb-3 text-primary group-hover:text-white" />
                            <span className="font-bold text-sm">Mark Attendance</span>
                        </button>
                        <button className="p-6 rounded-2xl bg-muted/30 border border-border hover:bg-primary hover:text-white hover:border-primary transition-all group flex flex-col items-center justify-center text-center">
                            <Calendar className="h-8 w-8 mb-3 text-primary group-hover:text-white" />
                            <span className="font-bold text-sm">Schedule Test</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FacultyDashboard;
