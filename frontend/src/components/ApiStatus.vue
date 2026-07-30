<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getHealth, isApiConfigured } from '../api/client'

type Status = 'preview' | 'loading' | 'connected' | 'idle'

const status = ref<Status>(isApiConfigured ? 'loading' : 'preview')

onMounted(async () => {
  if (!isApiConfigured) {
    return
  }

  try {
    await getHealth()
    status.value = 'connected'
  } catch {
    // Local/dev backend may be down — stay quiet instead of showing an error.
    status.value = 'idle'
  }
})
</script>

<template>
  <div class="api-status" :data-status="status" aria-live="polite">
    <p v-if="status === 'preview'" class="preview">
      Preview mode — API coming soon
    </p>
    <p v-else-if="status === 'connected'" class="connected">
      <span class="dot" aria-hidden="true" />
      API connected
    </p>
    <p v-else-if="status === 'loading'" class="muted">Checking API…</p>
    <p v-else class="muted" title="Backend health check unavailable">API idle</p>
  </div>
</template>

<style scoped>
.api-status {
  font-family: var(--mono);
  font-size: 0.75rem;
  letter-spacing: 0.02em;
}

.preview,
.connected,
.muted {
  margin: 0;
  padding: 0.3rem 0.55rem;
  border-radius: 4px;
}

.preview {
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  color: var(--text-muted);
}

.connected {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  border: 1px solid #b7e4cf;
  background: var(--success-soft);
  color: var(--success);
}

.dot {
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 1px;
  background: currentColor;
}

.muted {
  color: var(--text-muted);
  opacity: 0.7;
}
</style>
