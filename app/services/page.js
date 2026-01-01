'use client'
import PageWrapper from "@/components/PageWrapper"
import { motion } from "framer-motion"

const services = [
    {
        title: "Online Book Sales",
        desc: "Browse and purchase books anytime, anywhere."
    },
    {
        title: "Curated Recommendations",
        desc: "Personalized picks based on your interests."
    },
    {
        title: "Fast & Secure Delivery",
        desc: "Quick shipping with secure packaging."
    },
    {
        title: "Rare & Collector Editions",
        desc: "Exclusive books you won’t find everywhere."
    },
]

export default function Services() {
    return (
        <PageWrapper>

            {/* HEADER */}
            <section className="py-24 bg-gradient-to-br from-secondary via-background to-secondary text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl font-bold text-primary mb-4"
                >
                    Our Services
                </motion.h1>
                <p className="text-lg text-gray-700">
                    Everything you need for an exceptional reading journey
                </p>
            </section>

            {/* SERVICES GRID */}
            <section className="py-20 bg-background">
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            whileHover={{ scale: 1.05 }}
                            className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl"
                        >
                            <h3 className="text-2xl font-bold text-primary mb-4">
                                {service.title}
                            </h3>
                            <p className="text-gray-600">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

        </PageWrapper>
    )
}
