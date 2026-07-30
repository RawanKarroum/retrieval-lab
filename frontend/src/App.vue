<script setup lang="ts">
import HealthStatus from './components/HealthStatus.vue'
</script>

<template>
  <main class="app">
    <h1>Retrieval Lab</h1>
    <p class="subtitle">Compare standard RAG and agentic RAG pipelines</p>
    <HealthStatus />
  </main>
</template>

<style scoped>
.app {
  max-width: 640px;
  margin: 4rem auto;
  padding: 0 1.5rem;
  text-align: center;
}

h1 {
  margin: 0;
  font-size: 2.25rem;
  color: var(--text-h);
}

.subtitle {
  margin: 0.75rem 0 0;
  color: var(--text);
}
</style>
