<script setup>
import { computed } from "vue";

const props = defineProps({
  href: { type: String, required: true },
  variant: { type: String, default: "primary" }
});

const buttonClass = computed(function () {
  let classes = "px-4 py-2 font-semibold rounded-md";
  if (props.variant === "primary") {
    classes += " bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40";
  }
  if (props.variant === "secondary") {
    classes += " border border-slate-800 bg-slate-950 hover:bg-slate-900";
  }
  return classes;
});
</script>

<template>
  <a :href="href" target="_blank" rel="noopener noreferrer" :class="buttonClass"><slot /></a>
</template>
