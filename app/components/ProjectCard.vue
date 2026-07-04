<template>
  <div class="card">
    <h3>{{ project.title }}</h3>
    <p>{{ project.desc }}</p>

    <div class="tags">
      <span v-for="t in project.stack" :key="t">{{ t }}</span>
    </div>

    <div class="links">
      <a :href="project.live">Live</a>
      <a :href="project.github">GitHub</a>
    </div>
  </div>
</template>

<script setup>
defineProps({
  project: Object
})
</script>