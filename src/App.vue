<script setup lang="ts">
import RegionComponent from '@/RegionComponent.vue'
import DepartementComponent from '@/DepartementComponent.vue'
import NavigationComponent from '@/NavigationComponent.vue'
import { ref } from 'vue'
import { CITIES, DEPARTMENTS, REGIONS } from '@/services/urlDatas.ts'
import CityComponent from '@/CityComponent.vue'

const itemRef = ref<string>(REGIONS)
const urlDpt = ref<string>(DEPARTMENTS)
const urlCity = ref<string>('')
const title = ref<string>('Les régions de la France, monsieur !')

function updateGeoItemView(geoItem: string): void {
  itemRef.value = geoItem
  if (geoItem === DEPARTMENTS) {
    urlDpt.value = DEPARTMENTS
    title.value = 'Les département de la France, monsieur !'
  } else if (geoItem === REGIONS) {
    title.value = 'Les régions de la France, monsieur !'
  }
}

function updateDptUrl(url: string): void {
  urlDpt.value = `regions/${url}/departements`
  itemRef.value = DEPARTMENTS
  title.value = `Les département de la région ${url}, monsieur !`
}

function updateCityUrl(url: string): void {
  urlCity.value = `departements/${url}/communes`
  itemRef.value = CITIES
  title.value = `Les villes du département ${url}, monsieur !`
}
</script>

<template>
  <div class="container">
    <h1>Nos régions ont du talent !</h1>
    <NavigationComponent class="my-4" @navigate="updateGeoItemView"></NavigationComponent>

    <h2 class="mb-4">{{ title }}</h2>

    <RegionComponent v-if="itemRef === REGIONS" @dptUrl="updateDptUrl"></RegionComponent>
    <DepartementComponent
      v-if="itemRef === DEPARTMENTS"
      :key="urlDpt"
      :url="urlDpt"
      @cityUrl="updateCityUrl"
    >
    </DepartementComponent>
    <CityComponent v-if="itemRef === CITIES" :url="urlCity"></CityComponent>
  </div>
</template>

<style scoped></style>
