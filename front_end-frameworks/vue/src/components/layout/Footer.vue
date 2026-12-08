<script setup>
import Brand from "../ui/Brand.vue";
import SocialLink from "../ui/SocialLink.vue";

const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="bg-black px-6">
    <div class="max-w-6xl mx-auto pt-24 pb-12 grid md:grid-cols-5 gap-8">
      <div class="md:col-span-2 flex flex-col items-start gap-4">
        <Brand />
        <p class="text-xs text-slate-500">Explore the future of development with Agentic AI.</p>
        <div class="flex items-center gap-2">
          <SocialLink href="https://www.instagram.com/holbertonfrance/" label="Instagram" icon-class-name="bi bi-instagram" />
          <SocialLink href="https://www.tiktok.com/@holbertonfrance" label="TikTok" icon-class-name="bi bi-tiktok" />
          <SocialLink href="https://x.com/HolbertonFRA" label="X" icon-class-name="bi bi-twitter-x" />
          <SocialLink href="https://www.youtube.com/@HolbertonFrance" label="YouTube" icon-class-name="bi bi-youtube" />
        </div>
      </div>
      <div>
        <h3 class="mb-4 text-sm font-bold">Navigation</h3>
        <ul class="flex flex-col items-start gap-2 text-xs text-slate-500">
          <li><a href="#hero-section" class="hover:text-slate-50">Hero section</a></li>
          <li><a href="#about-section" class="hover:text-slate-50">About</a></li>
          <li><a href="#features-section" class="hover:text-slate-50">Features</a></li>
          <li><a href="#insights-section" class="hover:text-slate-50">Insights</a></li>
          <li><a href="#contact-section" class="hover:text-slate-50">Contact</a></li>
        </ul>
      </div>
      <div>
        <h3 class="mb-4 text-sm font-bold">Holberton School</h3>
        <ul class="flex flex-col items-start gap-2 text-xs text-slate-500">
          <li><a href="https://www.holbertonschool.fr/" target="_blank" rel="noopener noreferrer" class="hover:text-slate-50">About</a></li>
          <li><a href="https://www.holbertonschool.fr/methodologie" target="_blank" rel="noopener noreferrer" class="hover:text-slate-50">Methodology</a></li>
          <li><a href="https://www.holbertonschool.fr/a-propos" target="_blank" rel="noopener noreferrer" class="hover:text-slate-50">Story</a></li>
          <li><a href="https://www.holbertonschool.fr/" target="_blank" rel="noopener noreferrer" class="hover:text-slate-50">Agenda</a></li>
        </ul>
      </div>
      <div>
        <h3 class="mb-4 text-sm font-bold">Curriculum</h3>
        <ul class="flex flex-col items-start gap-2 text-xs text-slate-500">
          <li><a href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering" target="_blank" rel="noopener noreferrer" class="hover:text-slate-50">Bachelor</a></li>
          <li><a href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering#programme" target="_blank" rel="noopener noreferrer" class="hover:text-slate-50">Program</a></li>
        </ul>
      </div>
    </div>
    <div class="max-w-6xl mx-auto pt-6 pb-24 flex flex-col md:flex-row md:justify-between md:items-center text-xs text-slate-500 border-t border-slate-900">
      <p>© {{ currentYear }} <a href="https://github.com/Adamzou-lab" target="_blank" rel="noopener noreferrer" class="hover:text-slate-50">Adam Zouaoui</a></p>
      <p>Built for the Holberton School Front-end Frameworks curriculum.</p>
    </div>
  </footer>
</template>
