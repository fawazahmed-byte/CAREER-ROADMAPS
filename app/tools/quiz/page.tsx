"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, CheckCircle2, RefreshCcw, Sparkles, Loader2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const questions = [
    {
        id: 1,
        text: "What is your favorite subject in school?",
        options: [
            { text: "Mathematics & Physics", score: { eng: 3, sci: 2 } },
            { text: "Biology", score: { med: 3, sci: 1 } },
            { text: "History / English", score: { arts: 3 } },
            { text: "Economics / Accounts", score: { comm: 3 } }
        ]
    },
    {
        id: 2,
        text: "How do you prefer to solve problems?",
        options: [
            { text: "Using logic and formulas", score: { eng: 2, sci: 2 } },
            { text: "Understanding human behavior", score: { arts: 2, med: 1 } },
            { text: "Analyzing financial data", score: { comm: 2 } },
            { text: "Hands-on experimentation", score: { med: 2, eng: 1 } }
        ]
    },
    {
        id: 3,
        text: "What kind of work environment excites you?",
        options: [
            { text: "Building software or machines", score: { eng: 3 } },
            { text: "Hospitals and patient care", score: { med: 3 } },
            { text: "Corporate offices & meetings", score: { comm: 3 } },
            { text: "Creative studios or courtrooms", score: { arts: 3 } }
        ]
    },
    {
        id: 4,
        text: "What is your biggest strength?",
        options: [
            { text: "Critical thinking & coding", score: { eng: 2, sci: 2 } },
            { text: "Empathy & biology knowledge", score: { med: 2 } },
            { text: "Money management & sales", score: { comm: 2 } },
            { text: "Writing & debating", score: { arts: 2 } }
        ]
    },
    {
        id: 5,
        text: "Pick a hobby:",
        options: [
            { text: "Gaming / Coding", score: { eng: 2 } },
            { text: "Reading / Writing", score: { arts: 2 } },
            { text: "Volunteering / First Aid", score: { med: 2 } },
            { text: "Stock Market / Trading", score: { comm: 2 } }
        ]
    }
]

export default function QuizPage() {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [scores, setScores] = useState({ eng: 0, med: 0, comm: 0, arts: 0, sci: 0 })
    const [showResult, setShowResult] = useState(false)
    const [aiResponse, setAiResponse] = useState("")
    const [aiLoading, setAiLoading] = useState(false)
    const [answers, setAnswers] = useState<string[]>([])

    const handleAnswer = async (option: any) => {
        const newScores = { ...scores }
        Object.keys(option.score).forEach((key) => {
            // @ts-ignore
            newScores[key] += option.score[key]
        })
        setScores(newScores)

        const newAnswers = [...answers, option.text]
        setAnswers(newAnswers)

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1)
        } else {
            setShowResult(true)
            await generateAIInsight(newScores, newAnswers)
        }
    }

    const generateAIInsight = async (finalScores: any, finalAnswers: string[]) => {
        setAiLoading(true)
        try {
            const sorted = Object.entries(finalScores).sort((a: any, b: any) => b[1] - a[1])
            const topCareer = sorted[0][0]

            const prompt = `
        Based on the following student profile, suggest a detailed career path and advice.
        
        Quiz Answers: ${finalAnswers.join(", ")}
        Top Interest Score: ${topCareer}
        
        Please provide a friendly, encouraging, and specific advice paragraph (max 100 words) for a student finishing 12th grade.
      `

            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            })

            const data = await response.json()
            if (data.text) {
                setAiResponse(data.text)
            } else {
                setAiResponse("Could not generate insight at this time.")
            }
        } catch (error) {
            console.error("AI Error:", error)
            setAiResponse("Failed to connect to AI. Please check your internet connection.")
        } finally {
            setAiLoading(false)
        }
    }

    const getResult = () => {
        const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
        const top = sorted[0][0]

        switch (top) {
            case "eng": return { title: "Engineering", desc: "You have a logical mind suited for building and innovating.", link: "/roadmaps/engineering" }
            case "med": return { title: "Medical", desc: "You are empathetic and science-oriented, perfect for healthcare.", link: "/roadmaps/medical" }
            case "comm": return { title: "Commerce", desc: "You have a knack for business, finance, and numbers.", link: "/roadmaps/commerce" }
            case "arts": return { title: "Arts & Humanities", desc: "You are creative and analytical, ideal for Law, Design, or Psychology.", link: "/roadmaps/arts" }
            case "sci": return { title: "Data Science / Research", desc: "You love data and discovery. Consider Data Science or Pure Sciences.", link: "/roadmaps/data-science" }
            default: return { title: "Explore All", desc: "You are versatile! Explore all our roadmaps.", link: "/" }
        }
    }

    const result = getResult()

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-purple-600 text-white pt-24 pb-12">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-purple-200 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-purple-500 text-white border-purple-400 mb-4">Self Discovery</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Career Finder Quiz</h1>
                        <p className="text-xl text-purple-100 max-w-2xl">
                            Answer 5 simple questions to find the career path that matches your personality.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8">
                <Card className="max-w-2xl mx-auto shadow-xl border-none">
                    <CardContent className="p-8">
                        {!showResult ? (
                            <motion.div
                                key={currentQuestion}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="mb-8">
                                    <div className="flex justify-between text-sm text-gray-500 mb-2">
                                        <span>Question {currentQuestion + 1} of {questions.length}</span>
                                        <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}% Completed</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-purple-600 transition-all duration-300"
                                            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                                        />
                                    </div>
                                </div>

                                <h2 className="text-2xl font-bold text-gray-900 mb-8">{questions[currentQuestion].text}</h2>

                                <div className="space-y-4">
                                    {questions[currentQuestion].options.map((option, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleAnswer(option)}
                                            className="w-full text-left p-4 rounded-xl border-2 border-gray-100 hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 font-medium text-gray-700 hover:text-purple-700"
                                        >
                                            {option.text}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-8"
                            >
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="h-10 w-10 text-green-600" />
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">You should choose:</h2>
                                <h3 className="text-4xl font-extrabold text-purple-600 mb-4">{result.title}</h3>
                                <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">{result.desc}</p>

                                {/* AI Insight Section */}
                                <div className="bg-purple-50 border border-purple-100 rounded-xl p-6 mb-8 text-left relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 opacity-10">
                                        <Sparkles className="h-24 w-24 text-purple-600" />
                                    </div>
                                    <h4 className="flex items-center text-lg font-bold text-purple-900 mb-3">
                                        <Sparkles className="h-5 w-5 mr-2 text-purple-600" />
                                        Gemini AI Insight
                                    </h4>
                                    {aiLoading ? (
                                        <div className="flex items-center text-purple-700">
                                            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                                            Generating personalized guidance...
                                        </div>
                                    ) : (
                                        <p className="text-purple-800 leading-relaxed relative z-10">
                                            {aiResponse || "Please add your Gemini API Key to unlock personalized insights!"}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href={result.link}>
                                        <Button size="lg" className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700">
                                            View Roadmap <ArrowRight className="ml-2 h-5 w-5" />
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="outline"
                                        size="lg"
                                        className="w-full sm:w-auto"
                                        onClick={() => {
                                            setScores({ eng: 0, med: 0, comm: 0, arts: 0, sci: 0 })
                                            setCurrentQuestion(0)
                                            setShowResult(false)
                                            setAiResponse("")
                                            setAnswers([])
                                        }}
                                    >
                                        <RefreshCcw className="mr-2 h-4 w-4" /> Retake Quiz
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
