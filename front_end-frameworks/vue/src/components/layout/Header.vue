<script setup>
import Brand from "../ui/Brand.vue";
import Button from "../ui/Button.vue";
</script>

<template>
  <header class="fixed top-0 inset-x-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-900">
    <div class="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
      <Brand />
      <div class="flex items-center gap-8 text-xs">
        <nav class="hidden md:flex items-center gap-8">
          <a href="#about-section" class="text-xs text-slate-500 hover:text-slate-50">About</a>
          <a href="#features-section" class="text-xs text-slate-500 hover:text-slate-50">Features</a>
          <a href="#insights-section" class="text-xs text-slate-500 hover:text-slate-50">Insights</a>
          <a href="#contact-section" class="text-xs text-slate-500 hover:text-slate-50">Contact</a>
        </nav>
        <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">Enroll now</Button>
      </div>
    </div>
  </header>
</template>
