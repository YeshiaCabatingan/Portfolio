<template>
  <header :class="['nav', { scrolled }]">
    <nav>
      <a href="#hero">Home</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const scrolled = ref(false)

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 20
  })
})
</script>