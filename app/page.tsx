"use client"

import { motion } from "framer-motion"
import { Search, ArrowRight, Code, Stethoscope, Building2, Palette, Terminal, Database, TrendingUp, Users, Download, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FieldCard } from "@/components/ui/field-card"
import { Badge } from "@/components/ui/badge"
import { SearchComponent } from "@/components/ui/search"

const fields = [
  {
    title: "Engineering",
    description: "B.Tech, JEE, and specialized branches like CSE, ECE, and Mechanical.",
    icon: Code,
    href: "/roadmaps/engineering",
    color: "bg-blue-500",
  },
  {
    title: "Medical",
    description: "NEET, MBBS, BDS, and alternative medical careers.",
    icon: Stethoscope,
    href: "/roadmaps/medical",
    color: "bg-green-500",
  },
  {
    title: "Commerce",
    description: "CA, CS, B.Com, Finance, and Banking sectors.",
    icon: Building2,
    href: "/roadmaps/commerce",
    color: "bg-yellow-500",
  },
  {
    title: "Arts & Humanities",
    description: "Law, Psychology, Design, Mass Comm, and Civil Services.",
    icon: Palette,
    href: "/roadmaps/arts",
    color: "bg-purple-500",
  },
  {
    title: "Software Engineering",
    description: "Full-stack development, App dev, and System Design.",
    icon: Terminal,
    href: "/roadmaps/software-engineering",
    color: "bg-indigo-500",
  },
  {
    title: "Data Science",
    description: "AI, Machine Learning, Data Analytics, and Big Data.",
    icon: Database,
    href: "/roadmaps/data-science",
    color: "bg-pink-500",
  },
]

const trendingCareers = [
  "AI Engineer", "Cybersecurity", "UX/UI Designer", "Data Analyst", "Digital Marketer", "Biotech Researcher"
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white -z-10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
        </div>

        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm">
              🚀 Your Future Starts Here
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-6">
              Confused After 12th? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Find Your Perfect Path.
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Engineering, Medical, Commerce, Arts, Software & More — All Career Paths Explained Clearly with detailed roadmaps.
            </p>

            <div className="max-w-md mx-auto mb-12">
              <SearchComponent />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/25">
                Explore Your Path <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full">
                Take Career Quiz
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Field Cards Section */}
      <section className="py-24 bg-gray-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Career Roadmaps</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Detailed step-by-step guides for every major career stream.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fields.map((field, index) => (
              <FieldCard key={field.title} {...field} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Careers */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Trending Careers in 2025</h2>
              <p className="text-gray-500">High-growth fields with excellent future scope.</p>
            </div>
            <Button variant="link" className="text-primary">View All Careers <ArrowRight className="ml-2 h-4 w-4" /></Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {trendingCareers.map((career, index) => (
              <motion.div
                key={career}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-center hover:bg-blue-50 hover:border-blue-100 transition-colors cursor-pointer"
              >
                <TrendingUp className="h-6 w-6 text-primary mx-auto mb-3" />
                <h3 className="font-medium text-gray-900">{career}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-24 bg-gray-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <Badge variant="outline" className="text-blue-300 border-blue-300 mb-4">Smart Tools</Badge>
              <h2 className="text-3xl font-bold mb-6">Plan Your Future with Data</h2>
              <p className="text-gray-400 mb-8">
                Use our advanced tools to compare courses, find your aptitude, and download complete guides.
              </p>
              <Button className="bg-white text-gray-900 hover:bg-gray-100">
                Try All Tools
              </Button>
            </div>

            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/10 hover:bg-white/15 transition-colors">
                <Zap className="h-8 w-8 text-yellow-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Career Finder Quiz</h3>
                <p className="text-gray-400 text-sm mb-4">20 questions to find your perfect career match based on your interests.</p>
                <Button variant="link" className="text-yellow-400 p-0 h-auto">Start Quiz &rarr;</Button>
              </div>

              <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/10 hover:bg-white/15 transition-colors">
                <Users className="h-8 w-8 text-blue-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Course Comparison</h3>
                <p className="text-gray-400 text-sm mb-4">Compare fees, salary, and scope of different degrees side-by-side.</p>
                <Button variant="link" className="text-blue-400 p-0 h-auto">Compare Now &rarr;</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
