<script setup lang="ts">
import { ref } from 'vue'
import type { IRegion } from '@/interfaces/IRegion.ts'
import { fetchUrl } from '@/services/utils.ts'

const regionsRef = ref<IRegion[]>([])

const emit = defineEmits<{
  dptUrl: [data: string]
}>()

fetchUrl<IRegion[]>('https://geo.api.gouv.fr/regions/').then((data) => {
  regionsRef.value = data
})

function updateDptUrl(url: string): void {
  emit('dptUrl', url)
}
</script>

<template>
  <p class="m-0">{{ regionsRef.length }} régions</p>
  <table class="table table-striped table-hover" v-if="regionsRef.length > 0">
    <thead>
      <tr>
        <th>Nom</th>
        <th>Code</th>
      </tr>
    </thead>
    <tbody>
      <tr class="cp" v-for="r in regionsRef" :key="r.code" @click="updateDptUrl(r.code)">
        <td>{{ r.nom }}</td>
        <td>{{ r.code }}</td>
      </tr>
    </tbody>
  </table>
  <div v-else>Chargement...</div>
</template>

<style scoped>
.cp {
  cursor: pointer;
}
</style>
