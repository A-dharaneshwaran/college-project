'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, ArrowRight, Bell } from 'lucide-react';

const EventsPage = () => {
    const upcomingEvents = [
        {
            title: 'Kathir Tech Fest 2024',
            date: 'Oct 15-17',
            time: '09:00 AM',
            location: 'Main Auditorium',
            category: 'Technical',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
            description: 'The biggest annual technical festival with hackathons, robotics, and coding challenges.'
        },
        {
            title: 'International Conference on AI',
            date: 'Mar 10',
            time: '10:00 AM',
            location: 'Seminar Hall A',
            category: 'Academic',
            image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=800&q=80',
            description: 'Leading experts from around the world discuss the future of Artificial Intelligence.'
        },
        {
            title: 'Cultural Night "Sanskriti"',
            date: 'Apr 05',
            time: '06:00 PM',
            location: 'Open Air Theatre',
            category: 'Cultural',
            image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
            description: 'A night of music, dance, and drama showcasing the diverse talent of Kathir.'
        }
    ];

    const newsUpdates = [
        { date: 'Aug 10, 2024', title: 'Kathir ranked #5 in Regional Engineering Rankings' },
        { date: 'Aug 05, 2024', title: 'CSE Dept signs MoU with Industry for Cloud curriculum' },
        { date: 'Jul 28, 2024', title: 'Applications open for Research Internship Program' },
        { date: 'Jul 15, 2024', title: 'Alumni Meet 2024 concluded with 500+ attendees' },
    ];

    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-primary py-20 text-white text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl font-bold font-heading mb-6 italic">Events & <span className="text-accent underline decoration-2 underline-offset-4">News</span></h1>
                    <p className="max-w-2xl mx-auto text-xl text-white/70">
                        Stay updated with the latest happenings, workshops, and celebrations at Kathir.
                    </p>
                </div>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Upcoming Events Column */}
                    <div className="lg:col-span-2 space-y-12">
                        <h2 className="text-3xl font-bold text-primary mb-8 flex items-center">
                            <Calendar className="mr-3 text-accent" />
                            Upcoming Events
                        </h2>

                        {upcomingEvents.map((event, i) => (
                            <motion.div
                                key={event.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-[2rem] overflow-hidden border border-border shadow-lg flex flex-col md:flex-row group"
                            >
                                <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden">
                                    <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-primary">
                                        {event.category}
                                    </div>
                                </div>
                                <div className="md:w-3/5 p-8 flex flex-col justify-center">
                                    <div className="flex items-center space-x-4 mb-4 text-sm text-muted-foreground font-medium">
                                        <span className="flex items-center text-accent font-bold"><Calendar className="h-4 w-4 mr-1" /> {event.date}</span>
                                        <span className="flex items-center"><Clock className="h-4 w-4 mr-1" /> {event.time}</span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">{event.title}</h3>
                                    <p className="text-muted-foreground mb-6 line-clamp-2">{event.description}</p>

                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex items-center text-xs font-bold text-muted-foreground uppercase">
                                            <MapPin className="h-3 w-3 mr-1" /> {event.location}
                                        </div>
                                        <button className="flex items-center text-primary font-bold text-sm group-hover:translate-x-1 transition-transform">
                                            Register <ArrowRight className="h-4 w-4 ml-1" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* News Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-muted/30 p-8 rounded-[2rem] border border-border sticky top-24">
                            <h2 className="text-2xl font-bold text-primary mb-6 flex items-center">
                                <Bell className="mr-3 text-accent" />
                                Latest News
                            </h2>
                            <div className="space-y-6">
                                {newsUpdates.map((news, i) => (
                                    <div key={i} className="pb-6 border-b border-border last:border-0 last:pb-0">
                                        <div className="text-xs font-bold text-accent uppercase mb-2">{news.date}</div>
                                        <h3 className="text-base font-bold text-primary hover:text-blue-600 cursor-pointer transition-colors leading-snug">
                                            {news.title}
                                        </h3>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-8 py-3 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all">
                                View All Archives
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EventsPage;
