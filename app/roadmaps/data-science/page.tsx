"use client"

import { motion } from "framer-motion"
import { ArrowLeft, BarChart, Binary, BrainCircuit, Database, FileSpreadsheet, LineChart, Network, Download } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RoadmapTimeline, RoadmapStep } from "@/components/ui/roadmap-timeline"

const dsSteps: RoadmapStep[] = [
    {
        title: "Stage 1: Mathematics & Statistics",
        description: "The backbone of Data Science.",
        details: [
            "Linear Algebra (Matrices, Vectors).",
            "Calculus (Derivatives, Gradients).",
            "Probability & Statistics (Distributions, Hypothesis Testing).",
            "Don't skip this! It's crucial for understanding ML models."
        ],
        color: "bg-red-500",
        icon: "book"
    },
    {
        title: "Stage 2: Programming & Data Analysis",
        description: "Learning the tools of the trade.",
        details: [
            "Python (NumPy, Pandas, Matplotlib).",
            "SQL (Joins, Aggregations, Window Functions).",
            "Data Visualization (Seaborn, Tableau/PowerBI).",
            "Exploratory Data Analysis (EDA)."
        ],
        color: "bg-blue-500",
        icon: "clock"
    },
    {
        title: "Stage 3: Machine Learning",
        description: "Teaching computers to learn from data.",
        details: [
            "Supervised Learning (Regression, Classification).",
            "Unsupervised Learning (Clustering, PCA).",
            "Model Evaluation (Accuracy, Precision, Recall).",
            "Scikit-Learn library."
        ],
        color: "bg-green-500",
        icon: "trophy"
    },
    {
        title: "Stage 4: Deep Learning & AI",
        description: "Advanced AI for complex problems.",
        details: [
            "Neural Networks & Backpropagation.",
            "TensorFlow or PyTorch.",
            "Computer Vision (CNNs) & NLP (RNNs, Transformers).",
            "Deploying models (Flask/FastAPI, Docker)."
        ],
        color: "bg-purple-500",
        icon: "trophy"
    }
]

const roles = [
    { name: "Data Analyst", icon: BarChart, desc: "Visualizes data, creates reports, uses SQL/Excel.", color: "text-blue-500 bg-blue-50" },
    { name: "Data Scientist", icon: Binary, desc: "Builds models, predicts trends, uses Python/ML.", color: "text-green-500 bg-green-50" },
    { name: "ML Engineer", icon: BrainCircuit, desc: "Deploys models, optimizes pipelines, software focus.", color: "text-purple-500 bg-purple-50" },
    { name: "Data Engineer", icon: Database, desc: "Builds infrastructure, ETL pipelines, big data.", color: "text-orange-500 bg-orange-50" },
]

export default function DataSciencePage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-slate-800 text-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-slate-300 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-slate-600 text-white border-slate-500 mb-4">Future Tech</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Data Science Roadmap</h1>
                        <p className="text-xl text-slate-300 max-w-2xl">
                            Master the art of extracting insights from data. From Statistics to Deep Learning, here is your path to AI.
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
                                    Data Science is an interdisciplinary field that uses scientific methods, processes, algorithms,
                                    and systems to extract knowledge and insights from noisy, structured and unstructured data.
                                    It is the engine behind AI and modern decision making.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Timeline */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-8 flex items-center">
                                <Network className="mr-3 h-6 w-6 text-slate-700" />
                                Learning Path
                            </h2>
                            <RoadmapTimeline steps={dsSteps} />
                        </div>

                        {/* Roles Comparison */}
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold mb-6">Career Roles</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {roles.map((role) => (
                                    <div key={role.name} className="flex items-start p-4 rounded-lg border border-gray-100 hover:border-slate-200 hover:bg-slate-50 transition-colors">
                                        <div className={`p-2 rounded-lg mr-4 ${role.color}`}>
                                            <role.icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{role.name}</h3>
                                            <p className="text-sm text-gray-500">{role.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Right Column */}
                    <div className="space-y-6">
                        {/* Tools */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <FileSpreadsheet className="mr-2 h-5 w-5" /> Essential Tools
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {["Python", "SQL", "Pandas", "Scikit-Learn", "TensorFlow", "Tableau", "Jupyter"].map((tool) => (
                                        <Badge key={tool} variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">
                                            {tool}
                                        </Badge>
                                    ))}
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
                                            <span>Data Analyst</span>
                                            <span className="font-bold">₹5 - 10 LPA</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-400 w-[40%]" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Data Scientist</span>
                                            <span className="font-bold">₹12 - 25 LPA</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-500 w-[70%]" />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Download Button */}
                        <Button className="w-full h-12 text-lg shadow-lg bg-slate-800 hover:bg-slate-900 text-white" size="lg">
                            <Download className="mr-2 h-5 w-5" /> Download Roadmap PDF
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
