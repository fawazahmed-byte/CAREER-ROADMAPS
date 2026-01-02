"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Code, Database, Globe, Layers, Layout, Server, Terminal, Download } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RoadmapTimeline, RoadmapStep } from "@/components/ui/roadmap-timeline"

const sweSteps: RoadmapStep[] = [
    {
        title: "Year 1: The Fundamentals",
        description: "Learn the syntax and logic of programming.",
        details: [
            "Pick one language: C++, Java, or Python.",
            "Learn OOPs concepts (Classes, Objects, Inheritance).",
            "Understand Basic Data Structures (Arrays, Strings).",
            "Version Control: Learn Git & GitHub."
        ],
        color: "bg-indigo-500",
        icon: "book"
    },
    {
        title: "Year 2: Data Structures & Algorithms",
        description: "The core of problem-solving and interviews.",
        details: [
            "Master DSA: Linked Lists, Trees, Graphs, DP.",
            "Practice on LeetCode / CodeForces / HackerRank.",
            "Solve 300+ problems.",
            "Participate in contests."
        ],
        color: "bg-blue-500",
        icon: "trophy"
    },
    {
        title: "Year 3: Development & Projects",
        description: "Building real-world applications.",
        details: [
            "Web Dev: HTML/CSS, React, Node.js (MERN Stack).",
            "App Dev: Flutter or React Native.",
            "Build 2 major projects (e.g., E-commerce, Social Media).",
            "Apply for Internships."
        ],
        color: "bg-purple-500",
        icon: "clock"
    },
    {
        title: "Year 4: System Design & Placements",
        description: "Preparing for the job market.",
        details: [
            "Learn System Design (LLD & HLD).",
            "CS Fundamentals: OS, DBMS, Computer Networks.",
            "Mock Interviews.",
            "Apply to companies."
        ],
        color: "bg-green-500",
        icon: "check"
    }
]

const techStack = [
    { name: "Frontend", icon: Layout, desc: "React, Next.js, Tailwind", color: "text-blue-500 bg-blue-50" },
    { name: "Backend", icon: Server, desc: "Node.js, Express, Go", color: "text-green-500 bg-green-50" },
    { name: "Database", icon: Database, desc: "MongoDB, PostgreSQL", color: "text-yellow-500 bg-yellow-50" },
    { name: "DevOps", icon: Layers, desc: "Docker, AWS, CI/CD", color: "text-orange-500 bg-orange-50" },
]

export default function SoftwareEngineeringPage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-indigo-600 text-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-indigo-100 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-indigo-500 text-white border-indigo-400 mb-4">High Demand</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Software Engineering</h1>
                        <p className="text-xl text-indigo-100 max-w-2xl">
                            The ultimate 4-year guide to becoming a top-tier software developer. Master code, build products, and crack interviews.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content - Left Column */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Overview Card */}
                        <Card className="border-none shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-2xl">Overview</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 leading-relaxed">
                                    Software Engineering is about building scalable solutions. It's not just about writing code,
                                    but about solving problems efficiently. The industry values skills over degrees, making it
                                    accessible to everyone with the right roadmap.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Timeline */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-8 flex items-center">
                                <Terminal className="mr-3 h-6 w-6 text-indigo-600" />
                                The 4-Year Plan
                            </h2>
                            <RoadmapTimeline steps={sweSteps} />
                        </div>

                        {/* Tech Stack */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-6">Essential Tech Stack</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {techStack.map((tech) => (
                                    <div key={tech.name} className="flex items-start p-4 rounded-lg border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50 transition-colors">
                                        <div className={`p-2 rounded-lg mr-4 ${tech.color}`}>
                                            <tech.icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{tech.name}</h3>
                                            <p className="text-sm text-gray-500">{tech.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Right Column */}
                    <div className="space-y-6">
                        {/* Project Ideas */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Code className="mr-2 h-5 w-5" /> Project Ideas
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div className="font-bold text-gray-800">E-Commerce App</div>
                                    <div className="text-sm text-gray-600">Full stack with payment gateway.</div>
                                </div>
                                <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div className="font-bold text-gray-800">Chat Application</div>
                                    <div className="text-sm text-gray-600">Real-time messaging with Socket.io.</div>
                                </div>
                                <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div className="font-bold text-gray-800">Task Manager</div>
                                    <div className="text-sm text-gray-600">Drag & drop with authentication.</div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Resources */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Globe className="mr-2 h-5 w-5" /> Top Resources
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {["LeetCode", "MDN Docs", "YouTube", "Stack Overflow", "GitHub", "NeetCode"].map((res) => (
                                        <Badge key={res} variant="secondary" className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                                            {res}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Download Button */}
                        <Button className="w-full h-12 text-lg shadow-lg bg-indigo-600 hover:bg-indigo-700 text-white" size="lg">
                            <Download className="mr-2 h-5 w-5" /> Download Roadmap PDF
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
