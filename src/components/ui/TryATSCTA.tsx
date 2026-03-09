'use client'
import Link from "next/link"
import { trackEvent } from "@/utils/analytics"
import { Button } from "./button"
import { ArrowRight } from "lucide-react"
const TryATSCTA = () => {
    return (
        <Link href="/ats">
            <Button
                size="lg"
                className="bg-blue-500 hover:bg-blue-600 text-white group"
                onClick={() =>
                    trackEvent("cta_click", "engagement", "ats_score_beta")
                }
            >
                Try ATS Compatibility Score (Beta)
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
        </Link>
    )
}

export default TryATSCTA