"use client"

import * as React from "react"
import { Search } from "lucide-react"
import { useRouter } from "next/navigation"
import { searchData } from "@/lib/search-data"
import { motion, AnimatePresence } from "framer-motion"

export function SearchComponent({ className }: { className?: string }) {
    const [query, setQuery] = React.useState("")
    const [results, setResults] = React.useState<typeof searchData>([])
    const [isOpen, setIsOpen] = React.useState(false)
    const router = useRouter()
    const wrapperRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        if (query.length > 0) {
            const filtered = searchData.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase())
            )
            setResults(filtered)
            setIsOpen(true)
        } else {
            setResults([])
            setIsOpen(false)
        }
    }, [query])

    // Close when clicking outside
    React.useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const handleSelect = (href: string) => {
        router.push(href)
        setIsOpen(false)
        setQuery("")
    }

    return (
        <div ref={wrapperRef} className={`relative ${className}`}>
            <div className="relative flex items-center">
                <Search className="absolute left-3 h-5 w-5 text-gray-400" />
                <input
                    className="flex h-12 w-full rounded-full border border-gray-200 bg-white px-10 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 shadow-sm"
                    placeholder="Search for a career (e.g., 'Data Science')"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => query.length > 0 && setIsOpen(true)}
                />
            </div>

            <AnimatePresence>
                {isOpen && results.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-14 left-0 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 max-h-[300px] overflow-y-auto"
                    >
                        {results.map((result, index) => (
                            <button
                                key={index}
                                onClick={() => handleSelect(result.href)}
                                className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between group transition-colors"
                            >
                                <span className="text-gray-700 font-medium group-hover:text-primary">{result.title}</span>
                                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full group-hover:bg-white">{result.category}</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
