'use client'
import PageWrapper from "@/components/PageWrapper"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Home() {
    return (
        <PageWrapper>

            {/* HERO SECTION */}
            <section className="min-h-screen bg-gradient-to-br from-secondary via-background to-secondary flex items-center">
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 className="text-6xl font-bold text-primary leading-tight mb-6">
                            Discover Your <br />
                            <span className="text-accent">Next Favorite Book</span>
                        </h1>

                        <p className="text-lg text-gray-700 mb-8">
                            From timeless classics to modern bestsellers —
                            explore stories that inspire, educate, and entertain.
                        </p>

                        <div className="flex gap-4">
                            <Link href="/books">
                                <motion.button
                                    whileHover={{ scale: 1.08 }}
                                    className="bg-primary text-white px-8 py-4 rounded-full text-lg shadow-lg"
                                >
                                    Browse Books
                                </motion.button>
                            </Link>

                            <Link href="/about">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    className="border-2 border-primary text-primary px-8 py-4 rounded-full text-lg"
                                >
                                    Learn More
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="hidden md:block"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
                            alt="Books"
                            className="rounded-3xl shadow-2xl"
                        />
                    </motion.div>
                </div>
            </section>

            {/* CATEGORIES SECTION */}
            <section className="py-20 bg-background">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold text-primary mb-4">
                        Shop by Category
                    </h2>
                    <p className="text-gray-600 mb-12">
                        Find books that match your interests
                    </p>

                    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
                        {["Fiction", "Science", "History", "Comics"].map((cat, i) => (
                            <motion.div
                                key={cat}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.15 }}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl"
                            >
                                <h3 className="text-2xl font-semibold text-primary mb-2">
                                    {cat}
                                </h3>
                                <p className="text-gray-600">
                                    Explore top {cat.toLowerCase()} books
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="py-20 bg-secondary">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-primary text-center mb-12">
                        Why Readers Love Us
                    </h2>

                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            { title: "Curated Collection", desc: "Handpicked books for every reader" },
                            { title: "Fast Delivery", desc: "Quick and reliable shipping" },
                            { title: "Secure Payments", desc: "Safe & trusted checkout" },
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
                                <p className="text-gray-600">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURED CTA */}
            <section className="py-24 bg-gradient-to-r from-primary to-accent text-white text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-3xl mx-auto px-6"
                >
                    <h2 className="text-4xl font-bold mb-6">
                        Ready to Start Reading?
                    </h2>
                    <p className="text-lg mb-8 text-secondary">
                        Join thousands of readers discovering amazing books every day.
                    </p>

                    <Link href="/signup">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            className="bg-white text-primary px-10 py-4 rounded-full text-lg font-semibold shadow-lg"
                        >
                            Create Free Account
                        </motion.button>
                    </Link>
                </motion.div>
            </section>

        </PageWrapper>
    )
}
