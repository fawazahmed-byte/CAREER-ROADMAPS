"use client"

import { motion } from "framer-motion"
import { ArrowLeft, CheckCircle, Globe, Heart, Shield, Users } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <Badge variant="outline" className="mb-4">Our Mission</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
                            Empowering Students to Build Their Dream Careers
                        </h1>
                        <p className="text-xl text-gray-500">
                            We believe every student deserves clear, unbiased, and comprehensive guidance to navigate the complex world of career choices after 12th grade.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <Card className="border-none shadow-lg bg-blue-50">
                        <CardContent className="p-8 text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Globe className="h-8 w-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Universal Access</h3>
                            <p className="text-gray-600">
                                Free, high-quality career roadmaps accessible to every student across India, regardless of their background.
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-lg bg-purple-50">
                        <CardContent className="p-8 text-center">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Shield className="h-8 w-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Unbiased Data</h3>
                            <p className="text-gray-600">
                                Our content is driven by data and expert insights, not by college advertisements or paid promotions.
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-lg bg-green-50">
                        <CardContent className="p-8 text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Heart className="h-8 w-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Student First</h3>
                            <p className="text-gray-600">
                                We prioritize the student's interest above all else, helping them find a path that aligns with their passion.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="w-full md:w-1/2">
                        <div className="relative">
                            <div className="absolute -top-4 -left-4 w-24 h-24 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                            <img
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Team working"
                                className="rounded-2xl shadow-2xl relative z-10"
                            />
                        </div>
                    </div>
                    <div className="w-full md:w-1/2 space-y-6">
                        <h2 className="text-3xl font-bold text-gray-900">Why We Started</h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            The transition from school to college is one of the most stressful periods in a student's life.
                            With thousands of courses and colleges, it's easy to get lost.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            We built CareerMap to be the mentor we wish we had. A single platform where you can explore,
                            compare, and decide your future with confidence.
                        </p>
                        <div className="pt-4">
                            <Link href="/contact">
                                <Button size="lg">Get in Touch</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
