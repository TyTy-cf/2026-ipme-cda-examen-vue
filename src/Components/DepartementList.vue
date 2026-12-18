<script lang="ts">
import { defineComponent } from 'vue'
import { fetchUrl } from '@/services/utils.ts'
import type { IDepartement } from '@/interfaces/IDepartement.ts'
import DepartementComponent from '@/Components/DepartementComponent.vue'

export default defineComponent({
  name: 'DepartementList',
  components: { DepartementComponent },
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
    fetchUrl<IDepartement[]>(this.url).then((departements: IDepartement[]) => {
      this.departements = departements
    })
  },
})
</script>

<template>
  <h2>Départements</h2>
  <ul v-if="departements">
    <li v-for="departement in departements" :key="departement.code">
      <DepartementComponent :departement="departement" />
    </li>
  </ul>
  <p v-else>Chargement des départements</p>
</template>

<style scoped></style>
