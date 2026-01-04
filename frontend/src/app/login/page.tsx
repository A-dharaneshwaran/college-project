'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Landmark, Lock, Mail, ArrowRight } from 'lucide-react';

const LoginPage = () => {
    const [role, setRole] = useState('student');

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Visual */}
            <div className="hidden lg:flex w-1/2 bg-primary relative overflow-hidden flex-col justify-center px-12 text-white">
                <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[80%] h-[80%] bg-accent rounded-full blur-[150px]" />
                    <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-secondary rounded-full blur-[120px]" />
                </div>

                <div className="relative z-10 max-w-lg">
                    <Link href="/" className="flex items-center space-x-3 mb-16">
                        <div className="bg-white/10 p-2 rounded-xl border border-white/20 shadow-lg px-3">
                            <span className="text-accent font-black text-2xl">KCE</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold tracking-tight">KATHIR</span>
                            <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Portal Access</span>
                        </div>
                    </Link>

                    <h1 className="text-5xl font-bold font-heading mb-8 leading-tight">
                        Manage Your <br />
                        <span className="text-accent underline">Academic Life</span> in One Place.
                    </h1>
                    <p className="text-xl text-white/60 mb-12">
                        Secure login for students, faculty, and administrative staff. Experience the digitized campus.
                    </p>

                    <div className="flex items-center space-x-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => (
                                <div
                                    key={i}
                                    className="w-10 h-10 rounded-full border-2 border-primary bg-muted bg-cover"
                                    style={{ backgroundImage: `url('https://i.pravatar.cc/100?img=${i * 5}')` }}
                                />
                            ))}
                        </div>
                        <p className="text-sm font-bold text-white/80">Joined by 5,000+ users</p>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center px-8 md:px-24">
                <div className="max-w-md w-full mx-auto">
                    <div className="lg:hidden flex items-center space-x-3 mb-12">
                        <span className="text-accent bg-primary px-3 py-1 rounded-lg font-black italic">KCE</span>
                        <span className="text-xl font-bold">KATHIR</span>
                    </div>

                    <h2 className="text-4xl font-bold text-primary mb-4 italic">Sign In</h2>
                    <p className="text-muted-foreground mb-10">Select your role and enter your credentials to access your dashboard.</p>

                    {/* Role Selector */}
                    <div className="flex p-1 bg-muted rounded-2xl mb-10">
                        {['student', 'faculty', 'admin'].map((r) => (
                            <button
                                key={r}
                                onClick={() => setRole(r)}
                                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all capitalize ${role === r ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground hover:text-primary'}`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>

                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-primary/60 uppercase">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/30" />
                                <input
                                    type="email"
                                    className="w-full border-b-2 border-border focus:border-primary outline-none py-3 pl-8 transition-all"
                                    placeholder="name@kathir.edu.in"
                                    autoComplete="username"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <label className="text-xs font-bold text-primary/60 uppercase">Password</label>
                                <a href="#" className="text-[10px] font-bold text-accent uppercase hover:text-primary transition-all">Forgot?</a>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/30" />
                                <input
                                    type="password"
                                    className="w-full border-b-2 border-border focus:border-primary outline-none py-3 pl-8 transition-all"
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
                            <label htmlFor="remember" className="ml-2 text-sm text-muted-foreground">Keep me signed in</label>
                        </div>

                        <Link
                            href={`/${role}`}
                            className="w-full bg-primary text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-3 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 group"
                        >
                            <span>Login to Dashboard</span>
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-all" />
                        </Link>
                    </form>

                    <p className="mt-10 text-center text-sm text-muted-foreground">
                        Don't have an account? <Link href="/admissions" className="text-primary font-bold hover:underline">Apply Now</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
