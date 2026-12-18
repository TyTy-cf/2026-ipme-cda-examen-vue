<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { IRegion } from './interfaces/IRegion'
import { fetchUrl } from './services/utils'

const regions = ref<IRegion[]>([])
const loading = ref(true)

onMounted(async () => {
  regions.value = await fetchUrl<IRegion[]>('https://geo.api.gouv.fr/regions')
  loading.value = false
})
</script>

<template>
  <section class="container py-4">
    <h2>Régions</h2>

    <p v-if="loading">Chargement des régions...</p>

    <ul v-else class="list-group">
      <li v-for="region in regions" :key="region.code" class="list-group-item">
        {{ region.code }} — {{ region.nom }}
      </li>
    </ul>
  </section>
</template>

<style scoped></style>
