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
    <p v-if="loading" role="status" class="p-4 mb-0 text-body-secondary">
      <span class="spinner-border spinner-border-sm text-primary me-2" aria-hidden="true"></span>
      Chargement en cours…
    </p>
    <p v-else-if="error" role="alert">it's broken</p>
    <div v-else class="table-responsive">
      <table class="table table-striped table-hover align-middle caption-top border rounded-3">
        <caption class="bg-dark text-white px-2 fw-semibold">
          <div class="d-flex align-items-center justify-content-between gap-2">
            <span> Liste des régions </span>
            <span class="badge bg-white text-dark">{{ refRegions.length }}</span>
          </div>
        </caption>
        <thead class="table-light">
          <tr>
            <th scope="col">Nom</th>
            <th scope="col" class="text-center">Code</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="region in refRegions" :key="region.code">
            <td>
              <button
                type="button"
                class="btn btn-link link-dark p-0 text-start fw-medium link-offset-2 link-underline-dark link-underline-opacity-0 link-underline-opacity-100-hover"
                @click="emit('region-selected', region)"
              >
                {{ region.nom }}
              </button>
            </td>
            <td class="text-center">
              <span class="badge bg-dark fw-bold">{{ region.code }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
