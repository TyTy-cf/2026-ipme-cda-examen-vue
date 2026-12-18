<script setup lang="ts">
import { ref } from 'vue'
import Navigation from './Navigation.vue'
import Region from './Region.vue'
import Departement from './Departement.vue'
import Communes from './Communes.vue'

type View = 'regions' | 'departements'

const currentView = ref<View>('regions')

const communesUrl = ref<string | null>(null)
const departementName = ref('')

function changeView(view: View): void {
  currentView.value = view
  communesUrl.value = null
}

function showCommunes(url: string, name: string): void {
  communesUrl.value = url
  departementName.value = name
}
</script>

<template>
  <div class="min-vh-100 bg-light text-dark">
    <header class="container py-4">
      <div class="d-flex align-items-center gap-3">
        <img src="/Logo.GeAureoPI.png" alt="Logo GeAureoPI" width="225" class="img-fluid" />
        <h1 class="h2 m-0">Géo API</h1>
      </div>
    </header>

    <main class="container pb-5">
      <Navigation :current-view="currentView" @navigate="changeView" />
      <Communes v-if="communesUrl" :url="communesUrl" :departement-name="departementName" />
      <Region v-else-if="currentView === 'regions'" />
      <Departement
        v-else
        url="https://geo.api.gouv.fr/departements"
        @show-communes="showCommunes"
      />
    </main>
  </div>
</template>

<style scoped></style>
