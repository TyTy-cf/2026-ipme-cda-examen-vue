<script setup lang="ts">
import { ref, defineProps, watch } from 'vue'
import type { IDepartement } from './interfaces/IDepartement'
import { fetchUrl } from './services/utils'

const props = defineProps<{
  selectedDepartementUrl: string
  regionCode: string
}>()

const error = ref(false)
const loading = ref(true)
const refDepartement = ref<IDepartement[]>([])
const refSelectedDepartement = ref<string | null>(null)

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
  (e: 'departement-selected', regionCode: string): void
}>()

function selectedDepartement(regionCode: string) {
  refSelectedDepartement.value = regionCode
  emit('departement-selected', regionCode)
}
</script>

<template>
  <div class="container">
    <p v-if="loading">Chargement en cours...</p>
    <p v-else-if="error" role="alert">it's broken</p>
    <ul v-else class="list-group">
      <li class="list-group-item active">
        Liste des départements <span v-if="regionCode">de la région {{ regionCode }}</span>
      </li>
      <li v-for="departement in refDepartement" :key="departement.code" class="list-group-item">
        <a href="#" @click.prevent="selectedDepartement(departement.code)">
          {{ departement.nom }} ({{ departement.code }})
        </a>
      </li>
    </ul>
  </div>
</template>
