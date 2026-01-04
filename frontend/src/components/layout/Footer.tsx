import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Landmark } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-24 pb-12 relative overflow-hidden">
            {/* Background Accent from ID card */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-secondary to-accent opacity-50" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    {/* College Info */}
                    <div>
                        <div className="flex items-center space-x-4 mb-8">
                            <div className="bg-white/10 p-2 rounded-xl border border-white/20">
                                <span className="text-accent font-black text-xl">KCE</span>
                            </div>
                            <div>
                                <span className="text-2xl font-black block leading-none">KATHIR</span>
                                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent">College of Engineering</span>
                            </div>
                        </div>
                        <p className="text-white/60 mb-8 leading-relaxed font-medium">
                            Empowering future engineers through quality technical education. A premier autonomous institution committed to academic excellence and industry relevance.
                        </p>
                        <div className="flex space-x-3">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="bg-white/5 border border-white/10 p-2.5 rounded-xl hover:bg-accent hover:text-primary transition-all duration-300 transform hover:-translate-y-1">
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-black mb-8 uppercase tracking-widest text-accent">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About Us', 'Admissions', 'Placements', 'Alumni', 'Contact Us'].map((link) => (
                                <li key={link}>
                                    <Link href={`/${link.toLowerCase().replace(' ', '-')}`} className="text-white/60 hover:text-white font-bold transition-all flex items-center group">
                                        <div className="w-0 group-hover:w-3 h-[2px] bg-accent mr-0 group-hover:mr-2 transition-all duration-300" />
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-black mb-8 uppercase tracking-widest text-accent">Inquiries</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start space-x-4 group">
                                <MapPin className="h-6 w-6 text-accent shrink-0 group-hover:scale-110 transition-transform" />
                                <span className="text-white/60 font-medium">123 Educational Blvd, Tech City, Knowledge State, 560001</span>
                            </li>
                            <li className="flex items-center space-x-4 group">
                                <Phone className="h-6 w-6 text-accent shrink-0 group-hover:scale-110 transition-transform" />
                                <span className="text-white/60 font-medium">+91 80 1234 5678</span>
                            </li>
                            <li className="flex items-center space-x-4 group">
                                <Mail className="h-6 w-6 text-accent shrink-0 group-hover:scale-110 transition-transform" />
                                <span className="text-white/60 font-medium">info@kathir.edu.in</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-black mb-8 uppercase tracking-widest text-accent">Campus News</h4>
                        <p className="text-white/60 mb-6 font-medium">Subscribe for admission alerts and placement updates.</p>
                        <form className="space-y-4">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 focus:outline-none focus:border-accent font-medium text-white placeholder:text-white/30"
                            />
                            <button className="w-full bg-accent text-primary font-black py-4 rounded-xl hover:bg-white transition-all duration-300 shadow-xl shadow-accent/10 uppercase tracking-widest text-sm">
                                Subscribe Now
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-white/40 text-sm font-bold">© {new Date().getFullYear()} Kathir College of Engineering. All Rights Reserved.</p>
                    <div className="flex space-x-8 text-[10px] font-black uppercase tracking-widest text-white/30">
                        <a href="#" className="hover:text-accent">Privacy Policy</a>
                        <a href="#" className="hover:text-accent">Terms of Use</a>
                        <a href="#" className="hover:text-accent">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
