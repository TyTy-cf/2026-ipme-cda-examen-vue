<script setup lang="ts">
import { DEPARTMENTS, REGIONS } from '@/services/urlDatas.ts'

const emit = defineEmits<{
  navigate: [data: string]
}>()

function navigateTo(geoItem: string): void {
  emit('navigate', geoItem)
}
</script>

<template>
  <div class="btn-group mx-auto" role="group" aria-label="Nos régions">
    <button type="button" class="btn btn-success" @click="navigateTo(REGIONS)">Régions</button>
    <button type="button" class="btn btn-primary" @click="navigateTo(DEPARTMENTS)">
      Départements
    </button>
  </div>
</template>

<style scoped>
</style>
