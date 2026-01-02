"use client"

import { motion } from "framer-motion"
import { ArrowLeft, ArrowRightLeft, BrainCircuit } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function ToolsPage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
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
                        <Badge className="bg-slate-700 text-white border-slate-600 mb-4">Interactive Tools</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Career Tools</h1>
                        <p className="text-xl text-slate-300 max-w-2xl">
                            Use our AI-powered tools to find your perfect career path and compare different options.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Quiz Tool */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <Link href="/tools/quiz">
                            <Card className="h-full hover:shadow-xl transition-all duration-300 border-none shadow-md group cursor-pointer">
                                <CardHeader>
                                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
                                        <BrainCircuit className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <CardTitle className="text-2xl group-hover:text-purple-600 transition-colors">Career Finder Quiz</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-500 mb-6">
                                        Answer 5 simple questions and let our AI analyze your personality to suggest the best career paths for you.
                                    </p>
                                    <Button className="w-full bg-purple-600 hover:bg-purple-700">
                                        Start Quiz
                                    </Button>
                                </CardContent>
                            </Card>
                        </Link>
                    </motion.div>

                    {/* Comparison Tool */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Link href="/tools/compare">
                            <Card className="h-full hover:shadow-xl transition-all duration-300 border-none shadow-md group cursor-pointer">
                                <CardHeader>
                                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                                        <ArrowRightLeft className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <CardTitle className="text-2xl group-hover:text-blue-600 transition-colors">Course Comparison</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-500 mb-6">
                                        Confused between two courses? Compare them side-by-side on fees, salary, scope, and difficulty.
                                    </p>
                                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                                        Compare Courses
                                    </Button>
                                </CardContent>
                            </Card>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
