<script setup lang="ts">
import { ref } from 'vue'
import type { IRegion } from './interfaces/IRegion'
import { fetchUrl } from './services/utils'

const refRegions = ref<IRegion[]>([])

const error = ref(false)
const loading = ref(true)

fetchUrl<IRegion[]>('https://geo.api.gouv.fr/regions')
  .then((regions) => {
    refRegions.value = regions
  })
  .catch(() => {
    error.value = true
  })
  .finally(() => {
    loading.value = false
  })

const emit = defineEmits<{
  (e: 'region-selected', region: IRegion): void
}>()
</script>

<template>
  <div class="container">
    <p v-if="loading">Chargement en cours...</p>
    <p v-else-if="error" role="alert">it's broken</p>
    <ul v-else class="list-group">
      <li class="list-group-item active">Liste des régions</li>
      <li v-for="region in refRegions" :key="region.code" class="list-group-item">
        <a href="#" @click.prevent="emit('region-selected', region)">
          {{ region.nom }} ({{ region.code }})
        </a>
      </li>
    </ul>
  </div>
</template>
