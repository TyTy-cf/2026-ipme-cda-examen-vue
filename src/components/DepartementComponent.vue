<script lang="ts">
import { fetchUrl } from '@/services/utils.ts'
import { defineComponent } from 'vue'
import type { IDepartement } from '@/interfaces/IDepartement.ts'

export default defineComponent({
  name: 'DepartementComponent',
  props: {
    url: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      departements: null as Array<IDepartement> | null,
    }
  },
  created() {
    this.fetchDepartements()
  },
  emits: ['showcommunes'],
  methods: {
    fetchDepartements(): void {
      fetchUrl<Array<IDepartement>>(this.url).then((datas) => {
        this.departements = datas
      })
    },
    getCommunesUrl(code: string): string {
      return (
        'https://geo.api.gouv.fr/departements/' +
        code +
        '/communes?fields=nom,code,codesPostaux,population'
      )
    },
  },
})
</script>

<template>
  <div v-if="departements">
    <section v-for="dp in departements" :key="dp.code">
      <h3>{{ dp.nom }} ({{ dp.code }})</h3>
      <p>code régional : {{ dp.codeRegion }}</p>
      <button @click="$emit('showcommunes', getCommunesUrl(dp.code))">voir les communes</button>
    </section>
  </div>

  <div v-else>
    <p>Aucun département chargé</p>
    <button @click="fetchDepartements">Réessayer</button>
  </div>
</template>

<style scoped></style>
