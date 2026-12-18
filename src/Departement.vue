<script setup lang="ts">

import type { IDepartement } from '@/interfaces/IDepartements';
import { fetchUrl } from '@/services/utils';
import { ref } from 'vue';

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
   <div v-if="refDepartements">
    <div v-for="departement in refDepartements" :key="departement.nom">
    <p>{{ departement.nom }}</p>
    <p>{{ departement.code }}</p>
    <p>{{ departement.codeRegion }}</p>
    </div>
  </div>
  <div v-else>...Chargement</div>
</template>

<style scoped>

</style>