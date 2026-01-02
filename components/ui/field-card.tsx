"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, LucideIcon } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface FieldCardProps {
    title: string
    description: string
    icon: LucideIcon
    href: string
    color: string
    delay?: number
}

export function FieldCard({ title, description, icon: Icon, href, color, delay = 0 }: FieldCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -5 }}
        >
            <Link href={href}>
                <Card className="h-full overflow-hidden border-transparent bg-white/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group">
                    <div className={`h-2 w-full ${color}`} />
                    <CardHeader>
                        <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${color} bg-opacity-10 group-hover:bg-opacity-20 transition-colors`}>
                            <Icon className={`h-6 w-6 text-gray-900`} />
                        </div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                            {title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            {description}
                        </p>
                    </CardContent>
                    <CardFooter>
                        <Button variant="ghost" className="p-0 hover:bg-transparent text-primary group-hover:translate-x-1 transition-transform">
                            View Roadmap <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardFooter>
                </Card>
            </Link>
        </motion.div>
    )
}
