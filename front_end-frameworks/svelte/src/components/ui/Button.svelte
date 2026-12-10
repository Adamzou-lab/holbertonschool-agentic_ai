<script>
  let { children, href, variant = "primary" } = $props();

  let buttonClass = $derived.by(function () {
    let classes = "px-4 py-2 font-semibold rounded-md";
    if (variant === "primary") {
      classes += " bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40";
    }
    if (variant === "secondary") {
      classes += " border border-slate-800 bg-slate-950 hover:bg-slate-900";
    }
    return classes;
  });
</script>

<a {href} target="_blank" rel="noopener noreferrer" class={buttonClass}>{@render children?.()}</a>
