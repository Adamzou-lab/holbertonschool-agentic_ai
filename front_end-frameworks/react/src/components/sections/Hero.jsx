export default function Hero () {
    return <section id="hero-section" className="relative pt-36 pb-24 overflow-hidden border-b border-slate-900 bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30"></div>
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"></div>
        <div className="relative max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
            <p className="px-4 py-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10 flex items-center gap-2"><span className="text-8px">✦</span>The future of coding<span className="text-8px">✦</span></p>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">Build smarter workflows<span className="block text-violet-300">with Agentic AI</span></h1>
            <p className="max-w-2xl text-sm md:text-base text-slate-300">Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation.</p>
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                <a href="https://www.holbertonschool.fr" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md transition bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/30">
                    Start learning with Holberton School →
                </a>
                <a href="https://www.holbertonschool.fr/methodologie" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md transition border border-slate-800 bg-slate-950 hover:bg-slate-900 shadow-lg shadow-slate-950/40">
                    Methodology
                </a>
            </div>
            <div className="w-full max-w-4xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="p-6 rounded-xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
                    <strong className="block text-4xl font-black text-violet-300">
                        10K+
                        <span className="block mt-1 text-xs text-slate-500">
                            Active agents
                        </span>
                    </strong>
                </div>
                <div className="p-6 rounded-xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
                    <strong className="block text-4xl font-black text-violet-300">
                        99.9%
                        <span className="block mt-1 text-xs text-slate-500">
                            Uptime
                        </span>
                    </strong>
                </div>
                <div className="p-6 rounded-xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
                    <strong className="block text-4xl font-black text-violet-300">
                        50M+
                        <span className="block mt-1 text-xs text-slate-500">
                            Tasks automated
                        </span>
                    </strong>
                </div>
                <div className="p-6 rounded-xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
                    <strong className="block text-4xl font-black text-violet-300">
                        24/7
                        <span className="block mt-1 text-xs text-slate-500">
                            Support
                        </span>
                    </strong>
                </div>
            </div>
        </div>
    </section>;
}