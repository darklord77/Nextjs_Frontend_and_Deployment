'use client'
import PageWrapper from "@/components/PageWrapper"
import { motion } from "framer-motion"

const cartItems = [
    {
        id: 1,
        title: "The Great Adventure",
        author: "John Smith",
        price: 24.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=260&fit=crop"
    },
    {
        id: 2,
        title: "Mystery of Time",
        author: "Jane Doe",
        price: 19.99,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=260&fit=crop"
    }
]

export default function Cart() {
    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    )

    return (
        <PageWrapper>

            {/* HEADER */}
            <section className="py-24 bg-gradient-to-br from-secondary via-background to-secondary text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl font-bold text-primary mb-4"
                >
                    Your Cart
                </motion.h1>
                <p className="text-gray-700">
                    Review your selected books before checkout
                </p>
            </section>

            {/* CART CONTENT */}
            <section className="py-20 bg-background">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-12">

                    {/* CART ITEMS */}
                    <div className="lg:col-span-2 space-y-6">
                        {cartItems.map((item, i) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="flex gap-6 bg-white p-6 rounded-2xl shadow-lg"
                            >
                                <img
                                    src={item.image}
                                    className="w-28 h-36 object-cover rounded-xl"
                                />

                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-primary">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-3">
                                        by {item.author}
                                    </p>

                                    <div className="flex items-center gap-4">
                                        <span className="font-semibold text-primary">
                                            ${item.price}
                                        </span>

                                        <div className="flex items-center gap-2">
                                            <button className="px-3 py-1 bg-secondary rounded">−</button>
                                            <span>{item.quantity}</span>
                                            <button className="px-3 py-1 bg-secondary rounded">+</button>
                                        </div>

                                        <button className="ml-auto text-red-500 font-semibold">
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* SUMMARY */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-8 rounded-2xl shadow-xl h-fit"
                    >
                        <h3 className="text-2xl font-bold text-primary mb-6">
                            Order Summary
                        </h3>

                        <div className="flex justify-between mb-4">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>

                        <div className="flex justify-between mb-4">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>

                        <hr className="my-4" />

                        <div className="flex justify-between text-xl font-bold mb-6">
                            <span>Total</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            className="w-full bg-gradient-to-r from-primary to-accent text-white py-4 rounded-xl font-semibold shadow-lg"
                        >
                            Proceed to Checkout
                        </motion.button>
                    </motion.div>
                </div>
            </section>

        </PageWrapper>
    )
}
