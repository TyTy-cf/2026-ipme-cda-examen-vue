<script setup lang="ts">
import { ref } from 'vue'
import { fetchUrl } from '@/services/utils.ts'
import type { ICity } from '@/interfaces/ICity.ts'

const citiesRef = ref<ICity[]>([])

const { url } = defineProps<{
  url: string
}>()

fetchUrl<ICity[]>(`https://geo.api.gouv.fr/${url}/`).then((data) => {
  citiesRef.value = data
})
</script>

<template>
  <p class="m-0">{{ citiesRef.length }} villes</p>
  <table class="table table-striped table-hover" v-if="citiesRef.length > 0">
    <thead>
      <tr>
        <th>Nom</th>
        <th>Code</th>
        <th>Population</th>
        <th>Code postaux</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="c in citiesRef" :key="c.code">
        <td>{{ c.nom }}</td>
        <td>{{ c.code }}</td>
        <td>{{ c.population }}</td>
        <td>
          <ul class="list-unstyled">
            <li v-for="cp in c.codesPostaux" :key="cp">{{ cp }}</li>
          </ul>
        </td>
      </tr>
    </tbody>
  </table>
  <div v-else>Chargement...</div>
</template>

<style scoped></style>
