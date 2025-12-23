import React from 'react'
import { motion } from 'framer-motion'
import { Database, BarChart3, Search, FileText } from 'lucide-react'

const services = [
    {
        title: "Data Analysis",
        description: "Transforming raw data into actionable insights using Python and SQL to drive pharmaceutical decision-making.",
        icon: <BarChart3 className="text-primary-gold" size={40} />,
        color: "bg-primary-gold/10"
    },
    {
        title: "Dashboard Development",
        description: "Creating high-impact, interactive visual stories with Power BI and Tableau for sales and clinical tracking.",
        icon: <Database className="text-primary-navy" size={40} />,
        color: "bg-primary-navy/5"
    },
    {
        title: "SQL & DB Analysis",
        description: "Expert-level query optimization and deep-dive extraction into complex clinical data structures and warehouses.",
        icon: <Search className="text-accent-teal" size={40} />,
        color: "bg-accent-teal/10"
    },
    {
        title: "Pharma Data Reporting",
        description: "Specialized, compliant reporting for pharmaceutical sales representatives and clinical trial monitoring.",
        icon: <FileText className="text-primary-gold" size={40} />,
        color: "bg-primary-gold/10"
    }
]

const Services = () => {
    return (
        <section id="services" className="py-32 px-6 md:px-24 bg-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary-gold/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />

            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-primary-navy mb-6">Expert Services</h2>
                        <div className="w-24 h-1.5 bg-primary-gold rounded-full mb-8"></div>
                        <p className="text-primary-navy/60 max-w-2xl text-lg font-light leading-relaxed">
                            Providing end-to-end data solutions specifically tailored for the pharmaceutical and clinical research industries.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -15, scale: 1.02 }}
                            className="p-10 rounded-[32px] bg-white border border-primary-navy/5 shadow-sm hover:shadow-2xl hover:shadow-primary-navy/5 transition-all duration-500 group"
                        >
                            <div className={`mb-8 p-5 rounded-2xl ${service.color} inline-block group-hover:bg-primary-gold group-hover:text-white transition-colors duration-500`}>
                                {React.cloneElement(service.icon, { className: "group-hover:text-white transition-colors" })}
                            </div>
                            <h3 className="text-2xl font-bold text-primary-navy mb-5 group-hover:text-accent-teal transition-colors">{service.title}</h3>
                            <p className="text-primary-navy/70 leading-relaxed text-sm group-hover:text-primary-navy transition-colors">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
