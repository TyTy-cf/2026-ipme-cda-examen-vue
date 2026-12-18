<script lang="ts">
import { defineComponent } from 'vue'
import type { IRegion } from '@/interfaces/IRegion.ts'
import { fetchUrl } from '@/services/utils.ts'

export default defineComponent({
  data() {
    return {
      regions: [] as IRegion[],
    }
  },

  async mounted() {
    this.regions = await fetchUrl<IRegion>('https://geo.api.gouv.fr/regions')
  },
})
</script>

<template>
  <div v-if="regions.length === 0">
    <span class="visually-hidden">Chargement...</span>
  </div>
  <div v-for="region in regions" :key="region.code">
    {{ region.name }}
    {{ region.code }}
  </div>
</template>
