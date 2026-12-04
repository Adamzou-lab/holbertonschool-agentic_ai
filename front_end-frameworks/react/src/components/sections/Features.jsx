import FeatureCard from "../cards/FeatureCard";
import features from "../../data/features";

export default function Features () {
    return <section id="features-section" className="relative pb-24 scroll-mt-24 overflow-hidden bg-black">
        <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
            <p className="px-4 py-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10 flex items-center gap-2"><span className="text-[8px]">✦</span>Feature<span className="text-[8px]">✦</span></p>
            <h2 className="max-w-4xl text-4xl md:text-5xl font-black tracking-tight leading-none">Everything you need to build<span className="block text-violet-300">With powerful AI agents</span></h2>
            <div className="w-full mt-12 grid md:grid-cols-3 gap-8">
                {features.map(feature => {
                    return (
                        <FeatureCard
                            key={feature.title}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    );
                })}
            </div>
        </div>
    </section>;
}