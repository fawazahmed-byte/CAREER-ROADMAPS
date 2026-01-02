"use client"

import { motion } from "framer-motion"
import { ArrowLeft, BookOpen, HeartPulse, Microscope, Stethoscope, Syringe, UserPlus, Download, LineChart } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RoadmapTimeline, RoadmapStep } from "@/components/ui/roadmap-timeline"

const medicalSteps: RoadmapStep[] = [
    {
        title: "NEET Preparation (Class 11-12)",
        description: "The gateway to medical colleges in India. Biology is key.",
        details: [
            "Focus on NCERT Biology (Line by line).",
            "Physics: Concepts & Numerical solving.",
            "Chemistry: Organic & Inorganic memorization.",
            "Target score: 650+ for Govt Colleges."
        ],
        color: "bg-green-500",
        icon: "book"
    },
    {
        title: "MBBS (5.5 Years)",
        description: "The core medical degree including 1 year internship.",
        details: [
            "Year 1-2: Pre-clinical (Anatomy, Physiology).",
            "Year 3-4: Para-clinical (Pathology, Pharma).",
            "Year 5: Clinical subjects (Surgery, Medicine).",
            "1 Year Compulsory Rotatory Internship."
        ],
        color: "bg-teal-500",
        icon: "clock"
    },
    {
        title: "Post Graduation (MD/MS)",
        description: "Specialization is essential for career growth.",
        details: [
            "Clear NEET PG or INI-CET.",
            "Choose MD (Medicine, Paediatrics) or MS (Surgery, Ortho).",
            "3 Years of intense residency training.",
            "Stipend provided during this period."
        ],
        color: "bg-blue-500",
        icon: "trophy"
    },
    {
        title: "Super Specialization (DM/MCh)",
        description: "Becoming an expert in a specific niche.",
        details: [
            "Cardiology, Neurology, Oncology, etc.",
            "Clear NEET SS.",
            "Another 3 years of training.",
            "Highest earning potential."
        ],
        color: "bg-purple-500",
        icon: "trophy"
    }
]

const alternatives = [
    { name: "BDS (Dentistry)", icon: UserPlus, desc: "Dental surgery and oral health." },
    { name: "BAMS/BHMS", icon: HeartPulse, desc: "Ayurveda or Homeopathy medicine." },
    { name: "Pharmacy (B.Pharm)", icon: Syringe, desc: "Drug manufacturing and research." },
    { name: "Biotech/Research", icon: Microscope, desc: "Genetics, Microbiology, Research." },
]

export default function MedicalPage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-green-600 text-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-green-100 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-green-500 text-white border-green-400 mb-4">High Impact Career</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Medical Roadmap</h1>
                        <p className="text-xl text-green-100 max-w-2xl">
                            From cracking NEET to becoming a specialized surgeon. A journey of dedication and service.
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
                                    The medical profession is one of the most respected and stable careers.
                                    It requires a long study period (minimum 5.5 years for MBBS) but offers immense job satisfaction
                                    and the opportunity to save lives.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Timeline */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-8 flex items-center">
                                <Stethoscope className="mr-3 h-6 w-6 text-green-600" />
                                The Doctor's Journey
                            </h2>
                            <RoadmapTimeline steps={medicalSteps} />
                        </div>

                        {/* Alternatives */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-6">Alternative Medical Careers</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {alternatives.map((alt) => (
                                    <div key={alt.name} className="flex items-start p-4 rounded-lg border border-gray-100 hover:border-green-100 hover:bg-green-50 transition-colors">
                                        <div className="bg-green-100 p-2 rounded-lg mr-4">
                                            <alt.icon className="h-5 w-5 text-green-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{alt.name}</h3>
                                            <p className="text-sm text-gray-500">{alt.desc}</p>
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
                                <div className="p-3 bg-green-50 rounded-lg border border-green-100">
                                    <div className="font-bold text-green-700">NEET UG</div>
                                    <div className="text-sm text-green-600">For MBBS/BDS (All India)</div>
                                </div>
                                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                                    <div className="font-bold text-blue-700">NEET PG</div>
                                    <div className="text-sm text-blue-600">For MD/MS Specialization</div>
                                </div>
                                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                                    <div className="font-bold text-yellow-700">INI-CET</div>
                                    <div className="text-sm text-yellow-600">For AIIMS/JIPMER PG</div>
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
                                            <span>MBBS Intern</span>
                                            <span className="font-bold">₹30k - 60k / mo</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-400 w-[30%]" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Specialist (MD/MS)</span>
                                            <span className="font-bold">₹1.5L - 3L / mo</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-600 w-[70%]" />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Download Button */}
                        <Button className="w-full h-12 text-lg shadow-lg bg-green-600 hover:bg-green-700" size="lg">
                            <Download className="mr-2 h-5 w-5" /> Download Roadmap PDF
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
