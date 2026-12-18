<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { ICommune } from './interfaces/ICommune'
import { fetchUrl } from './services/utils'

const props = defineProps<{
  url: string
  departementName: string
}>()

const communes = ref<ICommune[]>([])
const loading = ref(true)

onMounted(async () => {
  communes.value = await fetchUrl<ICommune[]>(props.url)
  loading.value = false
})
</script>

<template>
  <section class="container py-4">
    <h2>Communes du département {{ props.departementName }}</h2>

    <p v-if="loading">Chargement des communes...</p>

    <ul v-else class="list-group">
      <li v-for="commune in communes" :key="commune.code" class="list-group-item">
        <strong>{{ commune.nom }}</strong><br />
        Code INSEE : {{ commune.code }}<br />
        Codes postaux : {{ commune.codesPostaux.join(', ') }}<br />
        Population : {{ commune.population }}
      </li>
    </ul>
  </section>
</template>

<style scoped></style>
