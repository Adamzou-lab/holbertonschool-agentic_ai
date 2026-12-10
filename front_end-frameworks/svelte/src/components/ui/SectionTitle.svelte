<script>
  let { children, highlight, size = "default" } = $props();

  let titleClass = $derived.by(function () {
    let classes = "font-black tracking-tight leading-none";
    if (size === "default") {
      classes += " text-4xl md:text-5xl";
    }
    if (size === "large") {
      classes += " text-5xl md:text-7xl";
    }
    return classes;
  });
</script>

<h2 class={titleClass}>{@render children?.()}<span class="block text-violet-300">{highlight}</span></h2>
