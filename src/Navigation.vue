<script setup lang="ts">
type View = 'regions' | 'departements'

defineProps<{
  currentView: View
}>()

const emit = defineEmits<{
  navigate: [view: View]
}>()
</script>

<template>
  <nav class="d-flex gap-2">
    <button
      type="button"
      class="btn"
      :class="currentView === 'regions' ? 'btn-primary' : 'btn-outline-primary'"
      @click="emit('navigate', 'regions')"
    >
      Régions
    </button>

    <button
      type="button"
      class="btn"
      :class="currentView === 'departements' ? 'btn-primary' : 'btn-outline-primary'"
      @click="emit('navigate', 'departements')"
    >
      Départements
    </button>
  </nav>
</template>

<style scoped></style>
