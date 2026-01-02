"use client"

import { motion } from "framer-motion"
import { ArrowLeft, BookOpen, Camera, Gavel, Globe, Palette, PenTool, Scale, Users, Download } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RoadmapTimeline, RoadmapStep } from "@/components/ui/roadmap-timeline"

const artsSteps: RoadmapStep[] = [
    {
        title: "Class 11-12 (Humanities)",
        description: "Developing critical thinking and communication skills.",
        details: [
            "Subjects: History, Pol Science, Psychology, Sociology.",
            "Focus on reading, writing, and current affairs.",
            "Start preparing for entrance exams (CLAT, NID, CUET)."
        ],
        color: "bg-pink-500",
        icon: "book"
    },
    {
        title: "Undergraduation (BA / B.Des / LLB)",
        description: "Choosing your specialization track.",
        details: [
            "Law: 5-year Integrated LLB (NLU).",
            "Design: B.Des from NID/NIFT.",
            "Psychology/Sociology: BA Hons from top universities.",
            "Mass Comm: BJMC for media careers."
        ],
        color: "bg-purple-500",
        icon: "clock"
    },
    {
        title: "Skill Building & Internships",
        description: "Practical experience is crucial in Arts fields.",
        details: [
            "Law: Court internships, Moot courts.",
            "Design: Build a strong portfolio.",
            "Psychology: Hospital/NGO internships.",
            "Media: Content creation, Reporting."
        ],
        color: "bg-orange-500",
        icon: "trophy"
    },
    {
        title: "Career Launch / Higher Studies",
        description: "Entering the professional world or specialized masters.",
        details: [
            "Law: Corporate Law firm or Litigation.",
            "Design: UX/UI Designer, Fashion Designer.",
            "Psychology: MA/M.Phil for Clinical License.",
            "Civil Services: UPSC preparation."
        ],
        color: "bg-red-500",
        icon: "trophy"
    }
]

const tracks = [
    {
        name: "Law",
        icon: Scale,
        desc: "Corporate Law, Litigation, Judiciary.",
        exam: "CLAT, AILET",
        color: "text-blue-600 bg-blue-50"
    },
    {
        name: "Design",
        icon: Palette,
        desc: "Fashion, Product, UX/UI, Graphic Design.",
        exam: "NID, NIFT, UCEED",
        color: "text-pink-600 bg-pink-50"
    },
    {
        name: "Psychology",
        icon: Users,
        desc: "Clinical, Counseling, Industrial Psych.",
        exam: "CUET",
        color: "text-green-600 bg-green-50"
    },
    {
        name: "Mass Comm",
        icon: Camera,
        desc: "Journalism, PR, Digital Media, Filmmaking.",
        exam: "JMI, IIMC",
        color: "text-yellow-600 bg-yellow-50"
    },
]

export default function ArtsPage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-pink-600 text-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-pink-100 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-pink-500 text-white border-pink-400 mb-4">Creative & Analytical</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Arts & Humanities</h1>
                        <p className="text-xl text-pink-100 max-w-2xl">
                            For the thinkers, creators, and leaders. Explore careers in Law, Design, Psychology, Media, and Civil Services.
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
                                    The Arts stream is no longer just for "traditional" careers. It offers some of the most
                                    dynamic and high-paying paths today, including Corporate Law, UX Design, and Digital Media.
                                    It focuses on creativity, human behavior, and social structures.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Timeline */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-8 flex items-center">
                                <Globe className="mr-3 h-6 w-6 text-pink-600" />
                                General Roadmap
                            </h2>
                            <RoadmapTimeline steps={artsSteps} />
                        </div>

                        {/* Tracks */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-6">Popular Career Tracks</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {tracks.map((track) => (
                                    <div key={track.name} className="flex items-start p-4 rounded-lg border border-gray-100 hover:border-pink-100 hover:bg-pink-50 transition-colors">
                                        <div className={`p-2 rounded-lg mr-4 ${track.color}`}>
                                            <track.icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{track.name}</h3>
                                            <p className="text-sm text-gray-500 mb-1">{track.desc}</p>
                                            <Badge variant="outline" className="text-xs">{track.exam}</Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Right Column */}
                    <div className="space-y-6">
                        {/* Civil Services */}
                        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                            <CardHeader>
                                <CardTitle className="text-orange-900 flex items-center">
                                    <Gavel className="mr-2 h-5 w-5" /> UPSC / Civil Services
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-orange-800 mb-4">
                                    The most prestigious career in India (IAS, IPS, IFS). Arts subjects like History and Polity provide a strong base.
                                </p>
                                <Button variant="outline" className="w-full border-orange-300 text-orange-900 hover:bg-orange-200">
                                    View UPSC Guide
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Top Skills */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <PenTool className="mr-2 h-5 w-5" /> Essential Skills
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {["Communication", "Critical Thinking", "Creativity", "Empathy", "Research", "Writing", "Public Speaking"].map((skill) => (
                                        <Badge key={skill} variant="secondary" className="bg-pink-50 text-pink-700 hover:bg-pink-100">
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Download Button */}
                        <Button className="w-full h-12 text-lg shadow-lg bg-pink-500 hover:bg-pink-600 text-white" size="lg">
                            <Download className="mr-2 h-5 w-5" /> Download Roadmap PDF
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
