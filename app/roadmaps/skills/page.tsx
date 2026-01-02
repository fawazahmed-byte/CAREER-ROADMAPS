"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Camera, Code, Edit3, Globe, Laptop, Megaphone, Palette, Video, Zap } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skills = [
    {
        title: "Digital Marketing",
        desc: "SEO, Social Media, Ads.",
        icon: Megaphone,
        time: "3-6 Months",
        salary: "₹3-8 LPA",
        color: "text-orange-500 bg-orange-50",
        details: ["Google Ads & Analytics", "Content Strategy", "SEO/SEM", "Social Media Management"]
    },
    {
        title: "UI/UX Design",
        desc: "Web & App Design.",
        icon: Palette,
        time: "4-8 Months",
        salary: "₹4-12 LPA",
        color: "text-purple-500 bg-purple-50",
        details: ["Figma & Adobe XD", "User Research", "Wireframing", "Prototyping"]
    },
    {
        title: "Video Editing",
        desc: "YouTube, Films, Ads.",
        icon: Video,
        time: "3-5 Months",
        salary: "₹3-10 LPA",
        color: "text-red-500 bg-red-50",
        details: ["Premiere Pro / DaVinci", "Motion Graphics", "Color Grading", "Storytelling"]
    },
    {
        title: "Cybersecurity",
        desc: "Ethical Hacking, Security.",
        icon: Globe,
        time: "6-12 Months",
        salary: "₹6-15 LPA",
        color: "text-green-500 bg-green-50",
        details: ["Network Security", "Ethical Hacking", "Linux & Python", "Penetration Testing"]
    },
    {
        title: "Content Writing",
        desc: "Blogs, Copywriting.",
        icon: Edit3,
        time: "2-4 Months",
        salary: "₹2-6 LPA",
        color: "text-blue-500 bg-blue-50",
        details: ["SEO Writing", "Copywriting", "Technical Writing", "Storytelling"]
    },
    {
        title: "Cloud Computing",
        desc: "AWS, Azure, Google Cloud.",
        icon: Laptop,
        time: "6-9 Months",
        salary: "₹5-14 LPA",
        color: "text-cyan-500 bg-cyan-50",
        details: ["AWS / Azure Certs", "Linux Basics", "Networking", "DevOps Basics"]
    }
]

export default function SkillsPage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-violet-100 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-white/20 text-white border-white/20 mb-4 backdrop-blur-sm">No Degree Required</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Skill-Based Careers</h1>
                        <p className="text-xl text-violet-100 max-w-2xl">
                            Don't want a traditional degree? Master these high-income skills and start your career in months, not years.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-none shadow-md">
                                <CardHeader>
                                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${skill.color}`}>
                                        <skill.icon className="h-6 w-6" />
                                    </div>
                                    <CardTitle className="text-xl">{skill.title}</CardTitle>
                                    <p className="text-sm text-gray-500">{skill.desc}</p>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Time to Learn:</span>
                                            <span className="font-semibold text-gray-900">{skill.time}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Avg Salary:</span>
                                            <span className="font-semibold text-green-600">{skill.salary}</span>
                                        </div>

                                        <div className="pt-4 border-t border-gray-100">
                                            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">What you'll learn</p>
                                            <div className="flex flex-wrap gap-2">
                                                {skill.details.map((detail) => (
                                                    <Badge key={detail} variant="secondary" className="text-xs font-normal">
                                                        {detail}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>

                                        <Button className="w-full mt-4" variant="outline">
                                            View Roadmap
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Freelancing Section */}
                <div className="mt-16">
                    <Card className="bg-gray-900 text-white border-none overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-indigo-600/20"></div>
                        <CardContent className="p-8 md:p-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div>
                                <div className="flex items-center space-x-2 mb-4">
                                    <Zap className="h-6 w-6 text-yellow-400" />
                                    <span className="text-yellow-400 font-bold uppercase tracking-wider text-sm">Pro Tip</span>
                                </div>
                                <h2 className="text-3xl font-bold mb-4">Start Freelancing Today</h2>
                                <p className="text-gray-300 max-w-xl text-lg">
                                    You don't need to wait for a job. Platforms like Upwork and Fiverr allow you to earn while you learn.
                                    Build a portfolio and start pitching clients.
                                </p>
                            </div>
                            <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 whitespace-nowrap">
                                Freelancing Guide
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
