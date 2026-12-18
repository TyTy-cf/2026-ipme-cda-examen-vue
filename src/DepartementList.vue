<script setup lang="ts">
import { ref, watch } from 'vue'
import type { IDepartement } from './interfaces/IDepartement'
import { fetchUrl } from './services/utils'
import type { IRegion } from './interfaces/IRegion'

const props = defineProps<{
  selectedDepartementUrl: string
  region: IRegion | null
}>()

const error = ref(false)
const loading = ref(true)
const refDepartement = ref<IDepartement[]>([])

watch(
  () => props.selectedDepartementUrl,
  (newUrl) => {
    loading.value = true
    error.value = false
    fetchUrl<IDepartement[]>(newUrl)
      .then((departement) => {
        refDepartement.value = departement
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

const emit = defineEmits<{
  (e: 'departement-selected', departement: IDepartement): void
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
            <span>
              Liste des départements
              <span v-if="region">de la région {{ region.nom }}</span>
            </span>
            <span class="badge bg-white text-dark">{{ refDepartement.length }}</span>
          </div>
        </caption>
        <thead class="table-light">
          <tr>
            <th scope="col">Nom</th>
            <th scope="col" class="text-center">Code</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="departement in refDepartement" :key="departement.code">
            <td>
              <button
                type="button"
                class="btn btn-link link-dark p-0 text-start fw-medium link-offset-2 link-underline-dark link-underline-opacity-0 link-underline-opacity-100-hover"
                @click="emit('departement-selected', departement)"
              >
                {{ departement.nom }}
              </button>
            </td>
            <td class="text-center">
              <span class="badge bg-dark fw-bold">{{ departement.code }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
