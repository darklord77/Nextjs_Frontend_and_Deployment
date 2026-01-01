'use client'
import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const Books = () => {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true)
    const [addingToCart, setAddingToCart] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')
    const router = useRouter()

    useEffect(() => {
        fetchBooks()
    }, [])

    const fetchBooks = async () => {
        setBooks([
            { _id: '1', title: 'The Great Adventure', author: 'John Smith', price: 24.99, category: 'Fiction', stock: 10, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop' },
            { _id: '2', title: 'Mystery of Time', author: 'Jane Doe', price: 19.99, category: 'Mystery', stock: 5, image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop' },
            { _id: '3', title: 'Science Fiction Tales', author: 'Bob Wilson', price: 29.99, category: 'Science', stock: 8, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop' },
        ])
        setLoading(false)
    }

    const categories = ['All', 'Fiction', 'Science', 'History', 'Romance', 'Mystery', 'Comics']

    const filteredBooks = books.filter(book =>
        (book.title + book.author).toLowerCase().includes(searchTerm.toLowerCase()) &&
        (selectedCategory === 'All' || book.category === selectedCategory)
    )

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background pt-16">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mx-auto mb-4"></div>
                    <p className="text-primary text-lg">Loading books...</p>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background pt-16">

            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-accent text-white py-16">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl font-bold mb-6"
                    >
                        Discover Books
                    </motion.h1>

                    <p className="text-lg text-secondary mb-8">
                        Explore hand-picked stories for every reader
                    </p>

                    <input
                        type="text"
                        placeholder="Search books or authors..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full max-w-md px-6 py-4 rounded-full text-gray-800 focus:ring-4 focus:ring-secondary shadow-lg"
                    />
                </div>
            </div>

            {/* Categories */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-6 py-3 rounded-full font-semibold transition-all ${selectedCategory === cat
                                    ? 'bg-primary text-white scale-105 shadow-lg'
                                    : 'bg-white text-primary hover:bg-secondary shadow'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Books Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {filteredBooks.map((book, index) => (
                        <BookCard
                            key={book._id}
                            book={book}
                            index={index}
                            addingToCart={addingToCart}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

/* ---------------- Book Card ---------------- */

const BookCard = ({ book, index }) => {
    const ref = useRef(null)
    const [rx, setRx] = useState(0)
    const [ry, setRy] = useState(0)

    const move = (e) => {
        const r = ref.current.getBoundingClientRect()
        setRx((e.clientY - r.top - r.height / 2) / 12)
        setRy((r.width / 2 - (e.clientX - r.left)) / 12)
    }

    return (
        <Link href={`/books/${book._id}`}>
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onMouseMove={move}
                onMouseLeave={() => { setRx(0); setRy(0) }}
                style={{
                    transform: `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`
                }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden"
            >
                <img src={book.image} className="h-80 w-full object-cover" />

                <div className="p-6">
                    <h3 className="font-bold text-lg text-primary mb-1">
                        {book.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">by {book.author}</p>

                    <span className="inline-block bg-secondary text-primary px-3 py-1 rounded-full text-xs font-semibold mb-4">
                        {book.category}
                    </span>

                    <button className="w-full mt-4 bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-semibold hover:scale-105 transition">
                        Add to Cart • ${book.price}
                    </button>
                </div>
            </motion.div>
        </Link>
    )
}

export default Books
