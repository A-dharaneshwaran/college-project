'use client';

import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-primary py-20 text-white text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl font-bold font-heading mb-6 italic">Get In <span className="text-accent underline decoration-2 underline-offset-4">Touch</span></h1>
                    <p className="max-w-2xl mx-auto text-xl text-white/70">
                        We'd love to hear from you. Reach out to us for any queries or assistance.
                    </p>
                </div>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-bold text-primary mb-8">Contact Information</h2>
                        <div className="space-y-8">
                            <div className="flex items-start space-x-6">
                                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center shrink-0">
                                    <MapPin className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-primary mb-2">Campus Address</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Kathir College of Engineering,<br />
                                        123 Educational Blvd, Tech City,<br />
                                        Knowledge State, 560001
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6">
                                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center shrink-0">
                                    <Phone className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-primary mb-2">Phone Numbers</h3>
                                    <p className="text-muted-foreground">Main Office: +91 80 1234 5678</p>
                                    <p className="text-muted-foreground">Admissions: +91 80 8765 4321</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6">
                                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center shrink-0">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-primary mb-2">Email Addresses</h3>
                                    <p className="text-muted-foreground">General: info@kathir.edu.in</p>
                                    <p className="text-muted-foreground">Admissions: admissions@kathir.edu.in</p>
                                </div>
                            </div>
                        </div>

                        {/* Google Map Embed Placeholder */}
                        <div className="mt-12 h-64 bg-muted rounded-2xl overflow-hidden border border-border">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.003673072233!2d77.6355!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzgnMDcuOCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                            />
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-border">
                        <h2 className="text-3xl font-bold text-primary mb-8">Send Message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-primary/60 uppercase">First Name</label>
                                    <input type="text" className="w-full bg-muted border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-primary/60 uppercase">Last Name</label>
                                    <input type="text" className="w-full bg-muted border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-primary/60 uppercase">Email Address</label>
                                <input type="email" className="w-full bg-muted border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none" placeholder="john@example.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-primary/60 uppercase">Subject</label>
                                <select className="w-full bg-muted border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none">
                                    <option>General Inquiry</option>
                                    <option>Admissions</option>
                                    <option>Placements</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-primary/60 uppercase">Message</label>
                                <textarea className="w-full bg-muted border-none rounded-xl px-4 py-3 h-32 resize-none focus:ring-2 focus:ring-primary/20 outline-none" placeholder="How can we help you?"></textarea>
                            </div>

                            <button className="w-full bg-primary text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl">
                                <span>Send Message</span>
                                <Send className="h-4 w-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
