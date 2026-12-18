<script setup lang="ts">

import type { IRegion } from './interfaces/IRegion';
import { fetchUrl } from './services/utils';
import { ref } from 'vue';

const refRegions = ref<IRegion[]>([]);

fetchUrl<IRegion[]>('https://geo.api.gouv.fr/regions')
  .then((regions: IRegion[]) => {
    if (regions.length > 0) {
      refRegions.value = regions;
    }
  });

</script>

<template>

  <h1>Régions</h1>
  <div v-if="refRegions">
    <div v-for="region in refRegions" :key="region.nom">
    <p>{{ region.nom }}</p>
    <p>{{ region.code }}</p>
    </div>
  </div>
  <div v-else>...Chargement</div>

</template>

<style scoped></style>