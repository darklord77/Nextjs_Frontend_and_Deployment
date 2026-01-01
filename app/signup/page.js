'use client'
import PageWrapper from "@/components/PageWrapper"

export default function Signup() {
    return (
        <PageWrapper>
            <div className="max-w-md mx-auto bg-white p-10 rounded-2xl shadow-xl mt-24">
                <h2 className="text-3xl font-bold text-primary mb-6">Create Account</h2>
                <input className="w-full mb-4 p-3 border rounded-xl" placeholder="Name" />
                <input className="w-full mb-4 p-3 border rounded-xl" placeholder="Email" />
                <input className="w-full mb-6 p-3 border rounded-xl" placeholder="Password" />
                <button className="w-full bg-primary text-white py-3 rounded-xl">
                    Sign Up
                </button>
            </div>
        </PageWrapper>
    )
}
