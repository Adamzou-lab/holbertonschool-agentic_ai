# Svelte compared with React and Vue.js

This document analyzes the Svelte version of the Agentic AI landing page, in `front_end-frameworks/svelte`, and compares it with the React and Vue.js versions of the same page. The comparison between React and Vue.js is already written in `front_end-frameworks/vue/comparison.md`, so this file focuses on what Svelte changes. All three projects use Vite, Tailwind CSS, the same data files and the same folders, which makes the framework the only real variable.

## Overall comparison

The three versions render the same page. A browser comparison of the production builds at 390, 768 and 1280 pixels wide found the same 247 elements with the same positions, sizes and colors, apart from three corrections made on purpose in Vue and Svelte. The same form scenario gives the same messages, the same disabled states and the same reset in all three.

Several concepts appeared in all three frameworks. The page is a tree of components, data goes down through props, the content between two tags can be passed to a child, lists need a key, the Insights section starts empty and is filled after the first render, and the form keeps its values in state and derives its validity from them.

The differences are about who does the work. React runs the component function again on every change and compares the result. Vue runs the setup code once and tracks the `ref` values that are read. Svelte also runs the script once, but a compiler rewrites each component at build time. Reads and assignments of `$state` variables become calls to its reactivity system, and the generated code updates the page directly instead of comparing two versions of it. The Svelte version is the shortest to write and produces the smallest JavaScript file, about 86 kB against 95 kB for Vue and 249 kB for React, or 31 kB, 35 kB and 77 kB once compressed.

## Svelte components

A Svelte component is a `.svelte` file. The JavaScript goes in a `<script>` tag and the markup is written directly in the file, without a wrapping `<template>` tag and without a `return`. `StatCard.svelte` shows the whole idea.

```svelte
<script>
  let { value, label } = $props();
</script>

<div class="p-6 rounded-xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
  <strong class="block text-4xl font-black text-violet-300">{value}</strong>
```

The same component is one function in React and a Single File Component in Vue. Svelte is closest to Vue in its organization, with logic and markup in one file and a script that runs once per instance. It is closest to React in the way it reads props, with plain JavaScript destructuring instead of an object of declarations.

What felt simpler is that a component without logic is almost only HTML. `StatCard` has 7 non empty lines in Svelte, 6 in React and 12 in Vue, where most of the extra lines are the `defineProps` declaration and the `<template>` tag. What can be surprising is that the file is not valid JavaScript. The `$props()` call is not imported from anywhere, because it is a rune, a keyword that the Svelte compiler understands and replaces.

## Templates and syntax

Svelte templates are HTML with single braces for JavaScript expressions, and blocks that open with `#`, continue with `:` and close with `/`. Attributes keep their HTML names, as in Vue, and a value is passed with braces, as in JSX.

```svelte
<a {href} target="_blank" rel="noopener noreferrer" class={buttonClass}>{@render children?.()}</a>
```

This line from `Button.svelte` mixes the two inspirations. `class` is the HTML name, `{buttonClass}` is the JSX way to pass a value, and `{href}` is a Svelte shortcut for `href={href}`. The `@render` tag has no equivalent name in the other two, it displays the content written between the `<Button>` tags.

The advantage is that the template stays close to the final HTML, like Vue, without a separate vocabulary of attributes such as `v-if`, `v-for` or `:class`. Logic is written as blocks around the markup instead of directives on the element. The limitation is that this syntax only exists in Svelte. Brace blocks cannot be used outside a `.svelte` file, and the syntax changed between Svelte 4 and Svelte 5, so many examples found online use `export let`, `on:click` or `<slot>`, which the Svelte 5 version does not use.

## Props and data flow

Props are read with the `$props()` rune and destructuring. A default value is written as a default in the destructuring, exactly as in the React version.

```svelte
let { children, href, variant = "primary" } = $props();
```

```jsx
export default function Button ({ children, href, variant = "primary" }) {
```

The list of props is identical in both lines, including `children`. In Vue, the same component declares `href` and `variant` with `defineProps`, and the content goes into a `<slot />`. Svelte 5 brings this content back to a prop, like React, but it has to be displayed with `{@render children?.()}`, because it is a snippet and not a value.

What stayed similar in the three frameworks is the direction of the data. `Hero` passes `value` and `label` to `StatCard`, the card displays them, and nothing goes back up. The difference is in the checks. Vue declares a type for each prop and warns in development when a value has the wrong type. Svelte, like React, does not check prop types at runtime unless JSDoc or TypeScript is added. The icon of `FeatureCard` shows a small gain. React and Svelte both rename the prop with `icon: Icon` and use it as a tag, while Vue needed a `<component :is>` and a type of `[Object, Function]`.

## State and reactivity

Reactive state is declared with `$state`, and it is changed with a normal assignment. There is no setter as in React and no `.value` as in Vue.

```svelte
let formData = $state({ ...initialFormData });
let isSending = $state(false);
```

```svelte
isSending = true;
feedbackMessage = "Sending message...";
```

In `Contact.jsx`, the same two changes are `setIsSending(true)` and `setFeedbackMessage("Sending message...")`. In `Contact.vue`, they are `isSending.value = true` and `feedbackMessage.value = "Sending message..."`. The intention is the same, but Svelte hides the mechanism completely.

Derived values follow the same idea with `$derived`.

```svelte
let isNameValid = $derived(formData.name.trim().length >= 2);
```

This is one line, where Vue needs a `computed` with a function and React needs a function called again on every render. The difference in the amount of code is visible on the whole component. Without empty lines, `Contact` has 99 lines in React, 126 in Vue and 87 in Svelte. The Vue count is partly due to its formatting rules, which put long attributes on separate lines, but the logic itself is also shorter in Svelte.

This shows that reactivity is always the same problem, knowing which part of the page depends on which value. React answers it by running everything again and comparing. Vue answers it at runtime by watching which `ref` is read. Svelte moves part of the answer to build time, where the compiler turns ordinary reads and assignments into tracked operations, which is why its code can look like plain variables. The price is that this behavior only exists in `.svelte` files and in files that use runes. The copy `{ ...initialFormData }` is still needed, as in Vue, so that the state and the object used for the reset stay separate.

## Rendering logic

Svelte uses blocks for both conditions and lists. `Insights.svelte` contains both.

```svelte
{#if error}
  <p class="text-sm text-slate-500">{error}</p>
{:else}
  {#each insights as insight, index (insight.title)}
    <InsightCard {insight} {index} />
  {/each}
{/if}
```

In React, the same logic is written with two expressions, `{error && ...}` and `{!error && insights.map(...)}`, so the condition appears twice. In Vue, `v-if` and `v-else` are attributes placed on two elements, and the list needed a `<template v-else>` wrapper with `v-for` inside. Svelte wraps the markup in blocks instead of adding attributes to it, so the `{:else}` branch does not need an extra element.

The key is written between parentheses at the end of the `{#each}` line, where React and Vue use a `key` attribute. The index is the second name after `as`, as in Vue, while React receives it as the second parameter of `.map()`. Svelte reads like a template language, which keeps the structure visible, but it is less flexible than `.map()`, which can be chained with any other array method.

## Lifecycle and side effects

The Insights section loads its data after the component is on the page. Svelte does this with `onMount`.

```svelte
onMount(function () {
  loadInsights();
});
```

This is the closest to Vue's `onMounted(loadInsights)`, a function named after the moment when it runs, and it runs once. React needs `useEffect` with an empty dependency array to get the same result, and in development `StrictMode` runs it twice.

What remained similar is the sequence. All three versions start with an empty list, render the section, call `getInsights()`, then either fill the list or store an error message. The async function is called from inside the callback in React and in Svelte. Passing it directly to `onMount` would also work, but Svelte only uses a function returned synchronously as a cleanup, so a returned promise is ignored.

Svelte also has `$effect` for code that must run again when a value changes. It is not needed in this project, because the data is loaded once. This separation matches Vue, where `onMounted` and `watch` are two different tools, while React uses `useEffect` for both cases.

## Forms and events

Form inputs are linked to state with `bind:value`, which updates the state when the visitor types and updates the field when the state changes.

```svelte
<input id="name" name="name" bind:value={formData.name} oninput={resetFeedback} class={getFieldClass(isNameValid)} type="text" placeholder="Your full name..." autocomplete="off" />
```

This replaces the controlled input of React, `value={formData.name}` with `onChange={handleChange}`, and plays the same role as `v-model` in Vue. As in Vue, `handleChange` disappears, and only `resetFeedback` remains, to restore the default message.

Events are written as attributes in lowercase, `onsubmit` and `oninput`, with a function as value. This is close to React, which uses `onSubmit` in camelCase. Svelte 5 has no modifier such as `.prevent` in Vue, so `handleSubmit` calls `event.preventDefault()` itself, exactly like the React version. Writing `onSubmit` with a capital letter in Svelte would not attach the listener, which is an easy mistake when coming from React.

## Project organization

The Svelte project has the same folders as the two others, `components` with `ui`, `cards`, `layout` and `sections`, then `data` and `services`. Each project has 22 files in `src`, and the three data files are the same except for the import of the icons in `features.js`, which comes from `@lucide/svelte`.

Some changes come from Svelte conventions. `main.js` uses `mount(App, { target })` instead of `createRoot` or `createApp`. The project has a `svelte.config.js` file for the compiler, which the Vite template created without a semicolon, so ESLint failed until `npm run fix` corrected it. The template also adds a `jsconfig.json` file, used by the editor to check the JavaScript in `.svelte` files. The `package.json` file has a `test` script required by the project, which runs the lint and then the build.

Svelte components can also contain a `<style>` block scoped to the component. It is not used here, because all the styling comes from Tailwind classes, as in the React and Vue versions.

## AI-assisted migration

The migration was done with Claude, through Claude Code, in the same way as the Vue.js migration. The assistant read the React project, created the Svelte project with Vite, wrote the components with the Svelte 5 runes, then ran the lint, the build and a browser comparison.

The two previous versions helped in different ways. React remained the reference for the content, the classes and the behavior. The Vue version had already solved some decisions, such as the three corrections of the React model, the conversion of validity functions into derived values, and the reset of the form with a copy of the initial object. Svelte reuses these decisions with a shorter syntax.

What worked well is that the generated code passed ESLint, the build and the Svelte compiler without warnings, apart from the `svelte.config.js` semicolon created by the template. The browser comparison found no difference with React other than the three planned corrections. The icons were also identical this time, while `lucide-vue-next` draws two icons slightly differently in the Vue version.

What required manual review was mostly the version of Svelte. An assistant trained on older code can produce Svelte 4 syntax, such as `export let`, `on:submit|preventDefault` or `<slot>`, which still compiles in some cases. The project was searched for these patterns and for leftovers of React, and none were found. The second point was the class of the first Insights card. React builds the class string by hand, while the Svelte version uses the class array syntax added in Svelte 5.16. The result had to be checked in the browser, where the first card still spans two columns.

The structure of the project had a direct effect on the quality of the migration. Because the data, the service and the components were already separated, each file had an obvious counterpart, and the data files could be copied almost unchanged. A component that mixed data, logic and markup would have been harder to convert and harder to compare.

## Professional perspective

Adapting to a new framework was mostly a matter of recognizing familiar ideas under a new syntax. After React and Vue, every part of the Svelte version had an equivalent, a prop, a derived value, a list with a key, a lifecycle function, a bound input. Learning Svelte took less time because the concepts were already understood.

This is why component architecture matters more than syntax. The decisions that made three migrations possible are the same in each version, a small `Button` reused everywhere, cards that only display what they receive, sections that own their state, and data kept outside the interface. These decisions would survive a fourth framework, while the syntax would not.

AI reduces the barrier between frameworks because it knows the equivalences and writes them quickly. It turned a known component into a new syntax in minutes, and it can explain each line on request. It does not remove the need to understand the result. The generated code still has to be read, the lint and the build have to be run, the page has to be compared with the original, and every behavior has to be tested, because a page can build without errors and still differ from the reference or use an outdated syntax.
