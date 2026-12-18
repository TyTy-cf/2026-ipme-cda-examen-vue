<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { IDepartement } from '@/interfaces/IDepartement.ts'
import CommunesList from '@/Components/CommuneList.vue'

export default defineComponent({
  name: 'DepartementComponent',
  components: { CommunesList },
  props: {
    departement: {
      type: Object as PropType<IDepartement>,
      required: true,
    },
  },
  data() {
    return {
      showCommunes: false,
    }
  },
})
</script>

<template>
  {{ departement.nom }} | {{ departement.code }} | {{ departement.codeRegion }}
  <a class="btn btn-outline-secondary" @click="showCommunes = !showCommunes"
    >Afficher les communes</a
  >
  <CommunesList
    v-if="showCommunes"
    :url="
      'https://geo.api.gouv.fr/departements/' +
      departement.code +
      '/communes?fields=nom,code,codesPostaux,population'
    "
  />
</template>

<style scoped></style>
