'use client'
import PageWrapper from "@/components/PageWrapper"
import { motion } from "framer-motion"

export default function About() {
    return (
        <PageWrapper>

            {/* HERO */}
            <section className="py-24 bg-gradient-to-br from-secondary via-background to-secondary">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-bold text-primary mb-6"
                    >
                        About Our Bookstore
                    </motion.h1>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                        We believe books have the power to inspire, educate, and transform lives.
                    </p>
                </div>
            </section>

            {/* STORY */}
            <section className="py-20 bg-background">
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h2 className="text-4xl font-bold text-primary mb-6">
                            Our Story
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            Founded by book lovers, our bookstore started with a simple mission:
                            to connect readers with stories that matter. From timeless classics
                            to modern bestsellers, we curate every title with care.
                        </p>
                    </motion.div>

                    <motion.img
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        src="https://images.unsplash.com/photo-1519681393784-d120267933ba"
                        alt="Bookstore"
                        className="rounded-3xl shadow-2xl"
                    />
                </div>
            </section>

            {/* VALUES */}
            <section className="py-20 bg-secondary">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-primary text-center mb-12">
                        Our Values
                    </h2>

                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            { title: "Quality Selection", desc: "Handpicked books for every reader" },
                            { title: "Reader First", desc: "Your reading experience matters" },
                            { title: "Community Driven", desc: "Built by readers, for readers" },
                        ].map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="bg-white p-8 rounded-2xl shadow-lg"
                            >
                                <h3 className="text-xl font-bold text-primary mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

        </PageWrapper>
    )
}
