<script setup lang="ts">
import { ref } from 'vue';
import Departement from './Departement.vue';
import Navigation from './Navigation.vue';
import Region from './Region.vue';

const defautView = ref('regions')
const departementsUrl = 'https://geo.api.gouv.fr/departements'

function selected(choice: string): void {
  if (choice === 'regions') {
    defautView.value = choice
  } else if (choice === 'departements') {
    defautView.value = choice
  }
}

</script>

<template>
  <h1 class="text-center m-3">Géo API</h1>

  <Navigation @navigate="selected"/>

<div v-if="defautView === 'regions'" >
  <Region/>
</div>
<div v-else-if="defautView === 'departements'" >
  <Departement :url="departementsUrl" />
</div>
  
</template>

<style scoped></style>
