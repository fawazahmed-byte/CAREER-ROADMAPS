"use client"

import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const blogs = [
    {
        id: 1,
        title: "10 High-Paying Careers You Can Start After 12th",
        excerpt: "Discover the top career paths that offer excellent salary packages right after graduation.",
        category: "Career Guide",
        date: "Nov 25, 2025",
        author: "CareerMap Team",
        image: "bg-blue-100"
    },
    {
        id: 2,
        title: "JEE vs NEET: Which Path is Right for You?",
        excerpt: "A detailed comparison of the two toughest entrance exams in India and how to choose.",
        category: "Entrance Exams",
        date: "Nov 20, 2025",
        author: "Dr. Sharma",
        image: "bg-green-100"
    },
    {
        id: 3,
        title: "Why Commerce is the New Cool: Fintech & Startups",
        excerpt: "How the commerce stream is evolving with the rise of Fintech and Entrepreneurship.",
        category: "Trends",
        date: "Nov 15, 2025",
        author: "Rahul Verma",
        image: "bg-yellow-100"
    },
    {
        id: 4,
        title: "5 Mistakes Students Make While Choosing a College",
        excerpt: "Avoid these common pitfalls to ensure you don't regret your college decision later.",
        category: "Advice",
        date: "Nov 10, 2025",
        author: "CareerMap Team",
        image: "bg-red-100"
    },
    {
        id: 5,
        title: "The Rise of AI: Is Software Engineering Still Safe?",
        excerpt: "Analyzing the impact of Artificial Intelligence on coding jobs and future prospects.",
        category: "Technology",
        date: "Nov 05, 2025",
        author: "Tech Insider",
        image: "bg-indigo-100"
    },
    {
        id: 6,
        title: "Design as a Career: Beyond Fashion and Interiors",
        excerpt: "Exploring the booming world of UX/UI, Product Design, and Graphic Design.",
        category: "Creative",
        date: "Oct 30, 2025",
        author: "Design Hub",
        image: "bg-pink-100"
    }
]

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-gray-900 text-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-gray-700 text-white border-gray-600 mb-4">Latest Insights</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Career Blog</h1>
                        <p className="text-xl text-gray-400 max-w-2xl">
                            Expert advice, industry trends, and student guides to help you stay ahead of the curve.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogs.map((blog, index) => (
                        <motion.div
                            key={blog.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-none shadow-md overflow-hidden group cursor-pointer">
                                <div className={`h-48 w-full ${blog.image} group-hover:scale-105 transition-transform duration-500`} />
                                <CardContent className="p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <Badge variant="secondary" className="text-xs font-normal">
                                            {blog.category}
                                        </Badge>
                                        <div className="flex items-center text-xs text-gray-400">
                                            <Calendar className="h-3 w-3 mr-1" />
                                            {blog.date}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                        {blog.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm mb-4 line-clamp-3">
                                        {blog.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                        <div className="flex items-center text-xs text-gray-500">
                                            <User className="h-3 w-3 mr-1" />
                                            {blog.author}
                                        </div>
                                        <Button variant="link" className="p-0 h-auto text-primary">
                                            Read More <ArrowRight className="ml-1 h-3 w-3" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
