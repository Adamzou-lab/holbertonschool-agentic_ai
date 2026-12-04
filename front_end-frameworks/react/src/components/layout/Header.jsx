import Brand from "../ui/Brand";
import Button from "../ui/Button";

export default function Header() {
    return <header className="fixed top-0 inset-x-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-900">
                <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
                    <Brand />
                    <div className="flex items-center gap-8 text-xs">
                        <nav className="hidden md:flex items-center gap-8">
                            <a href="#about-section" className="text-xs text-slate-500 hover:text-slate-500">About</a>
                            <a href="#features-section" className="text-xs text-slate-500 hover:text-slate-500">Features</a>
                            <a href="#insights-section" className="text-xs text-slate-500 hover:text-slate-500">Insights</a>
                            <a href="#contact-section" className="text-xs text-slate-500 hover:text-slate-500">Contact</a>
                        </nav>
                    <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">Enroll now</Button>
                    </div>
                </div>
    </header>;
}
