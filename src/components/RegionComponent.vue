<script lang="ts">
import { fetchUrl } from '@/services/utils.ts'
import { defineComponent } from 'vue'
import type { IRegion } from '@/interfaces/IRegion.ts'

export default defineComponent({
  name: 'RegionComponent',
  emits:['showdeps'],
  data() {
    return {
      regions: null as Array<IRegion> | null,
    }
  },
  created() {
    this.fetchRegions()
  },
  methods: {
    fetchRegions(): void {
      fetchUrl<Array<IRegion>>('https://geo.api.gouv.fr/regions').then((datas) => {
        this.regions = datas
      })
    },
    getDepUrl(code: string): string {
      return (
        'https://geo.api.gouv.fr/regions/' +
        code +
        '/departements'
      )
    },
  },
})
</script>

<template>
  <div v-if="regions">
    <section v-for="region in regions" :key="region.code">
      <h2>{{ region.nom }} ({{ region.code }})</h2>
      <button @click="$emit('showdeps', getDepUrl(region.code))">voir les départements</button>
    </section>
  </div>
  <div v-else>
    <p>Aucune région chargée</p>
    <button @click="fetchRegions">Réessayer</button>
  </div>
</template>

<style scoped></style>
