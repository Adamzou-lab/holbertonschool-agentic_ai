<script>
  import { AtSign, FolderCode, Mail, Sparkles, User, Users } from "@lucide/svelte";
  import SectionBadge from "../ui/SectionBadge.svelte";
  import SectionTitle from "../ui/SectionTitle.svelte";
  import Button from "../ui/Button.svelte";

  const initialFormData = { name: "", email: "", message: "" };
  const defaultFeedbackMessage = "Please fill all required fields";

  let formData = $state({ ...initialFormData });
  let isSending = $state(false);
  let feedbackMessage = $state(defaultFeedbackMessage);

  let isNameValid = $derived(formData.name.trim().length >= 2);
  let isEmailValid = $derived(formData.email.includes("@") && formData.email.includes("."));
  let isMessageValid = $derived(formData.message.trim().length >= 10);
  let isFormValid = $derived(isNameValid && isEmailValid && isMessageValid);
  let isButtonDisabled = $derived(!isFormValid || isSending);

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

  function resetFeedback() {
    feedbackMessage = defaultFeedbackMessage;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isFormValid) {
      return;
    }

    isSending = true;
    feedbackMessage = "Sending message...";

    await new Promise(function (resolve) {
      setTimeout(resolve, 1500);
    });

    isSending = false;
    feedbackMessage = "Your message has been sent successfully.";
    formData = { ...initialFormData };

    setTimeout(resetFeedback, 9000);
  }
</script>

<section id="contact-section" class="relative py-24 overflow-hidden border-b border-slate-900">
  <div class="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]"></div>
  <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30"></div>
  <div class="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black"></div>
  <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"></div>
  <div class="relative w-full max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
    <SectionBadge>Start your AI journey</SectionBadge>
    <SectionTitle highlight="Agentic AI?" size="large">Ready to Explore</SectionTitle>
    <div class="mt-8 flex flex-col sm:flex-row items-center gap-4">
      <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">Enroll at Holberton School →</Button>
      <Button href="https://www.holbertonschool.fr/admission" variant="secondary">Need more information?</Button>
    </div>
    <div class="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-500">
      <span class="flex items-center gap-2"><FolderCode class="size-4 text-violet-500" />Project-based learning</span>
      <span class="flex items-center gap-2"><Users class="size-4 text-violet-500" />Peer learning environment</span>
      <span class="flex items-center gap-2"><Sparkles class="size-4 text-violet-500" />AI-powered workflows</span>
    </div>
    <form onsubmit={handleSubmit} class="w-full max-w-2xl mt-8 p-8 flex flex-col items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40">
      <div class="w-full flex flex-col gap-2">
        <label for="name" class="ms-2 flex items-center gap-2 text-sm font-semibold"><User class="size-4 text-violet-500" />Full name</label>
        <input id="name" name="name" bind:value={formData.name} oninput={resetFeedback} class={getFieldClass(isNameValid)} type="text" placeholder="Your full name..." autocomplete="off" />
      </div>
      <div class="w-full flex flex-col gap-2">
        <label for="email" class="ms-2 flex items-center gap-2 text-sm font-semibold"><AtSign class="size-4 text-violet-500" />Email</label>
        <input id="email" name="email" bind:value={formData.email} oninput={resetFeedback} class={getFieldClass(isEmailValid)} type="email" placeholder="you@example.com" autocomplete="off" />
      </div>
      <div class="w-full flex flex-col gap-2">
        <label for="message" class="ms-2 flex items-center gap-2 text-sm font-semibold"><Mail class="size-4 text-violet-500" />Message</label>
        <textarea id="message" name="message" bind:value={formData.message} oninput={resetFeedback} class="{getFieldClass(isMessageValid)} min-h-32 resize-none" placeholder="Tell us about your project or learning goals!" autocomplete="off"></textarea>
      </div>
      <button type="submit" disabled={isButtonDisabled} class={getButtonClass(isButtonDisabled)}>{isSending ? "Sending..." : "Send message"}</button>
      <p class="min-h-5 text-sm text-slate-500">{feedbackMessage}</p>
    </form>
  </div>
</section>
