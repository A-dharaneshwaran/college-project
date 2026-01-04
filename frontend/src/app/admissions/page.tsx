'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, Upload, Send, CreditCard, ClipboardList } from 'lucide-react';

const AdmissionsPage = () => {
    const [activeTab, setActiveTab] = useState('process');

    const steps = [
        { title: 'Online Registration', desc: 'Fill the application form with basic details.', icon: FileText },
        { title: 'Document Upload', desc: 'Upload scanned copies of 10th & 12th marksheet.', icon: Upload },
        { title: 'Application Fee', desc: 'Pay the non-refundable processing fee online.', icon: CreditCard },
        { title: 'Status Tracking', desc: 'Track your application status via student dashboard.', icon: CheckCircle },
    ];

    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-primary py-20 text-white text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl font-bold font-heading mb-6 italic">Enrollment & <span className="text-accent underline decoration-2 underline-offset-4">Admissions</span></h1>
                    <p className="max-w-2xl mx-auto text-xl text-white/70">
                        Start your journey with Kathir College. Admissions for the academic year 2024-25 are now open.
                    </p>
                </div>
            </section>

            <section className="py-16 max-w-7xl mx-auto px-4">
                <div className="flex flex-center justify-center space-x-4 mb-16">
                    {['process', 'eligibility', 'apply'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === tab ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-muted text-primary/60 hover:bg-muted/80'}`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>

                {activeTab === 'process' && (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {steps.map((step, i) => (
                            <div key={i} className="relative text-center group">
                                {i < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 border-t-2 border-dashed border-primary/20 -z-10" />
                                )}
                                <div className="w-24 h-24 bg-white border-2 border-border rounded-full flex items-center justify-center mx-auto mb-6 group-hover:border-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                                    <step.icon className="h-10 w-10 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                                <p className="text-muted-foreground text-sm px-4">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'eligibility' && (
                    <div className="max-w-4xl mx-auto bg-white border border-border p-10 rounded-[2.5rem] shadow-xl">
                        <h2 className="text-3xl font-bold text-primary mb-8 flex items-center">
                            <ClipboardList className="mr-4 text-accent" />
                            Eligibility Criteria
                        </h2>
                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 mr-4 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-primary">Undergraduate Programs (B.Tech)</h4>
                                    <p className="text-muted-foreground">Minimum 60% aggregate in Physics, Chemistry & Mathematics in Class 12th board exams.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 mr-4 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-primary">Entrance Exam</h4>
                                    <p className="text-muted-foreground">Valid score in JEE Mains or KATHIR-CET (Institute's entrance test).</p>
                                </div>
                            </div>
                            <div className="flex items-start border-t border-border pt-6 mt-6">
                                <div className="w-full">
                                    <h4 className="font-bold text-primary mb-4">Fee Structure (Per Year)</h4>
                                    <table className="w-full text-left text-sm">
                                        <thead>
                                            <tr className="bg-muted">
                                                <th className="p-3 rounded-tl-xl text-primary font-bold">Category</th>
                                                <th className="p-3 rounded-tr-xl text-primary font-bold">Annual Fee</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className="border-b border-border">
                                                <td className="p-3 text-muted-foreground">Merit (JEE &gt; 95%)</td>
                                                <td className="p-3 font-bold text-primary">₹ 1,50,000</td>
                                            </tr>
                                            <tr className="border-b border-border">
                                                <td className="p-3 text-muted-foreground">General Admission</td>
                                                <td className="p-3 font-bold text-primary">₹ 2,25,000</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'apply' && (
                    <div className="max-w-3xl mx-auto bg-white border border-border p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-2 bg-accent h-full" />
                        <h2 className="text-3xl font-bold text-primary mb-10 italic">Online Application Form</h2>
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-primary/60 uppercase">Full Name</label>
                                    <input type="text" className="w-full border-b-2 border-border focus:border-primary outline-none py-2 transition-all" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-primary/60 uppercase">Email Address</label>
                                    <input type="email" className="w-full border-b-2 border-border focus:border-primary outline-none py-2 transition-all" placeholder="john@example.com" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-primary/60 uppercase">Phone Number</label>
                                    <input type="tel" className="w-full border-b-2 border-border focus:border-primary outline-none py-2 transition-all" placeholder="+91 98765 43210" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-primary/60 uppercase">Preferred Department</label>
                                    <select className="w-full border-b-2 border-border focus:border-primary outline-none py-2 bg-transparent">
                                        <option>CS Engineering</option>
                                        <option>Electronics</option>
                                        <option>Mechanical</option>
                                        <option>Artificial Intelligence</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-4 pt-6">
                                <p className="text-sm font-bold text-primary/60 uppercase">Upload Academic Scorecard (12th)</p>
                                <div className="border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary transition-all cursor-pointer bg-muted/30">
                                    <Upload className="mx-auto h-10 w-10 text-primary/40 mb-3" />
                                    <p className="text-muted-foreground">Click to upload or drag and drop PDF (Max 5MB)</p>
                                </div>
                            </div>

                            <button className="w-full bg-primary text-white font-bold py-5 rounded-2xl flex items-center justify-center space-x-3 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 group">
                                <span>Submit Application</span>
                                <Send className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                            </button>
                        </form>
                    </div>
                )}
            </section>
        </div>
    );
};

export default AdmissionsPage;
