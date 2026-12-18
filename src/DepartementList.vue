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
    <p v-if="loading">Chargement en cours...</p>
    <p v-else-if="error" role="alert">it's broken</p>
    <ul v-else class="list-group">
      <li class="list-group-item active">
        Liste des départements <span v-if="region">de la région {{ region.nom }}</span>
      </li>
      <li v-for="departement in refDepartement" :key="departement.code" class="list-group-item">
        <a href="#" @click.prevent="emit('departement-selected', departement)">
          {{ departement.nom }} ({{ departement.code }})
        </a>
      </li>
    </ul>
  </div>
</template>
