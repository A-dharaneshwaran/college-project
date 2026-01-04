'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Users, Building2, Award, Zap, BookOpen, Handshake, FlaskConical } from 'lucide-react';

export default function Home() {
  const stats = [
    { label: 'Students Enrolled', value: '5000+', icon: Users },
    { label: 'Expert Faculty', value: '250+', icon: GraduationCap },
    { label: 'Placement Rate', value: '98%', icon: Handshake },
    { label: 'Industry Partners', value: '100+', icon: Building2 },
  ];

  return (
    <div className="overflow-hidden bg-background">
      {/* Hero Section with ID Card Aesthetic */}
      <section className="relative min-h-screen flex items-center pt-24 pb-32">
        <div className="absolute inset-0 z-0 bg-id-gradient overflow-hidden">
          <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          <Image
            src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Campus"
            fill
            className="object-cover opacity-40 mix-blend-overlay"
            priority
          />
        </div>

        {/* The Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10 rotate-180">
          <svg className="relative block w-[calc(100%+1.3px)] h-[150px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
          </svg>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-accent/20 border-2 border-accent/30 text-accent mb-8 backdrop-blur-md">
                <Award className="h-5 w-5" />
                <span className="text-sm font-black uppercase tracking-widest">Autonomous Institution • NAAC A+</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black font-heading mb-8 leading-[0.9] tracking-tighter">
                Excellence in <br />
                <span className="text-accent underline decoration-8 decoration-accent/30">Education</span>
              </h1>
              <p className="text-2xl text-white/90 mb-12 leading-relaxed max-w-xl font-medium">
                Shaping the tech leaders of tomorrow through innovation, research, and holistic development.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <Link href="/admissions" className="btn-accent text-lg px-10 py-5 flex items-center justify-center space-x-3 shadow-2xl shadow-accent/20">
                  <span className="font-extrabold uppercase tracking-wide">Start Your Journey</span>
                  <ArrowRight className="h-6 w-6" />
                </Link>
                <Link href="/about" className="px-10 py-5 bg-white/10 backdrop-blur-xl border-2 border-white/20 text-white font-black rounded-xl hover:bg-white/20 transition-all flex items-center justify-center uppercase tracking-wide">
                  Browse Programs
                </Link>
              </div>
            </motion.div>

            {/* ID Card Inspired Floating Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative p-1 bg-white/20 backdrop-blur-3xl rounded-[2.5rem] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
                <div className="bg-white rounded-[2.2rem] overflow-hidden p-8 shadow-inner">
                  <div className="flex justify-between items-start mb-8">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
                        <GraduationCap className="h-10 w-10 text-accent" />
                      </div>
                      <div>
                        <div className="text-2xl font-black text-primary leading-none">KATHIR</div>
                        <div className="text-[10px] text-secondary font-bold tracking-widest uppercase">College of Engineering</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">ID CARD</div>
                      <div className="text-xl font-bold text-primary">2024–2028</div>
                    </div>
                  </div>

                  <div className="aspect-[4/3] relative rounded-3xl overflow-hidden mb-8 border-4 border-secondary/20">
                    <Image src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80" alt="Students" fill className="object-cover" />
                  </div>

                  <div className="space-y-4">
                    <div className="h-4 bg-muted rounded-full w-full" />
                    <div className="h-4 bg-muted rounded-full w-3/4" />
                    <div className="flex justify-between pt-4 border-t border-border">
                      <div className="text-center">
                        <div className="text-2xl font-black text-primary">50k+</div>
                        <div className="text-[10px] uppercase font-bold text-muted-foreground">Alumni</div>
                      </div>
                      <div className="text-center border-x border-border px-8">
                        <div className="text-2xl font-black text-primary">98%</div>
                        <div className="text-[10px] uppercase font-bold text-muted-foreground">Placements</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-black text-primary">A++</div>
                        <div className="text-[10px] uppercase font-bold text-muted-foreground">Grade</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Accreditations */}
      <section className="py-16 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <div className="flex flex-col items-center">
              <span className="font-black text-4xl text-primary mb-1 tracking-tighter">AICTE</span>
              <span className="text-[10px] uppercase font-black tracking-[0.3em] text-secondary">Approved</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-black text-4xl text-primary mb-1 tracking-tighter">NBA</span>
              <span className="text-[10px] uppercase font-black tracking-[0.3em] text-secondary">Accredited</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-black text-4xl text-primary mb-1 tracking-tighter">NAAC A+</span>
              <span className="text-[10px] uppercase font-black tracking-[0.3em] text-secondary">Certified</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-black text-4xl text-primary mb-1 tracking-tighter">ISO</span>
              <span className="text-[10px] uppercase font-black tracking-[0.3em] text-secondary">9001:2015</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="academic-card p-10 flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 bg-primary/5 rounded-[2rem] flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-500">
                  <stat.icon className="h-10 w-10 text-primary group-hover:text-accent transition-colors duration-500" />
                </div>
                <div className="text-4xl font-black text-primary mb-2 tracking-tighter">{stat.value}</div>
                <div className="text-muted-foreground font-bold uppercase tracking-widest text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Using ID Card Curves */}
      <section className="py-32 relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 -skew-x-12 translate-x-1/4 overflow-hidden" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-end mb-20">
            <div className="max-w-2xl">
              <h2 className="text-secondary font-black uppercase tracking-[0.3em] text-sm mb-6">Academic Excellence</h2>
              <h1 className="text-5xl md:text-6xl font-black text-primary mb-8 leading-tight tracking-tighter">Why Choose <span className="text-accent underline decoration-4 underline-offset-8 decoration-accent/30">Kathir</span>?</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We blend traditional academic values with modern technological advancements to create a unique learning ecosystem.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Industry Ready',
                desc: 'Collaborations with Microsoft, IBM, and Google for hands-on experience.',
                icon: Handshake,
                color: 'text-blue-600'
              },
              {
                title: 'Research First',
                desc: 'State-of-the-art labs and funding for student-led innovation projects.',
                icon: FlaskConical,
                color: 'text-indigo-600'
              },
              {
                title: 'Global Network',
                desc: 'Active alumni network across 40+ countries and top Fortune 500 companies.',
                icon: Users,
                color: 'text-sky-600'
              }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -15 }}
                className="p-10 academic-card border-none shadow-xl hover:shadow-2xl hover:shadow-primary/10"
              >
                <div className={`w-16 h-16 rounded-3xl bg-muted flex items-center justify-center mb-8`}>
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-black text-primary mb-4 tracking-tight">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-medium">{item.desc}</p>
                <div className="mt-8 flex items-center text-primary font-bold group-hover:translate-x-2 transition-transform cursor-pointer">
                  <span>Learn More</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
