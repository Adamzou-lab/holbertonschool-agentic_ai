import { useState, useEffect } from "react";
import { getInsights } from "../../services/insightsService";
import InsightCard from "../InsightCard";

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
            <p></p>
            <h2></h2>
            <div>
                {error && <p className="text-sm text-slate-500">{error}</p>}
                {!error && insights.map((insight, index) => {
                    return <InsightCard key={insight.title} insight={insight} index={index} />;
                })}
            </div>
        </div>
    </section>;
}