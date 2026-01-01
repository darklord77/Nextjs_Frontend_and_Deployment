'use client'
import { motion } from 'framer-motion'
import { useRef, useState } from 'react'

export default function TiltCard({ children, delay = 0 }) {
    const ref = useRef(null)
    const [x, setX] = useState(0)
    const [y, setY] = useState(0)

    const move = (e) => {
        const rect = ref.current.getBoundingClientRect()
        setX((e.clientY - rect.top - rect.height / 2) / 12)
        setY((rect.width / 2 - (e.clientX - rect.left)) / 12)
    }

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            onMouseMove={move}
            onMouseLeave={() => { setX(0); setY(0) }}
            style={{
                transform: `perspective(1000px) rotateX(${x}deg) rotateY(${y}deg)`
            }}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all"
        >
            {children}
        </motion.div>
    )
}
