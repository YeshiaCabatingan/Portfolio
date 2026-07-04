<template>
  <section id="projects" class="section">
    <h2>Projects</h2>

    <div class="grid">
      <ProjectCard
        v-for="p in projects"
        :key="p.title"
        :project="p"
      />
    </div>
  </section>
</template>

<script setup>
const projects = [
  {
    title: "Task Manager App",
    desc: "A productivity app with real-time sync.",
    stack: ["Vue", "Firebase", "Tailwind"],
    github: "#",
    live: "#"
  },
  {
    title: "E-commerce UI",
    desc: "Modern storefront UI with cart system.",
    stack: ["Nuxt", "Stripe API"],
    github: "#",
    live: "#"
  }
]
</script>