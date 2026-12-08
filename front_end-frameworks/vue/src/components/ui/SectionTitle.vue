<script setup>
import { computed } from "vue";

const props = defineProps({
  highlight: { type: String, required: true },
  size: { type: String, default: "default" }
});

const titleClass = computed(function () {
  let classes = "font-black tracking-tight leading-none";
  if (props.size === "default") {
    classes += " text-4xl md:text-5xl";
  }
  if (props.size === "large") {
    classes += " text-5xl md:text-7xl";
  }
  return classes;
});
</script>

<template>
  <h2 :class="titleClass"><slot /><span class="block text-violet-300">{{ highlight }}</span></h2>
</template>
