<script lang="ts">
import { defineComponent } from 'vue'
import { fetchUrl } from '@/services/utils.ts'
import type { IRegion } from '@/interfaces/IRegion.ts'

export default defineComponent({
  name: 'RegionList',
  data() {
    return {
      regions: null as Array<IRegion> | null,
    }
  },
  created() {
    fetchUrl<IRegion[]>('https://geo.api.gouv.fr/regions').then((regions: IRegion[]) => {
      this.regions = regions;
    })
  },
})
</script>

<template>
  <h2>Régions</h2>
  <ul v-if="regions">
    <li v-for="region in regions" :key="region.code">{{ region.nom }} | {{ region.code }}</li>
  </ul>
  <p v-else>Chargement des régions</p>
</template>

<style scoped></style>
