import React from 'react'
import { motion } from 'framer-motion'
import { Linkedin, Github, Twitter, Instagram, Star, Users } from 'lucide-react'

const Hero = () => {
    return (
        <section className="min-h-screen pt-32 pb-20 px-6 md:px-24 flex flex-col lg:flex-row items-center justify-between relative overflow-hidden bg-primary-cream">
            {/* Abstract background shapes */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-primary-gold/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-teal/5 rounded-full blur-3xl -z-10" />

            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="flex-1 z-10 text-center lg:text-left"
            >
                <h2 className="text-5xl md:text-7xl font-bold text-primary-navy leading-[1.1]">
                    Hy! I Am <br />
                    <span className="text-primary-gold">Siddhesh Nikam.</span>
                </h2>
                <p className="mt-8 text-xl text-primary-navy/70 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
                    Specializing in <span className="text-accent-teal font-medium">Data Analysis</span> and <span className="text-accent-teal font-medium">Pharma Reporting</span>. I turn complex datasets into strategic insights.
                </p>

                <div className="mt-12 flex flex-col sm:flex-row items-center gap-10 justify-center lg:justify-start">
                    <div className="flex items-center gap-4">
                        <span className="text-5xl font-bold text-accent-teal">02</span>
                        <div className="text-xs uppercase tracking-[0.2em] text-primary-navy/60 font-bold leading-tight">
                            Years <br /> Experience
                        </div>
                    </div>
                    <div className="h-12 w-px bg-primary-navy/10 hidden sm:block" />
                    <div className="flex flex-col">
                        <span className="text-2xl font-handwriting text-primary-gold italic">Creative</span>
                        <span className="text-lg text-primary-navy font-bold tracking-tight">Data Scientist & Analyst</span>
                    </div>
                </div>

                <div className="mt-16 flex items-center justify-center lg:justify-start gap-4">
                    {[
                        { icon: Linkedin, name: 'Linkedin' },
                        { icon: Github, name: 'Github' },
                        { icon: Twitter, name: 'Twitter' },
                        { icon: Instagram, name: 'Instagram' }
                    ].map((item, idx) => (
                        <motion.a
                            key={idx}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            href="#"
                            className="w-12 h-12 flex items-center justify-center rounded-full border border-primary-navy/10 text-primary-navy hover:bg-primary-gold hover:text-white hover:border-primary-gold transition-all shadow-sm bg-white/50 backdrop-blur-sm"
                        >
                            <item.icon size={20} />
                        </motion.a>
                    ))}
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="flex-1 relative mt-20 lg:mt-0 flex justify-center items-center"
            >
                <div className="relative w-[320px] h-[320px] md:w-[500px] md:h-[500px]">
                    {/* Background decoration */}
                    <div className="absolute inset-0 bg-primary-gold/10 rounded-full scale-110" />
                    <div className="absolute inset-0 border-2 border-dashed border-primary-gold/30 rounded-full animate-[spin_20s_linear_infinite]" />

                    {/* Profile Image Frame */}
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-8 rounded-full overflow-hidden border-[6px] border-white shadow-2xl bg-white z-10"
                    >
                        <img
                            src="/Images/profile_new.jpg"
                            alt="Siddhesh Nikam"
                            className="w-full h-full object-cover scale-110 translate-y-2"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "https://via.placeholder.com/500?text=Siddhesh+Nikam";
                            }}
                        />
                    </motion.div>

                    {/* Floating Badges */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-[15%] -right-12 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20"
                    >
                        <div className="w-10 h-10 rounded-full bg-primary-gold/20 flex items-center justify-center">
                            <Star size={20} className="text-primary-gold fill-primary-gold" />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-primary-navy">12k Reviews On</div>
                            <div className="flex text-primary-gold text-[10px] gap-0.5">
                                {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-primary-gold" />)}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute bottom-[15%] -left-12 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20"
                    >
                        <div className="flex -space-x-3">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
                                    <div className="w-full h-full bg-primary-navy/10 flex items-center justify-center">
                                        <Users size={12} className="text-primary-navy/30" />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div>
                            <div className="text-sm font-bold text-primary-navy">500+</div>
                            <div className="text-[10px] text-primary-navy/60 font-bold uppercase tracking-wider">Satisfied Clients</div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    )
}

export default Hero
