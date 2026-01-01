'use client'
import Link from "next/link"
import { motion } from "framer-motion"

export default function Navbar() {
    return (
        <nav className="fixed w-full z-50 bg-primary text-white px-10 py-4 flex justify-between items-center shadow-lg">
            <h1 className="text-2xl font-bold">📚 BookStore</h1>

            <div className="flex items-center gap-6 font-medium">
                <Link href="/">Home</Link>
                <Link href="/books">Books</Link>
                <Link href="/about">About</Link>
                <Link href="/services">Services</Link>
                <Link href="/contact">Contact</Link>

                <Link href="/cart">
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="relative cursor-pointer"
                    >
                        🛒
                        <span className="absolute -top-2 -right-3 bg-secondary text-primary text-xs font-bold px-2 py-0.5 rounded-full">
                            3
                        </span>
                    </motion.div>
                </Link>

                <Link
                    href="/login"
                    className="bg-secondary text-primary px-4 py-1 rounded-full"
                >
                    Login
                </Link>
            </div>
        </nav>
    )
}
