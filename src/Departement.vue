<script setup lang="ts">

import type { IDepartement } from '@/interfaces/IDepartements';
import { fetchUrl } from '@/services/utils';
import { ref } from 'vue';
import Communes from './Communes.vue';

const refDepartements = ref<IDepartement[] | null>([]);

const { url } = defineProps<{
  url: string;
}>();



fetchUrl<IDepartement[]>(url)
  .then((departements: IDepartement[]) => {
    if (departements.length > 0) {
      refDepartements.value = departements;
    }
  });


</script>

<template> 

  <h1>Départements</h1>
   <div v-if="refDepartements">
    <div class=""v-for="departement in refDepartements" :key="departement.nom">
    <p class="mb-1">{{ departement.nom }}</p>
   <div class="d-flex align-item gap-2">
     <p>{{ departement.code }}</p>
     <p>{{ departement.codeRegion }}</p>
   </div>
    <div class="dropdown">
      <ul>
      <li><Communes :url="`https://geo.api.gouv.fr/communes?codeDepartement=${departement.code}`" /></li>
    </ul>
    </div>
    
    </div>
  </div>
  <div v-else>...Chargement</div>
</template>

<style scoped>

</style>