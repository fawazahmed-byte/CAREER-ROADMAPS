"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRightLeft, Check, X } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const courses = [
    {
        id: "btech-cse",
        name: "B.Tech (CSE)",
        duration: "4 Years",
        fees: "₹8 - 20 Lakhs",
        salary: "₹6 - 25 LPA",
        difficulty: "High",
        scope: "Excellent",
        skills: ["Coding", "Math", "Logic"],
        pros: ["High Salary", "Global Opportunities"],
        cons: ["Intense Competition", "Continuous Learning"]
    },
    {
        id: "mbbs",
        name: "MBBS",
        duration: "5.5 Years",
        fees: "₹50k - 1 Cr",
        salary: "₹8 - 15 LPA (Start)",
        difficulty: "Very High",
        scope: "Stable & Respected",
        skills: ["Biology", "Patience", "Memory"],
        pros: ["Job Security", "Social Status"],
        cons: ["Long Study Period", "High Stress"]
    },
    {
        id: "bba",
        name: "BBA",
        duration: "3 Years",
        fees: "₹3 - 10 Lakhs",
        salary: "₹3 - 7 LPA",
        difficulty: "Medium",
        scope: "Good (with MBA)",
        skills: ["Communication", "Management"],
        pros: ["Versatile", "Networking"],
        cons: ["Needs MBA for Growth", "Lower Starting Salary"]
    },
    {
        id: "bca",
        name: "BCA",
        duration: "3 Years",
        fees: "₹2 - 6 Lakhs",
        salary: "₹3 - 6 LPA",
        difficulty: "Medium",
        scope: "Growing",
        skills: ["Programming", "Tech Basics"],
        pros: ["Affordable", "Tech Entry"],
        cons: ["Lower Value than B.Tech", "Needs MCA"]
    },
    {
        id: "ba-psych",
        name: "BA Psychology",
        duration: "3 Years",
        fees: "₹1 - 5 Lakhs",
        salary: "₹3 - 5 LPA",
        difficulty: "Medium",
        scope: "Niche",
        skills: ["Empathy", "Analysis"],
        pros: ["Helping People", "Research"],
        cons: ["Masters Mandatory", "Slow Growth"]
    },
    {
        id: "ca",
        name: "Chartered Accountancy (CA)",
        duration: "4-5 Years",
        fees: "₹2 - 3 Lakhs",
        salary: "₹8 - 12 LPA",
        difficulty: "Very High",
        scope: "Evergreen",
        skills: ["Accounting", "Law", "Math"],
        pros: ["Low Cost", "High Respect"],
        cons: ["Low Pass Rate", "Grueling Study"]
    }
]

export default function ComparePage() {
    const [course1, setCourse1] = useState(courses[0].id)
    const [course2, setCourse2] = useState(courses[1].id)

    const c1 = courses.find(c => c.id === course1) || courses[0]
    const c2 = courses.find(c => c.id === course2) || courses[1]

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-slate-900 text-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-slate-300 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-slate-700 text-white border-slate-600 mb-4">Decision Maker</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Course Comparison Tool</h1>
                        <p className="text-xl text-slate-300 max-w-2xl">
                            Confused between two options? Compare them side-by-side to make an informed decision.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8">
                <Card className="border-none shadow-xl overflow-hidden">
                    <div className="bg-white p-6 md:p-8">
                        <div className="flex flex-col md:flex-row gap-4 items-center justify-center mb-8">
                            <div className="w-full md:w-1/3">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Select Course 1</label>
                                <select
                                    className="w-full p-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                    value={course1}
                                    onChange={(e) => setCourse1(e.target.value)}
                                >
                                    {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>

                            <div className="flex items-center justify-center pt-6">
                                <div className="bg-gray-100 p-3 rounded-full">
                                    <ArrowRightLeft className="h-6 w-6 text-gray-600" />
                                </div>
                            </div>

                            <div className="w-full md:w-1/3">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Select Course 2</label>
                                <select
                                    className="w-full p-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                    value={course2}
                                    onChange={(e) => setCourse2(e.target.value)}
                                >
                                    {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Comparison Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr>
                                        <th className="p-4 bg-gray-50 text-gray-500 font-medium w-1/4">Feature</th>
                                        <th className="p-4 bg-blue-50 text-blue-900 font-bold w-1/3 text-lg">{c1.name}</th>
                                        <th className="p-4 bg-green-50 text-green-900 font-bold w-1/3 text-lg">{c2.name}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    <tr>
                                        <td className="p-4 text-gray-600 font-medium">Duration</td>
                                        <td className="p-4 font-semibold">{c1.duration}</td>
                                        <td className="p-4 font-semibold">{c2.duration}</td>
                                    </tr>
                                    <tr>
                                        <td className="p-4 text-gray-600 font-medium">Avg Fees</td>
                                        <td className="p-4">{c1.fees}</td>
                                        <td className="p-4">{c2.fees}</td>
                                    </tr>
                                    <tr>
                                        <td className="p-4 text-gray-600 font-medium">Starting Salary</td>
                                        <td className="p-4 text-green-600 font-bold">{c1.salary}</td>
                                        <td className="p-4 text-green-600 font-bold">{c2.salary}</td>
                                    </tr>
                                    <tr>
                                        <td className="p-4 text-gray-600 font-medium">Difficulty</td>
                                        <td className="p-4">
                                            <Badge variant={c1.difficulty === "Very High" ? "destructive" : c1.difficulty === "High" ? "default" : "secondary"}>
                                                {c1.difficulty}
                                            </Badge>
                                        </td>
                                        <td className="p-4">
                                            <Badge variant={c2.difficulty === "Very High" ? "destructive" : c2.difficulty === "High" ? "default" : "secondary"}>
                                                {c2.difficulty}
                                            </Badge>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-4 text-gray-600 font-medium">Future Scope</td>
                                        <td className="p-4">{c1.scope}</td>
                                        <td className="p-4">{c2.scope}</td>
                                    </tr>
                                    <tr>
                                        <td className="p-4 text-gray-600 font-medium">Top Skills</td>
                                        <td className="p-4">
                                            <div className="flex flex-wrap gap-1">
                                                {c1.skills.map(s => <Badge key={s} variant="outline" className="text-xs">{s}</Badge>)}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex flex-wrap gap-1">
                                                {c2.skills.map(s => <Badge key={s} variant="outline" className="text-xs">{s}</Badge>)}
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-4 text-gray-600 font-medium align-top">Pros</td>
                                        <td className="p-4 align-top">
                                            <ul className="space-y-1">
                                                {c1.pros.map(p => (
                                                    <li key={p} className="flex items-center text-sm text-gray-600">
                                                        <Check className="h-4 w-4 text-green-500 mr-2" /> {p}
                                                    </li>
                                                ))}
                                            </ul>
                                        </td>
                                        <td className="p-4 align-top">
                                            <ul className="space-y-1">
                                                {c2.pros.map(p => (
                                                    <li key={p} className="flex items-center text-sm text-gray-600">
                                                        <Check className="h-4 w-4 text-green-500 mr-2" /> {p}
                                                    </li>
                                                ))}
                                            </ul>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-4 text-gray-600 font-medium align-top">Cons</td>
                                        <td className="p-4 align-top">
                                            <ul className="space-y-1">
                                                {c1.cons.map(c => (
                                                    <li key={c} className="flex items-center text-sm text-gray-600">
                                                        <X className="h-4 w-4 text-red-500 mr-2" /> {c}
                                                    </li>
                                                ))}
                                            </ul>
                                        </td>
                                        <td className="p-4 align-top">
                                            <ul className="space-y-1">
                                                {c2.cons.map(c => (
                                                    <li key={c} className="flex items-center text-sm text-gray-600">
                                                        <X className="h-4 w-4 text-red-500 mr-2" /> {c}
                                                    </li>
                                                ))}
                                            </ul>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    )
}
