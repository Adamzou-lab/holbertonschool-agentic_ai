import { useState } from "react";
import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "lucide-react";

const initialFormData = { name: "", email: "", message: "" };
const defaultFeedbackMessage = "Please fill all required fields";

export default function Contact () {
    const [formData, setFormData] = useState(initialFormData);
    const [isSending, setIsSending] = useState(false);
    const [feedbackMessage, setFeedbackMessage] = useState(defaultFeedbackMessage);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
        setFeedbackMessage(defaultFeedbackMessage);
    }

    function isNameValid() {
        return formData.name.trim().length >= 2;
    }

    function isEmailValid() {
        return formData.email.includes("@") && formData.email.includes(".");
    }

    function isMessageValid() {
        return formData.message.trim().length >= 10;
    }

    function isFormValid() {
        return isNameValid() && isEmailValid() && isMessageValid();
    }

    function getFieldClass(isValid) {
        let fieldClass = "px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition";
        if (isValid) {
            fieldClass += " focus:border-violet-500";
        } else {
            fieldClass += " focus:border-red-500";
        }
        return fieldClass;
    }

    function getButtonClass(isDisabled) {
        let buttonClass = "w-full px-4 py-2 font-semibold text-slate-50 rounded-md bg-violet-500 shadow-lg shadow-violet-500/40 transition";
        if (isDisabled) {
            buttonClass += " opacity-60 cursor-not-allowed";
        } else {
            buttonClass += " hover:bg-violet-600 cursor-pointer";
        }
        return buttonClass;
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!isFormValid()) {
            return;
        }

        setIsSending(true);
        setFeedbackMessage("Sending message...");

        await new Promise(function (resolve) {
            setTimeout(resolve, 1500);
        });

        setIsSending(false);
        setFeedbackMessage("Your message has been sent successfully.");
        setFormData(initialFormData);

        setTimeout(function () {
            setFeedbackMessage(defaultFeedbackMessage);
        }, 9000);
    }

    return <section id="contact-section" className="relative py-24 overflow-hidden border-b border-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30"></div>
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"></div>
        <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
            <p className="px-4 py-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10 flex items-center gap-2"><span className="text-[8px]">✦</span>Start your AI journey<span className="text-[8px]">✦</span></p>
            <h2 className="max-w-4xl text-5xl md:text-7xl font-black tracking-tight leading-none">Ready to Explore<span className="block text-violet-300">Agentic AI?</span></h2>
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                <a href="https://www.holbertonschool.fr/rejoindre-lhippocamp" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md transition bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/30">
                    Enroll at Holberton School →
                </a>
                <a href="https://www.holbertonschool.fr/admission" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md transition border border-slate-800 bg-slate-950 hover:bg-slate-900 shadow-lg shadow-slate-950/40">
                    Need more information?
                </a>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-500">
                <span className="flex items-center gap-2"><FolderCode className="size-4 text-violet-500" />Project-based learning</span>
                <span className="flex items-center gap-2"><Users className="size-4 text-violet-500" />Peer learning environment</span>
                <span className="flex items-center gap-2"><Sparkles className="size-4 text-violet-500" />AI-powered workflows</span>
            </div>
            <form onSubmit={handleSubmit} className="w-full max-w-2xl mt-8 p-8 flex flex-col items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40">
                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="name" className="ms-2 flex items-center gap-2 text-sm font-semibold"><User className="size-4 text-violet-500" />Full name</label>
                    <input id="name" name="name" value={formData.name} onChange={handleChange} className={getFieldClass(isNameValid())} type="text" placeholder="Your full name..." autoComplete="off" />
                </div>
                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="email" className="ms-2 flex items-center gap-2 text-sm font-semibold"><AtSign className="size-4 text-violet-500" />Email</label>
                    <input id="email" name="email" value={formData.email} onChange={handleChange} className={getFieldClass(isEmailValid())} type="email" placeholder="you@example.com" autoComplete="off" />
                </div>
                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="message" className="ms-2 flex items-center gap-2 text-sm font-semibold"><Mail className="size-4 text-violet-500" />Message</label>
                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} className={`${getFieldClass(isMessageValid())} min-h-32 resize-none`} placeholder="Tell us about your project or learning goals!" autoComplete="off"></textarea>
                </div>
                <button type="submit" disabled={!isFormValid() || isSending} className={getButtonClass(!isFormValid() || isSending)}>{isSending ? "Sending..." : "Send message"}</button>
                <p className="min-h-5 text-sm text-slate-500">{feedbackMessage}</p>
            </form>
        </div>
    </section>;
}