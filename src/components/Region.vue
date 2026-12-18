<script lang="ts">
import { fetchUrl } from '@/services/utils.ts'
import { defineComponent } from 'vue'
import type { IRegion } from '@/interfaces/regions.ts'

export default defineComponent({
  name: 'Region',

  data() {
    return {
      regions: null as IRegion[] | null,
      regionAsked: null as string | null,
    }
  },
  created(): void {
    this.getRegion()
  },
  methods: {
    getRegion(): void {
      fetchUrl<IRegion[]>('https://geo.api.gouv.fr/regions').then((res) => {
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
  <h3 v-if="!regions">Chargement...</h3>
  <ul v-else>
    <li v-for="item in regions" :key="item.code">
      <button class="region__btn" @click="getDepartement(item.code)">
        <p>Region: {{ item.nom }}</p>
        <p>Code de region : {{ item.code }}</p>
      </button>
    </li>
  </ul>
</template>

<style >
.region__btn{
  padding: 1rem;
  border-radius: 5px;
  background-color: lawngreen;
  color: red;
  width: 100%;

}
</style>
