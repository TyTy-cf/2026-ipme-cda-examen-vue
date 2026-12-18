<script lang="ts">
import { defineComponent } from 'vue'
import Region from '@/components/Region.vue'
import Departement from '@/components/Departement.vue'

export default defineComponent({
  name: 'Home',
  components: { Region, Departement },
  data() {
    return {
      codeRegion: null as string | null,
    }
  },
  methods: {
    getDepartement(code: string): void {
      console.log(code)
      this.codeRegion = code
    },
  },
})
</script>

<template>
  <h1>Geo API</h1>
  <Region @get-departement="getDepartement" />
  <Departement
    v-if="codeRegion"
    :url="`https://geo.api.gouv.fr/regions/${codeRegion}/departements`"
  />
</template>



