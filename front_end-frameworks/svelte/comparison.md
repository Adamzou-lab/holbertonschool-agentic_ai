# Svelte compared with React and Vue.js

In this document I analyze the Svelte version of my Agentic AI landing page, in `front_end-frameworks/svelte`. It is the third version of the same page, after React and Vue.js. I already compared those two in `front_end-frameworks/vue/comparison.md`, so here I concentrate on what Svelte does differently, and I only bring React or Vue back when the contrast helps. The three projects share Vite, Tailwind CSS, the data files and the folder structure, so the framework is the only thing that really changes between them.

## Overall comparison

My Svelte page looks and behaves like the two previous ones. When its production build was compared with the React one in a browser, the only differences were the three corrections I had already made in the Vue version, and the contact form gave the same messages at every step.

Across the three frameworks I found the same building blocks. The page is a tree of components, data goes down through props, a parent can pass content to a child, every list needs a key, the Insights section is filled after the first render, and the form derives its validity from its state.

What changes most is where the work happens. React and Vue ship a runtime that works out in the browser what has to be updated while the page is used. Svelte is first of all a compiler. At build time it reads each `.svelte` file, sees which values are declared with `$state` and where they are read, and generates code that updates exactly those parts of the page. This is why my Svelte code is the shortest of the three, and why its production JavaScript file is the lightest, 86 kB before compression and 31 kB after, roughly a third of the React file.

## Svelte components

A Svelte component is a `.svelte` file. I put the JavaScript in a `<script>` tag and write the markup directly below it, with no wrapping `<template>` tag and no `return`. My `StatCard.svelte` shows the whole idea.

```svelte
<script>
  let { value, label } = $props();
</script>

<div class="p-6 rounded-xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
  <strong class="block text-4xl font-black text-violet-300">{value}</strong>
```

In its organization, Svelte reminded me of Vue, with logic and markup in one file and a script that runs once per instance. In the way it reads props, it reminded me of React, since I use plain JavaScript destructuring instead of an object of declarations.

What felt simpler is that a component without logic is almost pure HTML. `StatCard` has 7 non empty lines in Svelte, against 6 in React and 12 in Vue, where the `defineProps` block and the `<template>` tag take most of the extra space. What surprised me is that a `.svelte` file is not valid JavaScript on its own. I never import `$props()`, because it is a rune, a keyword that only the Svelte compiler understands and replaces with real code.

## Templates and syntax

In a Svelte template, single braces hold JavaScript expressions, and logic is written as blocks that open with `#`, continue with `:` and close with `/`. Attributes keep their HTML names, as in Vue, and values are passed with braces, as in JSX.

```svelte
<a {href} target="_blank" rel="noopener noreferrer" class={buttonClass}>{@render children?.()}</a>
```

This line from my `Button.svelte` mixes both influences. `class` is the HTML name, `{buttonClass}` passes a value the JSX way, and `{href}` is a Svelte shortcut for `href={href}`. The `@render` tag displays whatever I write between the `<Button>` tags, and I come back to it in the next part.

I find this kind of template easier to follow than JSX, because the markup is not interrupted by function calls, and lighter than Vue, because the logic surrounds the elements instead of being written as special attributes on them. The downside is that this syntax only exists in Svelte, and it changed a lot with Svelte 5. Many examples online still use `export let`, `on:click` or `<slot>`, which belong to Svelte 4 and which my project does not use.

## Props and data flow

I read props with the `$props()` rune and destructuring, and I write default values as destructuring defaults, exactly like in my React version.

```svelte
let { children, href, variant = "primary" } = $props();
```

```jsx
export default function Button ({ children, href, variant = "primary" }) {
```

The two lines list the same props, including `children`. This is a real change compared with my Vue version, where the content between the tags went into a `<slot />` instead of a prop. Svelte 5 turns it back into a prop, but it is a snippet and not a plain value, so I cannot simply write `{children}` as in React. I render it with `{@render children?.()}`, and the `?.` avoids an error when a button is used without content.

Data still flows in one direction. `Hero` passes `value` and `label` to `StatCard`, and the card only displays them. Like React, Svelte does not check prop types at runtime unless JSDoc or TypeScript is added, which I did not do here. The icon of `FeatureCard` was easier than in Vue. A component stored in a variable can be used directly as a tag, so I rename the prop to `Icon` and write `<Icon class="size-5" />`, the same way as in React.

## State and reactivity

I declare reactive state with `$state` and change it with a normal assignment, without a setter and without `.value`.

```svelte
let formData = $state({ ...initialFormData });
let isSending = $state(false);
```

```svelte
isSending = true;
feedbackMessage = "Sending message...";
```

In `Contact.jsx`, the same two changes are `setIsSending(true)` and `setFeedbackMessage("Sending message...")`, and in `Contact.vue` they go through `.value`. All three express the same intention, but only Svelte lets me write it as if these were ordinary variables.

Derived values follow the same idea with `$derived`.

```svelte
let isNameValid = $derived(formData.name.trim().length >= 2);
```

One line is enough, and the disabled state of the button is built the same way with `isButtonDisabled`, so I never update it by hand. Over the whole component, the gap is clear. Without empty lines, `Contact` has 99 lines in React, 126 in Vue and 87 in Svelte. Part of the Vue count comes from its formatting rules, which put long attributes on separate lines, but the Svelte logic itself is also shorter.

What this part taught me is that the setter in React and `.value` in Vue are both ways of telling the framework that something changed. In Svelte, the compiler sees the assignment itself, so I do not have to tell it. The limit is that this only works for values declared with a rune such as `$state`. If I reassign a plain `let` that the template uses, the page does not update, and the compiler only shows a warning.

## Rendering logic

Svelte uses blocks for conditions and for lists, and my `Insights.svelte` contains both.

```svelte
{#if error}
  <p class="text-sm text-slate-500">{error}</p>
{:else}
  {#each insights as insight, index (insight.title)}
    <InsightCard {insight} {index} />
  {/each}
{/if}
```

The `{:else}` branch is the part I prefer. In Vue I needed a `<template v-else>` wrapper to place the list in the second branch, and in React I wrote two separate expressions. Here the blocks surround the markup, so the two branches fit together without any extra element.

The `{#each}` line holds everything about the list. The item comes after `as`, the index comes second, as in Vue, and the key goes between parentheses at the end, where React and Vue use a `key` attribute. An `{#each}` block can also have its own `{:else}` branch for an empty list. I did not need it, because the Insights section stays empty while the data loads, as in the React version.

## Lifecycle and side effects

My Insights section loads its data once the component is on the page. In Svelte I do this with `onMount`.

```svelte
onMount(function () {
  loadInsights();
});
```

`onMount` plays the same role as `onMounted` in my Vue version and as the `useEffect` with an empty array in my React version. I call `loadInsights()` inside a callback. Passing it directly would also work, because Svelte only uses a function returned synchronously as cleanup code, and it ignores the promise returned by an `async` function.

For code that has to run again when a value changes, Svelte 5 has a separate rune, `$effect`. I did not need it, since the data is loaded only once, but it made me notice that Svelte, like Vue, splits into two tools what React handles with `useEffect` alone.

## Forms and events

I link each field to the state with `bind:value`, which updates the state when the visitor types and updates the field when the state changes.

```svelte
<input id="name" name="name" bind:value={formData.name} oninput={resetFeedback} class={getFieldClass(isNameValid)} type="text" placeholder="Your full name..." autocomplete="off" />
```

`bind:value` is the Svelte counterpart of `v-model`, and it replaces the controlled input I wrote in React. The same input also carries `oninput={resetFeedback}`, so the binding and the event listener sit side by side on one element.

Events are attributes written in lowercase, like in HTML, with `onsubmit` on the form and `oninput` on the fields. Svelte event attributes are case sensitive, so if I wrote `onSubmit` out of React habit, the listener would wait for an event called `Submit`, which never happens. Svelte 5 also has no modifier like `.prevent`, so my `handleSubmit` calls `event.preventDefault()` itself, with the same line as in the React version.

## Project organization

My Svelte project keeps the same folders as the two others, `components` with `ui`, `cards`, `layout` and `sections`, then `data` and `services`. Each project has 22 files in `src`. The data files and the service were copied as they were, apart from the icon import in `features.js`, which now comes from `@lucide/svelte`.

The Svelte conventions brought a few changes. My `main.js` uses `mount(App, { target })` where React uses `createRoot` and Vue uses `createApp`. The project also has a `svelte.config.js` file for the compiler. The Vite template created it without a semicolon, so ESLint failed until `npm run fix` corrected it. The template adds a `jsconfig.json` file as well, which the editor uses to check the JavaScript inside `.svelte` files, and my `package.json` has the `test` script required by the project, which runs the lint and then the build.

A Svelte component can also hold a `<style>` block that only applies to that component. I did not use it, because all my styling comes from Tailwind classes, as in the React and Vue versions.

## AI-assisted migration

For this third version I used Claude again, through Claude Code. This time the assistant had two references. My React project stayed the model for the content, the classes and the behavior, and my Vue project already contained the decisions taken during the previous migration, such as the three corrections of the React model, validation written as derived values, and a copy of the initial form data for the reset. Most of these decisions carried over to Svelte with a shorter syntax.

The organization of my project also made the work easier. Since the data, the service and the components were already separate, every file had an obvious counterpart, and four of the 22 files could be copied almost unchanged. A component mixing data, logic and markup would have been harder to convert and harder to compare.

What went well is that the generated code passed ESLint, the build and the Svelte compiler without any warning, apart from the semicolon in `svelte.config.js`. The icons were also identical to React this time, while two of them are drawn a little differently in my Vue version.

The main point to watch was the Svelte version itself. Svelte 5 replaced a large part of the syntax, and an assistant that learned from older code can still write `export let`, `on:submit|preventDefault` or `<slot>`, which compile in some cases. The project was searched for these patterns and for leftovers of React, and none were found. The other point was the class of the first Insights card. React builds that class string by hand, while my Svelte version uses the class array syntax added in Svelte 5.16, so the result had to be checked in the browser, where the first card still spans two columns.

The lesson I take from this migration is different from the Vue one. With Svelte, the biggest risk was not a wrong conversion but an outdated one. I need to know which version of a framework I am using and to check the code against its official documentation, not only against what an assistant or an online example suggests.

## Professional perspective

Working on the same page in three frameworks showed me that adapting to a new one is mostly about recognizing ideas I already know under a new syntax. After React and Vue, every part of the Svelte version had an equivalent, a prop, a derived value, a list with a key, a lifecycle function, a bound input. Svelte took me less time to understand because the concepts were already there.

This is why I think component architecture matters more than syntax. The choices that made three migrations possible are the same in each version, a small `Button` reused everywhere, cards that only display what they receive, sections that own their state, and data kept outside the interface. These choices would survive a fourth framework, while the syntax would not.

AI lowers the barrier between frameworks because it knows the equivalences, writes them in minutes and can explain any line when I ask. It does not replace my own understanding. If I cannot explain why `$derived` replaced my validation functions or why `bind:value` removed `handleChange`, I cannot fix the form when it breaks, defend my code in a review, or notice when the assistant gives me Svelte 4 syntax in a Svelte 5 project. Reading, testing and correcting the code remain my responsibility.
