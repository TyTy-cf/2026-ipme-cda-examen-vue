<script setup lang="ts">
import { ref, defineProps, watch } from 'vue'
import type { ICommune } from './interfaces/ICommune'
import { fetchUrl } from './services/utils'

const props = defineProps<{
  selectedCommunesUrl: string
  departementCode: string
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
    <p v-if="loading">Chargement en cours...</p>
    <p v-else-if="error" role="alert">it's broken</p>
    <ul v-else class="list-group">
      <li class="list-group-item active">
        Liste des communes <span v-if="departementCode">du département {{ departementCode }}</span>
      </li>
      <li v-for="commune in refCommunes" :key="commune.code" class="list-group-item">
        {{ commune.nom }} ({{ commune.code }}) - Population: {{ commune.population }}
        <ul class="list-group" v-if="commune.codesPostaux.length > 0">
          <li class="list-group-item" v-for="codePostal in commune.codesPostaux" :key="codePostal">
            {{ codePostal }}
          </li>
        </ul>
      </li>
    </ul>
  </div>
</template>
