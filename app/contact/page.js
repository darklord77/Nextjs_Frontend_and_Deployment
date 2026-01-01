'use client'
import PageWrapper from "@/components/PageWrapper"
import { motion } from "framer-motion"

export default function Contact() {
    return (
        <PageWrapper>

            {/* HEADER */}
            <section className="py-24 bg-gradient-to-br from-secondary via-background to-secondary text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl font-bold text-primary mb-4"
                >
                    Contact Us
                </motion.h1>
                <p className="text-lg text-gray-700">
                    We’d love to hear from you
                </p>
            </section>

            {/* CONTACT FORM */}
            <section className="py-20 bg-background">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-xl mx-auto bg-white p-10 rounded-2xl shadow-xl"
                >
                    <div className="space-y-5">
                        <input
                            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-primary"
                            placeholder="Your Name"
                        />
                        <input
                            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-primary"
                            placeholder="Email Address"
                        />
                        <textarea
                            rows="4"
                            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-primary"
                            placeholder="Your Message"
                        />

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            className="w-full bg-gradient-to-r from-primary to-accent text-white py-4 rounded-xl font-semibold shadow-lg"
                        >
                            Send Message
                        </motion.button>
                    </div>
                </motion.div>
            </section>

        </PageWrapper>
    )
}
