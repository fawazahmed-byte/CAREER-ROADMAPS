"use client"

import { motion } from "framer-motion"
import { ArrowLeft, BarChart3, Briefcase, Building, Calculator, GraduationCap, LineChart, PieChart, TrendingUp, Download } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RoadmapTimeline, RoadmapStep } from "@/components/ui/roadmap-timeline"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const commerceSteps: RoadmapStep[] = [
    {
        title: "Class 11-12 (Commerce Stream)",
        description: "Building the base in Accountancy, Economics, and Business Studies.",
        details: [
            "Focus on core concepts of Accounting.",
            "Mathematics is highly recommended for Finance/Eco careers.",
            "Prepare for CUET (for top colleges like SRCC)."
        ],
        color: "bg-yellow-500",
        icon: "book"
    },
    {
        title: "Undergraduation (B.Com / BBA / Eco Hons)",
        description: "3-4 years degree to build specialized knowledge.",
        details: [
            "B.Com Hons: For Accounting & Finance.",
            "BBA: For Management & Entrepreneurship.",
            "BA Economics: For Data Analysis & Policy.",
            "Start professional courses like CA/CS alongside."
        ],
        color: "bg-orange-500",
        icon: "clock"
    },
    {
        title: "Professional Certifications (CA / CFA / CS)",
        description: "The gold standard for high-paying finance careers.",
        details: [
            "CA: Chartered Accountant (Audit, Tax).",
            "CFA: Chartered Financial Analyst (Investment Banking).",
            "CS: Company Secretary (Corporate Law).",
            "CMA: Cost Management Accountant."
        ],
        color: "bg-red-500",
        icon: "trophy"
    },
    {
        title: "Post Graduation (MBA)",
        description: "The leap to management and leadership roles.",
        details: [
            "Prepare for CAT/GMAT.",
            "Target IIMs or top global B-Schools.",
            "Specializations: Finance, Marketing, HR, Operations.",
            "Highest salary potential in corporate sector."
        ],
        color: "bg-blue-500",
        icon: "trophy"
    }
]

const salaryData = [
    { name: "B.Com Grad", salary: 4 },
    { name: "CA Fresher", salary: 9 },
    { name: "MBA (Tier 2)", salary: 12 },
    { name: "MBA (IIM)", salary: 25 },
    { name: "Inv. Banker", salary: 35 },
]

export default function CommercePage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-yellow-500 text-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-yellow-100 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-yellow-600 text-white border-yellow-400 mb-4">Finance & Business</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Commerce Roadmap</h1>
                        <p className="text-xl text-yellow-100 max-w-2xl">
                            Master the world of money, business, and economics. From CA to MBA, explore the path to corporate success.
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
                                    Commerce is the backbone of the economy. It opens doors to careers in Finance, Banking,
                                    Management, and Entrepreneurship. It is ideal for students who love numbers, business strategies,
                                    and understanding how markets work.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Timeline */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-8 flex items-center">
                                <Briefcase className="mr-3 h-6 w-6 text-yellow-600" />
                                Career Progression
                            </h2>
                            <RoadmapTimeline steps={commerceSteps} />
                        </div>

                        {/* Salary Chart */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center">
                                <BarChart3 className="mr-3 h-6 w-6 text-yellow-600" />
                                Salary Potential (LPA)
                            </h2>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={salaryData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}L`} />
                                        <Tooltip
                                            cursor={{ fill: 'transparent' }}
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Bar dataKey="salary" fill="#EAB308" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                            <p className="text-sm text-gray-400 mt-4 text-center">Average annual salary in Lakhs (INR)</p>
                        </div>
                    </div>

                    {/* Sidebar - Right Column */}
                    <div className="space-y-6">
                        {/* Entrance Exams */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Key Exams</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                                    <div className="font-bold text-blue-700">CUET</div>
                                    <div className="text-sm text-blue-600">For Top Central Universities</div>
                                </div>
                                <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                                    <div className="font-bold text-red-700">CA Foundation</div>
                                    <div className="text-sm text-red-600">Entry to Chartered Accountancy</div>
                                </div>
                                <div className="p-3 bg-purple-50 rounded-lg border border-purple-100">
                                    <div className="font-bold text-purple-700">CAT / GMAT</div>
                                    <div className="text-sm text-purple-600">For MBA (Post Grad)</div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Top Skills */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <TrendingUp className="mr-2 h-5 w-5" /> Top Skills
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {["Financial Modeling", "Excel", "Accounting", "Taxation", "Stock Markets", "Business Law", "Communication"].map((skill) => (
                                        <Badge key={skill} variant="secondary" className="bg-yellow-50 text-yellow-700 hover:bg-yellow-100">
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Download Button */}
                        <Button className="w-full h-12 text-lg shadow-lg bg-yellow-500 hover:bg-yellow-600 text-white" size="lg">
                            <Download className="mr-2 h-5 w-5" /> Download Roadmap PDF
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
