<script setup lang="ts">
import { computed, ref } from 'vue'
import RegionList from './RegionList.vue'
import DepartementList from './DepartementList.vue'
import Navigation from './Navigation.vue'
import CommuneList from './CommuneList.vue'
import type { IRegion } from './interfaces/IRegion'
import type { IDepartement } from './interfaces/IDepartement'

const showAllDepartements = ref(false)
const selectedRegion = ref<IRegion | null>(null)
const selectedDepartement = ref<IDepartement | null>(null)

const departementUrl = computed(() => {
  if (showAllDepartements.value) return 'https://geo.api.gouv.fr/departements'
  if (selectedRegion.value) {
    return `https://geo.api.gouv.fr/regions/${selectedRegion.value.code}/departements`
  }
  return ''
})

const communesUrl = computed(() => {
  if (selectedDepartement.value) {
    return `https://geo.api.gouv.fr/departements/${selectedDepartement.value.code}/communes`
  }
  return ''
})

function selectRegion(region: IRegion) {
  selectedRegion.value = region
  selectedDepartement.value = null
}

function selectDepartement(departement: IDepartement) {
  selectedDepartement.value = departement
}

function switchList(allDepartements: boolean) {
  selectedRegion.value = null
  selectedDepartement.value = null
  showAllDepartements.value = allDepartements
}
</script>

<template>
  <header class="py-5 ps-4 w-1 bg-dark text-white">
    <div class="row d-flex align-items-end justify-content-around px-5">
      <div class="col-8">
        <h1>Territoires de France</h1>
        <p class="lead">Sélectionnez une région pour afficher ses départements et communes.</p>
      </div>
      <div class="col-4 d-flex align-items-end justify-content-end">
        <Navigation
          @navigate="switchList($event === 'departements')"
          :selected-list="showAllDepartements ? 'departements' : 'regions'"
        />
      </div>
    </div>
  </header>

  <div class="container py-5">
    <div class="row">
      <RegionList v-if="!showAllDepartements" @region-selected="selectRegion" class="col-md-4" />
      <DepartementList
        v-if="departementUrl"
        :selected-departement-url="departementUrl"
        :region="selectedRegion"
        @departement-selected="selectDepartement"
        class="col-md-4"
      />
      <CommuneList
        v-if="communesUrl"
        :selected-communes-url="communesUrl"
        :departement="selectedDepartement"
        class="col-md-4"
      />
    </div>
  </div>
</template>
