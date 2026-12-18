<script lang="ts">
import { defineComponent } from 'vue'
import type { IDepartement } from '@/interfaces/IDepartement'
import { fetchUrl } from '@/services/utils'

export default defineComponent({
  props: {
    url: {
      type: String,
      required: true,
    },
  },

  data() {
    return {
      departements: [] as IDepartement[],
    }
  },

  async mounted() {
    this.departements = await fetchUrl<IDepartement[]>(this.url)
  },
})
</script>

<template>
  <h2>Liste des départements</h2>
  <div v-for="departement in departements" :key="departement.code">
    <p>{{ departement.code }}</p>
    <p>{{ departement.nom }}</p>
    <p>{{ departement.codeRegion }}</p>
    <hr />
  </div>
</template>
<style scoped>

</style>
