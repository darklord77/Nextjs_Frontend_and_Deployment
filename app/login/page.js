'use client'
import PageWrapper from "@/components/PageWrapper"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Login() {
    return (
        <PageWrapper>
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-md mx-auto bg-white p-10 rounded-2xl shadow-xl mt-24"
            >
                <h2 className="text-3xl font-bold text-primary mb-6 text-center">Login</h2>

                {/* Input Fields */}
                <input
                    type="email"
                    className="w-full mb-4 p-3 border rounded-xl focus:ring-2 focus:ring-secondary outline-none"
                    placeholder="Email"
                />
                <input
                    type="password"
                    className="w-full mb-6 p-3 border rounded-xl focus:ring-2 focus:ring-secondary outline-none"
                    placeholder="Password"
                />

                {/* Login Button */}
                <button className="w-full bg-primary text-white py-3 rounded-xl hover:scale-105 transition-all shadow-lg mb-4">
                    Login
                </button>

                {/* Signup Link */}
                <p className="text-center text-gray-700 mt-2">
                    Don't have an account?{" "}
                    <Link href="/signup">
                        <span className="text-secondary font-semibold hover:underline cursor-pointer">
                            Sign Up
                        </span>
                    </Link>
                </p>
            </motion.div>
        </PageWrapper>
    )
}
