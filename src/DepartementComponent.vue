<script setup lang="ts">
import { ref } from 'vue'
import { fetchUrl } from '@/services/utils.ts'
import type { IDepartment } from '@/interfaces/IDepartment.ts'

const { url } = defineProps<{
  url: string
}>()

const dptRef = ref<IDepartment[]>([])

fetchUrl<IDepartment[]>(`https://geo.api.gouv.fr/${url}/`).then((data) => {
  dptRef.value = data
})

const emit = defineEmits<{
  cityUrl: [data: string]
}>()
function updateCityUrl(url: string): void {
  emit('cityUrl', url)
}
</script>

<template>
  <p class="m-0">{{ dptRef.length }} départements</p>
  <table class="table table-striped table-hover" v-if="dptRef.length > 0">
    <thead>
      <tr>
        <th>Nom</th>
        <th>Code</th>
        <th>Code région</th>
      </tr>
    </thead>
    <tbody>
      <tr class="cp" v-for="d in dptRef" :key="d.code" @click="updateCityUrl(d.code)">
        <td>{{ d.nom }}</td>
        <td>{{ d.code }}</td>
        <td>{{ d.codeRegion }}</td>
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
