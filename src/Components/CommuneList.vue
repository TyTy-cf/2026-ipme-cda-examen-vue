<script lang="ts">
import { defineComponent } from 'vue'
import { fetchUrl } from '@/services/utils.ts'
import type { ICommune } from '@/interfaces/ICommune.ts'

export default defineComponent({
  name: 'CommunesList',
  props: {
    url: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      communes: null as Array<ICommune> | null,
    }
  },
  created() {
    fetchUrl<ICommune[]>(this.url).then((departements: ICommune[]) => {
      this.communes = departements
    })
  },
})
</script>

<template>
  <h2>Communes</h2>
  <ul v-if="communes">
    <li v-for="commune in communes" :key="commune.code">
      {{ commune.nom }} | {{ commune.code }} | {{ commune.population }}
      <ul>
        <li v-for="code in commune.codePostaux" :key="code">{{ code }}</li>
      </ul>
    </li>
  </ul>
  <p v-else>Chargement des communes</p>
</template>

<style scoped></style>
