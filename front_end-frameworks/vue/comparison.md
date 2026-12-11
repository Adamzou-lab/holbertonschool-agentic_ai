# React and Vue.js comparison

In this document I compare two versions of my Agentic AI landing page. I built the first one with React, in `front_end-frameworks/react`, then migrated it to Vue.js, in `front_end-frameworks/vue`. Both projects use Vite, Tailwind CSS, Lucide and Bootstrap Icons, so the differences I describe come from the frameworks and not from the tooling. Every code sample below is taken from one of my two projects.

## Components

In React, a component is a JavaScript function that returns JSX. My `StatCard.jsx` is a single function, and its parameters are the data it receives.

```jsx
export default function StatCard ({ value, label }) {
    return <div className="p-6 rounded-xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
```

In Vue, a component is a `.vue` file, called a Single File Component. The logic goes in `<script setup>` and the markup goes in `<template>`. I do not write a function or an export, because the file itself is the component.

```vue
<script setup>
defineProps({
  value: { type: String, required: true },
  label: { type: String, required: true }
});
</script>
```

The idea is the same on both sides. I split the page into small pieces, each piece receives data, and `App` assembles them in the same order. My two projects contain exactly the same list of components.

The main difference I noticed is when the code runs. React calls the component function again each time its state changes. Vue runs `<script setup>` once per component instance, then updates only what depends on the data that changed. A component without logic is also shorter in Vue, and my `SectionBadge.vue` contains nothing but a template.

## Templates

JSX is JavaScript that looks like HTML. Attributes follow JavaScript names, so `class` becomes `className` and `for` becomes `htmlFor`, and any expression can be written between braces.

```jsx
<label htmlFor="name" className="ms-2 flex items-center gap-2 text-sm font-semibold">
```

A Vue template is HTML with extra syntax. Standard attributes keep their names, double braces display a value, and a colon before an attribute means that its value is JavaScript.

```vue
<a :href="href" target="_blank" rel="noopener noreferrer" :class="buttonClass"><slot /></a>
```

What I like in JSX is that there is only one language to know. I write a list, a condition or a variable exactly as in any JavaScript file. The drawback is that logic and markup mix quickly. In `About.jsx`, the `.map()` adds a function, a `return` and several closing brackets in the middle of the HTML.

What I like in Vue templates is readability, since `About.vue` keeps the shape of the final HTML. The price is a specific vocabulary, with `v-for`, `v-if`, `v-model`, `:` and `@`, and I have to remember that `.value` is required in the script but not in the template.

## Props

In React, props are the argument of the function. I give a default value with plain JavaScript destructuring, and the content placed between the tags arrives in `children`.

```jsx
export default function Button ({ children, href, variant = "primary" }) {
```

In Vue, I declare props with `defineProps`, each with a type and either a default value or a required flag. The content placed between the tags goes into `<slot />`, so it is not a prop.

```vue
const props = defineProps({
  href: { type: String, required: true },
  variant: { type: String, default: "primary" }
});
```

In both projects, data goes from parent to child and the child never modifies it. `Hero` gives `value` and `label` to `StatCard` with the same line in both versions.

The Vue declaration is longer, but it documents the component and displays a warning in development when a type is wrong, a check that my React version does not have. The icon of `FeatureCard` shows another difference. In React I rename the prop with `icon: Icon` and use it as a tag, while in Vue I had to use a dynamic component.

```vue
<component :is="icon" class="size-5" />
```

## State management

React stores state with `useState`, which returns the current value and a function to replace it. My `Contact.jsx` has three states.

```jsx
const [formData, setFormData] = useState(initialFormData);
const [isSending, setIsSending] = useState(false);
```

Vue stores state with `ref`, and in the script I read and change the value through `.value`.

```vue
const formData = ref({ ...initialFormData });
const isSending = ref(false);
```

In both cases, changing the state updates the page, and the state belongs to the component that declares it. I did not need any external library, because no state is shared between sections.

The way to change the state is different. React expects a new value given to the setter, which is why my `handleChange` copies the object with `{ ...formData, [name]: value }`. Vue tracks the object itself, so I can modify a single field directly. This had a consequence in `Contact.vue`. I had to copy the initial object with `{ ...initialFormData }`, otherwise typing in the form would have modified the object used to reset it.

Derived values are handled differently too. React recalculates `isNameValid()` at each render. Vue uses `computed`, which remembers the result until the field it reads changes.

```vue
const isNameValid = computed(function () {
  return formData.value.name.trim().length >= 2;
});
```

## Lifecycle

My Insights section loads its data when it appears. In React I do this with `useEffect` and an empty dependency array, which means that the effect does not depend on any value.

```jsx
useEffect(function () {
    async function loadInsights() {
```

Vue has a function whose name describes the moment when it runs.

```vue
onMounted(loadInsights);
```

Both versions start with an empty list, display the section, call `getInsights()`, then fill the list or store an error message.

I see `useEffect` as the more general tool. It synchronizes a component with something external, and its array decides when it runs again. If I forgot that array in `Insights.jsx`, the effect would run after every render. In development, `StrictMode` also runs the effect twice to reveal mistakes. `onMounted` covers one case only and runs once, and Vue offers other functions, such as `watch`, to react to a change. Vue also accepts an `async` function directly, while in React I have to declare `loadInsights` inside the effect or call it from there, because an effect may only return a cleanup function.

## Conditional rendering

React uses JavaScript operators. In `Insights.jsx`, the message appears only if `error` is not empty.

```jsx
{error && <p className="text-sm text-slate-500">{error}</p>}
```

Vue uses directives placed on the element.

```vue
<p v-if="error" class="text-sm text-slate-500">{{ error }}</p>
<template v-else>
```

In both cases, the element is removed from the page when the condition is false, and not only hidden.

In React I had to write the opposite condition a second time, with `!error &&` before the list. Vue links the two cases with `v-else`, so they cannot contradict each other. The `<template>` tag groups elements without adding one to the page, like a fragment in React. For a short text, I used the same ternary operator in both projects, `isSending ? "Sending..." : "Send message"`.

## Dynamic rendering

React transforms an array into elements with `.map()`.

```jsx
{features.map(feature => {
    return (
        <FeatureCard
            key={feature.title}
```

Vue repeats the element that carries `v-for`.

```vue
<FeatureCard
  v-for="feature in features"
  :key="feature.title"
```

My data files are the same in both projects, except for the import of the icons in `features.js`. Both frameworks need a unique key to recognize each item, and when I add an object in `steps.js`, a new step appears on the page without any change to the component.

For me, the difference is mostly about reading. `.map()` is ordinary JavaScript and can be combined with any array method. `v-for` is shorter and keeps the structure of the HTML visible. The index is available in both, as the second parameter of `.map()` or with `(insight, index) in insights`, and I use it to make the first Insights card wider.

## Forms

React uses controlled inputs. The field displays the state, and every keystroke calls a function that updates the state.

```jsx
function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setFeedbackMessage(defaultFeedbackMessage);
}
```

Vue links the field and the state in both directions with `v-model`.

```vue
v-model="formData.name"
```

The behavior is the same in my two versions. The name needs two characters, the email needs an at sign and a dot, and the message needs ten characters. The button stays disabled until everything is valid, the sending is simulated for 1.5 seconds, then the form is emptied.

With `v-model`, I no longer need `handleChange` to copy the value. The only part left is `resetFeedback`, which restores the default message when the visitor types. React asks for more code, but it lets me see the whole path of the data. Vue hides this path behind one directive, which is faster to write but which I first had to understand, since `v-model` is a shortcut for a value and an event listener.

## Events

React passes a function to an attribute written in camelCase, and I stop the default behavior of the form inside that function.

```jsx
async function handleSubmit(event) {
    event.preventDefault();
```

Vue listens to an event with `@`, and a modifier can stop the default behavior directly in the template.

```vue
@submit.prevent="handleSubmit"
```

Both versions give a reference to a function, which the framework calls when the event happens. Without `preventDefault()` or `.prevent`, the browser would reload the page when the form is sent.

Thanks to the modifier, my `handleSubmit` in `Contact.vue` does not receive the event and contains only the sending logic. The names also differ for text fields. React uses `onChange` for each keystroke, while Vue uses `@input`, which is the name of the native browser event.

## Project organization

My two projects have the same folders. `components` is divided into `ui`, `cards`, `layout` and `sections`, `data` holds the content, and `services` holds the function that provides the insights.

| Role              | React                        | Vue                            |
| ----------------- | ---------------------------- | ------------------------------ |
| Entry point       | `main.jsx` with `createRoot` | `main.js` with `createApp`     |
| Root component    | `App.jsx`                    | `App.vue`                      |
| Component files   | `.jsx`                       | `.vue`                         |
| Vite plugin       | `@vitejs/plugin-react`       | `@vitejs/plugin-vue`           |
| Lucide package    | `lucide-react`               | `lucide-vue-next`              |
| ESLint rules      | `eslint-plugin-react-hooks`  | `eslint-plugin-vue`            |

The folders depend on the project and not on the framework, which let me migrate file by file. The content of `steps.js` and `insights.js` did not change at all, because these files contain no framework code.

The imports are slightly different. I write the `.vue` extension in the Vue project, while the React project omits `.jsx`. The size of the result is different as well. With the versions I installed in December 2026, the production JavaScript file weighs about 249 kB for React and 95 kB for Vue, or 77 kB and 35 kB once compressed.

## AI-assisted migration

### What AI tools were used

I used Claude, through Claude Code, for this migration. I asked it to read my React project first, then to create the Vue project with Vite, convert the components, and run ESLint and the production build. I set clear limits in my request, with the same texts, the same Tailwind classes, the same folders, no extra package and no inline style.

### What worked well

The conversion of the markup was reliable, because most of it follows fixed equivalences such as `className` to `class`, `.map()` to `v-for` and `useState` to `ref`. The generated code passed ESLint and the build.

The two production builds were also compared automatically in a browser, at 390, 768 and 1280 pixels wide. The 247 elements of the page had the same position, size and color, except for the Features badge, whose text was corrected. The same form scenario, the navigation links and the error message of the Insights section were then tested in both versions.

### What required manual corrections

Some points could not be converted line by line and needed a decision.

- My React model contained small defects that a faithful copy would have kept. The badge of the Features section said "Feature", the header links kept the same color on hover, and the cards were `<a>` tags without a link. The Vue version uses "Features", a visible hover color and `<article>` tags.
- The recommended rules of `eslint-plugin-vue` reject component names made of one word, such as `Hero` or `Footer`. I disabled the rule `vue/multi-word-component-names` to keep the same names as in React.
- The icons of `lucide-vue-next` are functions, so the `icon` prop of `FeatureCard` accepts both `Object` and `Function`.
- The package `lucide-vue-next` is marked as deprecated on npm. I kept it because the project requires it. Its drawings of the two brain icons are slightly different from those of `lucide-react`.

### Lessons learned during the migration process

I learned that an assistant copies the model it receives, including its mistakes, so I have to check the source project before migrating it. A precise request matters as much as the tool, because each rule written in advance avoids a correction later.

A successful build does not prove that two pages are identical. Comparing both versions side by side, at several widths and with the same actions, is what confirms the result. Finally, knowing the equivalences is not enough to understand the code. The form is a good example, since `v-model`, `computed` and the copy of the initial object only made sense to me once I understood how Vue tracks changes.
