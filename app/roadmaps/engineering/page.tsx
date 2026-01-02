"use client"

import { motion } from "framer-motion"
import { ArrowLeft, BookOpen, Calculator, Code2, Cpu, Download, GraduationCap, LineChart, Wrench } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RoadmapTimeline, RoadmapStep } from "@/components/ui/roadmap-timeline"

const engineeringSteps: RoadmapStep[] = [
    {
        title: "Entrance Preparation (Class 11-12)",
        description: "The foundation phase. Focus on Physics, Chemistry, and Math (PCM).",
        details: [
            "Master NCERT textbooks for basics.",
            "Prepare for JEE Main & Advanced (National level).",
            "Consider BITSAT, VITEEE, and State CETs.",
            "Join a coaching institute or use online resources (Physics Wallah, Unacademy)."
        ],
        color: "bg-blue-500",
        icon: "book"
    },
    {
        title: "College Selection & Counseling",
        description: "Choosing the right college and branch is crucial for your future.",
        details: [
            "Participate in JoSAA/CSAB counseling.",
            "Prioritize Branch over College (usually) unless it's top IIT/NIT.",
            "Research placement stats and alumni network.",
            "Lock your choice and pay fees."
        ],
        color: "bg-indigo-500",
        icon: "check"
    },
    {
        title: "First Year: The Foundation",
        description: "Common subjects for all branches. Focus on CGPA and exploration.",
        details: [
            "Maintain a CGPA > 8.0.",
            "Learn C/C++ or Python.",
            "Join technical clubs (Robotics, Coding, Racing).",
            "Explore different fields to find your interest."
        ],
        color: "bg-purple-500",
        icon: "clock"
    },
    {
        title: "Second & Third Year: Core Skills",
        description: "Deep dive into your branch and specialized skills.",
        details: [
            "Data Structures & Algorithms (DSA) for CS/IT.",
            "Core subjects (Thermodynamics, Circuits, etc.) for others.",
            "Build 2-3 major projects.",
            "Apply for internships (on-campus or off-campus)."
        ],
        color: "bg-pink-500",
        icon: "trophy"
    },
    {
        title: "Final Year: Placements & Gate",
        description: "The final stretch. Secure a job or prepare for higher studies.",
        details: [
            "Prepare for aptitude tests and interviews.",
            "Sit for campus placements.",
            "Consider GATE for M.Tech/PSU jobs.",
            "Consider GRE/CAT for Masters/MBA."
        ],
        color: "bg-green-500",
        icon: "trophy"
    }
]

const branches = [
    { name: "Computer Science", icon: Code2, desc: "Software, AI, Web Dev. Highest demand." },
    { name: "Electronics (ECE)", icon: Cpu, desc: "Hardware, VLSI, Embedded Systems, Comm." },
    { name: "Mechanical", icon: Wrench, desc: "Machines, Auto, Robotics, Manufacturing." },
    { name: "Civil", icon: Calculator, desc: "Infrastructure, Construction, Structural Eng." },
]

export default function EngineeringPage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-blue-600 text-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-blue-100 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-blue-500 text-white border-blue-400 mb-4">Most Popular</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Engineering Roadmap</h1>
                        <p className="text-xl text-blue-100 max-w-2xl">
                            The complete 4-year journey from JEE preparation to landing your dream job at a top tech company or core industry.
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
                                    Engineering is the application of science and math to solve real-world problems.
                                    In India, the B.Tech degree is the most popular undergraduate program.
                                    It offers diverse career paths in software, hardware, construction, and research.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Timeline */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-8 flex items-center">
                                <GraduationCap className="mr-3 h-6 w-6 text-blue-600" />
                                The 4-Year Journey
                            </h2>
                            <RoadmapTimeline steps={engineeringSteps} />
                        </div>

                        {/* Branches */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-6">Top Branches</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {branches.map((branch) => (
                                    <div key={branch.name} className="flex items-start p-4 rounded-lg border border-gray-100 hover:border-blue-100 hover:bg-blue-50 transition-colors">
                                        <div className="bg-blue-100 p-2 rounded-lg mr-4">
                                            <branch.icon className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{branch.name}</h3>
                                            <p className="text-sm text-gray-500">{branch.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Right Column */}
                    <div className="space-y-6">
                        {/* Entrance Exams */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Entrance Exams</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                                    <div className="font-bold text-red-700">JEE Main</div>
                                    <div className="text-sm text-red-600">For NITs, IIITs</div>
                                </div>
                                <div className="p-3 bg-green-50 rounded-lg border border-green-100">
                                    <div className="font-bold text-green-700">JEE Advanced</div>
                                    <div className="text-sm text-green-600">For IITs</div>
                                </div>
                                <div className="p-3 bg-purple-50 rounded-lg border border-purple-100">
                                    <div className="font-bold text-purple-700">BITSAT</div>
                                    <div className="text-sm text-purple-600">For BITS Pilani</div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Salary Insights */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <LineChart className="mr-2 h-5 w-5" /> Salary Scope
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Average Package</span>
                                            <span className="font-bold">₹4 - 8 LPA</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500 w-[40%]" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Top Tier (IIT/NIT)</span>
                                            <span className="font-bold">₹15 - 30 LPA</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-500 w-[80%]" />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Download Button */}
                        <Button className="w-full h-12 text-lg shadow-lg" size="lg">
                            <Download className="mr-2 h-5 w-5" /> Download Roadmap PDF
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
