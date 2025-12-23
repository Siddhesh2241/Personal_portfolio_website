import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Layers, ArrowUpRight } from 'lucide-react'
import axios from 'axios'

const Projects = () => {
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/projects')
                setProjects(response.data)
            } catch (error) {
                console.error("Error fetching projects:", error)
                setProjects([
                    {
                        id: 1,
                        title: "Pharma Sales Dashboard",
                        tech: ["Power BI", "SQL", "Excel"],
                        description: "A comprehensive dashboard analyzing regional sales performance and rep achievement for a leading pharmaceutical firm.",
                        link: "https://github.com/siddhesh-nikam/pharma-dashboard"
                    },
                    {
                        id: 2,
                        title: "Clinical Trial Predictive Model",
                        tech: ["Python", "Pandas", "Scikit"],
                        description: "Predictive analysis for clinical trial patient recruitment success rates using historical site and patient data.",
                        link: "https://github.com/siddhesh-nikam/clinical-analysis"
                    }
                ])
            } finally {
                setLoading(false)
            }
        }
        fetchProjects()
    }, [])

    return (
        <section id="projects" className="py-32 px-6 md:px-24 bg-primary-cream">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-primary-navy mb-6 text-center md:text-left">Featured Case Studies</h2>
                        <div className="w-24 h-1.5 bg-primary-gold rounded-full md:mx-0 mx-auto"></div>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="text-primary-navy/60 max-w-md text-lg font-light md:text-right text-center"
                    >
                        Detailed work demonstrating technical proficiency in data engineering and domain-specific analytics.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative bg-white rounded-[40px] overflow-hidden border border-primary-navy/5 shadow-xl hover:shadow-2xl transition-all duration-700"
                        >
                            <div className="aspect-[16/9] bg-primary-navy/5 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-primary-gold/5 group-hover:scale-110 transition-transform duration-1000" />
                                <Layers size={80} className="text-primary-navy/10 group-hover:scale-110 transition-transform duration-700" />

                                <div className="absolute inset-0 bg-primary-navy/60 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-sm flex items-center justify-center gap-6">
                                    <motion.a
                                        whileHover={{ scale: 1.1 }}
                                        href={project.link} target="_blank" rel="noreferrer"
                                        className="p-4 bg-white rounded-full text-primary-navy hover:bg-primary-gold hover:text-white transition-all shadow-lg"
                                    >
                                        <Github size={24} />
                                    </motion.a>
                                    <motion.a
                                        whileHover={{ scale: 1.1 }}
                                        href="#"
                                        className="p-4 bg-white rounded-full text-primary-navy hover:bg-primary-gold hover:text-white transition-all shadow-lg"
                                    >
                                        <ExternalLink size={24} />
                                    </motion.a>
                                </div>
                            </div>

                            <div className="p-10">
                                <div className="flex gap-3 mb-6 flex-wrap">
                                    {project.tech.map(t => (
                                        <span key={t} className="text-[10px] uppercase tracking-[0.15em] font-bold px-4 py-1.5 bg-primary-cream-hover text-accent-teal rounded-full">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-3xl font-bold text-primary-navy mb-4 group-hover:text-primary-gold transition-colors">{project.title}</h3>
                                <p className="text-primary-navy/70 leading-relaxed mb-10 text-lg font-light">
                                    {project.description}
                                </p>
                                <a
                                    href={project.link}
                                    className="inline-flex items-center gap-3 text-lg font-bold text-primary-navy group/link border-b-2 border-primary-navy/10 pb-1 hover:border-primary-gold hover:text-primary-gold transition-all"
                                >
                                    View Case Study <ArrowUpRight size={20} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
