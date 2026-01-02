"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Circle, Clock, BookOpen, Trophy } from "lucide-react"

export interface RoadmapStep {
    title: string
    description: string
    details?: string[]
    icon?: "book" | "trophy" | "clock" | "check"
    status?: "completed" | "current" | "upcoming"
    color?: string
}

interface RoadmapTimelineProps {
    steps: RoadmapStep[]
}

export function RoadmapTimeline({ steps }: RoadmapTimelineProps) {
    return (
        <div className="relative border-l-2 border-gray-200 ml-4 md:ml-6 space-y-12 py-4">
            {steps.map((step, index) => {
                const Icon = step.icon === "trophy" ? Trophy : step.icon === "clock" ? Clock : step.icon === "check" ? CheckCircle2 : BookOpen

                return (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8 md:pl-12"
                    >
                        {/* Dot */}
                        <div className={`absolute -left-[9px] top-0 flex h-4 w-4 items-center justify-center rounded-full bg-white ring-4 ring-white ${step.color || "bg-primary"}`} />

                        <div className="flex flex-col space-y-2">
                            <div className="flex items-center space-x-2">
                                <span className={`text-xs font-bold uppercase tracking-wider ${step.color ? `text-${step.color.split('-')[1]}-600` : "text-primary"}`}>
                                    Phase {index + 1}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                            <p className="text-gray-600 leading-relaxed max-w-2xl">{step.description}</p>

                            {step.details && (
                                <ul className="mt-4 space-y-2">
                                    {step.details.map((detail, i) => (
                                        <li key={i} className="flex items-start text-sm text-gray-500">
                                            <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-300" />
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </motion.div>
                )
            })}
        </div>
    )
}
