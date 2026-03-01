const Footer = () => {
    return (
        <footer className="relative py-12 px-6 border-t border-neutral-800">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <div className="text-sm text-neutral-400">
                            <span className="font-medium text-neutral-200">Aria</span> by Alchorian
                        </div>
                        <div className="text-xs text-neutral-500 mt-1">
                            Candidate Intelligence Platform © 2026 Alchorian
                        </div>
                    </div>

                    <nav className="flex gap-8">
                        <a
                            href="/about"
                            className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
                        >
                            About
                        </a>
                        <a
                            href="/privacy"
                            className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
                        >
                            Privacy
                        </a>
                        <a
                            href="/contact"
                            className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
                        >
                            Contact
                        </a>
                    </nav>
                </div>
            </div>
        </footer>
    )
}

export default Footer