<script lang="ts">
import { fetchUrl } from '@/services/utils.ts'
import { defineComponent } from 'vue'
import type { ICommune } from '@/interfaces/ICommune.ts'

export default defineComponent({
  name: 'CommuneComponent',
  props: {
    url: {
      type: String,
      required: true,
    }
  },
  data() {
    return {
      communes: null as Array<ICommune> | null,
    }
  },
  created() {
    this.fetchCommunes()
  },
  methods: {
    fetchCommunes(): void {
      fetchUrl <Array<ICommune>>(this.url)
          .then((datas) => {
            this.communes = datas
          })
    },
  },
})
</script>

<template>
  <div v-if="communes">
    <section v-for="cm in communes" :key="cm.code">
      <h3>{{ cm.nom }} ({{ cm.code }})</h3>
      <p
        v-for="cp in cm.codesPostaux"
        :key="cp"
      >
        {{cp}},
      </p>
      <p>population: {{cm.population}}</p>
    </section>
  </div>
  <div v-else>
    <p>Aucune commune chargée</p>
    <button @click="fetchCommunes">Réessayer</button>
  </div>
</template>

<style scoped></style>
