import FeatureCard from "../cards/FeatureCard";
import features from "../../data/features";
import SectionBadge from "../ui/SectionBadge";
import SectionTitle from "../ui/SectionTitle";

export default function Features () {
    return <section id="features-section" className="relative pb-24 scroll-mt-24 overflow-hidden bg-black">
        <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
            <SectionBadge>Feature</SectionBadge>
            <SectionTitle highlight="With powerful AI agents">Everything you need to build</SectionTitle>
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