<script lang="ts">
import { fetchUrl } from '@/services/utils.ts'
import { defineComponent } from 'vue'
import type { IRegion } from '@/interfaces/regions.ts'

export default defineComponent({
  name: 'Region',

  data() {
    return {
      regions: null as IRegion[] | null,
      regionAsked:null as string |null,
    }
  },
  created(): void {
    this.getRegion()
  },
  methods: {
    getRegion(): void {
      fetchUrl<IRegion[]>('https://geo.api.gouv.fr/regions')
        .then((res) => {
        this.regions = res
      })
    },
    getDepartement(codeRegion: string): void {
      this.$emit('getDepartement', codeRegion)
    },
  },
  emits: ['getDepartement'],
})
</script>

<template>
  <h2>Composant Regions:</h2>
  <h3 v-if="!regions">Load</h3>
  <ul>
    <li v-for="item in regions" :key="item.code">
      <button @click="getDepartement(item.code)">
        <p>Region: {{ item.nom }}</p>
        <p>Code de region : {{ item.code }}</p>
      </button>
    </li>
    <li>

    </li>
  </ul>
</template>

<style scoped>
li {
  list-style-type: none;
}
li {
  display: flex;
  gap: 1rem;
}
</style>
