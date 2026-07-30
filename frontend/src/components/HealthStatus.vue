<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getHealth, type HealthResponse } from '../api/client'

type Status = 'loading' | 'connected' | 'error'

const status = ref<Status>('loading')
const health = ref<HealthResponse | null>(null)
const errorMessage = ref('')

onMounted(async () => {
  try {
    health.value = await getHealth()
    status.value = 'connected'
  } catch (error) {
    status.value = 'error'
    errorMessage.value =
      error instanceof Error ? error.message : 'Unable to reach the backend'
  }
})
</script>

<template>
  <div class="health" :data-status="status">
    <p v-if="status === 'loading'">Checking backend connection…</p>
    <p v-else-if="status === 'connected' && health">
      Connected: {{ health.service }} v{{ health.version }}
    </p>
    <p v-else>
      Connection failed: {{ errorMessage }}
    </p>
  </div>
</template>

<style scoped>
.health {
  margin-top: 1.5rem;
  padding: 1rem 1.25rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--code-bg);
  font-family: var(--mono);
  font-size: 0.95rem;
}

.health[data-status='connected'] {
  border-color: #22c55e;
  color: #15803d;
}

.health[data-status='error'] {
  border-color: #ef4444;
  color: #b91c1c;
}

.health[data-status='loading'] {
  color: var(--text);
}

@media (prefers-color-scheme: dark) {
  .health[data-status='connected'] {
    color: #86efac;
  }

  .health[data-status='error'] {
    color: #fca5a5;
  }
}

.health p {
  margin: 0;
}
</style>
