<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ICommune } from './interfaces/ICommune'
import { fetchUrl } from './services/utils'
import type { IDepartement } from './interfaces/IDepartement'

const props = defineProps<{
  selectedCommunesUrl: string
  departement: IDepartement | null
}>()

const error = ref(false)
const loading = ref(true)
const refCommunes = ref<ICommune[]>([])

watch(
  () => props.selectedCommunesUrl,
  (newUrl) => {
    loading.value = true
    error.value = false
    fetchUrl<ICommune[]>(newUrl)
      .then((commune) => {
        refCommunes.value = commune
      })
      .catch(() => {
        error.value = true
      })
      .finally(() => {
        loading.value = false
      })
  },
  { immediate: true },
)
</script>

<template>
  <div class="container">
    <p v-if="loading" role="status" class="p-4 mb-0 text-body-secondary">
      <span class="spinner-border spinner-border-sm text-primary me-2" aria-hidden="true"></span>
      Chargement en cours…
    </p>
    <p v-else-if="error" role="alert">it's broken</p>
    <div v-else class="table-responsive">
      <table class="table table-striped table-hover table-sm align-middle caption-top">
        <caption class="bg-dark text-white px-2">
          Liste des communes
          <span v-if="departement">: {{ departement.nom }}</span>
        </caption>
        <thead>
          <tr>
            <th scope="col">Nom</th>
            <th scope="col">Code</th>
            <th scope="col">Population</th>
            <th scope="col">Codes postaux</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="commune in refCommunes" :key="commune.code">
            <td>{{ commune.nom }}</td>
            <td>{{ commune.code }}</td>
            <td>{{ commune.population }}</td>
            <td>{{ commune.codesPostaux.join(', ') }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
