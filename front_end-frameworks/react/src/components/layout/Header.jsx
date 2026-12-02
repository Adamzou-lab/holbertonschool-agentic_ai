import { BrainCircuit } from "lucide-react";

export default function Header() {
    return <header className="fixed top-0 inset-x-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-900">
                <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
                    <a href="#" className="flex text-sm items-center gap-2 font-bold">
                        <span className="size-7 flex items-center justify-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
                            <BrainCircuit className="size-4 text-white"/>
                        </span>
                        <span>Agentic AI</span>
                    </a>
                    <div className="flex items-center gap-8">
                        <nav className="hidden md:flex items-center gap-8">
                            <a href="#about-section" className="text-xs text-slate-500 hover:text-slate-500">About</a>
                            <a href="#features-section" className="text-xs text-slate-500 hover:text-slate-500">Features</a>
                            <a href="#insights-section" className="text-xs text-slate-500 hover:text-slate-500">Insights</a>
                            <a href="#contact-section" className="text-xs text-slate-500 hover:text-slate-500">Contact</a>
                        </nav>
                    <a href="https://www.holbertonschool.fr/rejoindre-lhippocamp" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold text-xs rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40">Enroll now</a>
                    </div>
                </div>
    </header>;
}
