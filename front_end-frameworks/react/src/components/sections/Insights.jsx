import { useState, useEffect } from "react";
import { getInsights } from "../../services/insightsService";
import InsightCard from "../cards/InsightCard";

export default function Insights () {
        const [insights, setInsights] = useState([]);
        const [error, setError] = useState("");
        useEffect(function () {
            async function loadInsights() {
                try {
                    const data = await getInsights();
                    setInsights(data);
                } catch (erreur) {
                    setError("Unable to load insights at the moment...");
                    console.error(erreur);
                }
        }
        loadInsights();
    }, []);
    return <section id="insights-section" className="scroll-mt-24 relative pb-24 overflow-hidden border-b border-slate-900 bg-black">
        <div className="relative max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
            <p className="px-4 py-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10 flex items-center gap-2"><span className="text-[8px]">✦</span>Insights<span className="text-[8px]">✦</span></p>
            <h2 className="max-w-4xl text-4xl md:text-5xl font-black tracking-tight leading-none">Explore Agentic AI<span className="block text-violet-300">Through real-world scenes</span></h2>
            <div className="w-full mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {error && <p className="text-sm text-slate-500">{error}</p>}
                {!error && insights.map((insight, index) => {
                    return <InsightCard key={insight.title} insight={insight} index={index} />;
                })}
            </div>
        </div>
    </section>;
}