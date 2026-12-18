<script setup lang="ts">
import { computed, ref } from 'vue'
import RegionList from './RegionList.vue'
import DepartementList from './DepartementList.vue'
import Navigation from './Navigation.vue'
import CommuneList from './CommuneList.vue'

const showAllDepartements = ref(false)
const selectedRegion = ref('')
const selecteDepartemnt = ref('')

const departementUrl = computed(() => {
  if (showAllDepartements.value) return 'https://geo.api.gouv.fr/departements'
  if (selectedRegion.value) {
    return `https://geo.api.gouv.fr/regions/${selectedRegion.value}/departements`
  }
  return ''
})

const communesUrl = computed(() => {
  if (selecteDepartemnt.value) {
    return `https://geo.api.gouv.fr/departements/${selecteDepartemnt.value}/communes`
  }
  return ''
})

function switchList(allDepartements: boolean) {
  selectedRegion.value = ''
  showAllDepartements.value = allDepartements
}
</script>

<template>
  <div class="container">
    <Navigation
      @navigate="switchList($event === 'regions')"
      :selected-list="showAllDepartements ? 'departements' : 'regions'"
    />
    <div class="row">
      <RegionList
        v-if="!showAllDepartements"
        @region-selected="selectedRegion = $event"
        class="col-md-4"
      />
      <DepartementList
        v-if="departementUrl"
        :selected-departement-url="departementUrl"
        :region-code="selectedRegion"
        @departement-selected="selecteDepartemnt = $event"
        class="col-md-4"
      />
      <CommuneList
        v-if="communesUrl"
        :selected-communes-url="communesUrl"
        :departement-code="selecteDepartemnt"
        class="col-md-4"
      />
    </div>
  </div>
</template>
