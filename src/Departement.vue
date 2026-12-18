<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { IDepartement } from './interfaces/IDepartement'
import { fetchUrl } from './services/utils'

const props = defineProps<{
  url: string
}>()

const emit = defineEmits<{
  showCommunes: [url: string, departementName: string]
}>()

function showCommunes(code: string, departementName: string): void {
  const url = `https://geo.api.gouv.fr/departements/${code}/communes?fields=nom,code,codesPostaux,population`

  emit('showCommunes', url, departementName)
}

const departements = ref<IDepartement[]>([])
const loading = ref(true)

onMounted(async () => {
  departements.value = await fetchUrl<IDepartement[]>(props.url)
  loading.value = false
})
</script>

<template>
  <section class="container py-4">
    <h2>Départements</h2>

    <p v-if="loading">Chargement des départements...</p>

    <ul v-else class="list-group">
      <li
        v-for="departement in departements"
        :key="departement.code"
        class="list-group-item d-flex justify-content-between align-items-center gap-2"
      >
        <span>
          {{ departement.code }} — {{ departement.nom }} (région {{ departement.codeRegion }})
        </span>

        <button
          type="button"
          class="btn btn-outline-primary btn-sm"
          @click="showCommunes(departement.code, departement.nom)"
        >
          Voir les communes
        </button>
      </li>
    </ul>
  </section>
</template>

<style scoped></style>
