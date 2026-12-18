<script setup lang="ts">
import { ref } from 'vue';
import Departement from './Departement.vue';
import Navigation from './Navigation.vue';
import Region from './Region.vue';

const refSelectedRegion = ref()
const refSelectedDepartement = ref()


function selected(choice: string): void {
      const url = `https://geo.api.gouv.fr/${choice}`
      if (choice === 'region') {
        refSelectedRegion.value = url
      } else if (choice === 'departement') {
        refSelectedDepartement.value = url
      }
}


</script>

<template>
  <h1>Géo API</h1>

  <Navigation @navigate="selected"/>


  <div v-if="refSelectedDepartement">
      <Departement :url="refSelectedDepartement" />
  </div>
  <div v-if="refSelectedRegion">
      <Region :url="refSelectedRegion" />
  </div>
  


  
</template>

<style scoped></style>
