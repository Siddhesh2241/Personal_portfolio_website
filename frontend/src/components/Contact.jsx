import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, User, MessageSquare, CheckCircle, Linkedin, Twitter } from 'lucide-react'
import axios from 'axios'

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState('idle')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('loading')
        try {
            await axios.post('http://localhost:5000/api/contact', formData)
            setStatus('success')
            setFormData({ name: '', email: '', message: '' })
            setTimeout(() => setStatus('idle'), 5000)
        } catch (error) {
            console.error("Error sending message:", error)
            setStatus('error')
            setTimeout(() => setStatus('idle'), 5000)
        }
    }

    return (
        <section id="contact" className="py-32 px-6 md:px-24 bg-primary-navy text-white relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-gold/10 rounded-full blur-[120px] -mr-80 -mt-80" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-teal/10 rounded-full blur-[100px] -ml-40 -mb-40" />

            <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                    >
                        <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight italic">
                            Let's craft <br />
                            <span className="text-primary-gold font-outfit not-italic">Something Great.</span>
                        </h2>
                        <p className="text-white/60 text-xl font-light max-w-md mb-16 leading-relaxed">
                            Seeking data science opportunities or collaborations in the pharma tech space? Let's connect and solve some problems.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div className="flex items-center gap-5 group">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary-gold transition-all duration-300">
                                    <Mail className="text-primary-gold group-hover:text-white" size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">Email</p>
                                    <p className="text-lg font-medium">siddhesh.nikam@example.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                                <Linkedin size={20} className="text-white/60" />
                            </a>
                            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                                <Twitter size={20} className="text-white/60" />
                            </a>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white rounded-[40px] p-8 md:p-16 shadow-2xl relative overflow-hidden"
                >
                    {status === 'success' ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center text-primary-navy">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-24 h-24 rounded-full bg-accent-teal/10 flex items-center justify-center mb-8"
                            >
                                <CheckCircle size={48} className="text-accent-teal" />
                            </motion.div>
                            <h3 className="text-3xl font-bold mb-4">Inquiry Received!</h3>
                            <p className="text-primary-navy/60 text-lg">I've received your message and will reach out shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-bold text-primary-navy/40 ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-navy/20" size={20} />
                                    <input
                                        type="text"
                                        placeholder="e.g. John Doe"
                                        required
                                        className="w-full bg-primary-cream border-2 border-transparent focus:border-primary-gold rounded-2xl py-5 pl-14 pr-6 text-primary-navy placeholder:text-primary-navy/20 outline-none transition-all font-medium"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-bold text-primary-navy/40 ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-navy/20" size={20} />
                                    <input
                                        type="email"
                                        placeholder="e.g. john@company.com"
                                        required
                                        className="w-full bg-primary-cream border-2 border-transparent focus:border-primary-gold rounded-2xl py-5 pl-14 pr-6 text-primary-navy placeholder:text-primary-navy/20 outline-none transition-all font-medium"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-bold text-primary-navy/40 ml-1">Message</label>
                                <div className="relative">
                                    <MessageSquare className="absolute left-5 top-6 text-primary-navy/20" size={20} />
                                    <textarea
                                        placeholder="Tell me about your project..."
                                        required
                                        rows="5"
                                        className="w-full bg-primary-cream border-2 border-transparent focus:border-primary-gold rounded-2xl py-5 pl-14 pr-6 text-primary-navy placeholder:text-primary-navy/20 outline-none transition-all font-medium resize-none"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={status === 'loading'}
                                className="w-full bg-primary-navy text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-4 hover:bg-primary-gold transition-all shadow-xl shadow-primary-navy/10"
                            >
                                {status === 'loading' ? 'Encrypting & Sending...' : (
                                    <>
                                        Initialize Connection <Send size={20} />
                                    </>
                                )}
                            </motion.button>
                        </form>
                    )}
                </motion.div>
            </div>
        </section>
    )
}

export default Contact
