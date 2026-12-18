<script lang="ts">
import { fetchUrl } from '@/services/utils.ts'
import { defineComponent } from 'vue'
import type { IDepartement } from '@/interfaces/departement.ts'

export default defineComponent({
  name: 'Departement',

  props: {
    url: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      departements: null as IDepartement[] | null,
    }
  },
  created(): void {
    this.getDepartements()
  },
  methods: {
    getDepartements() {
      console.log(this.url)
      fetchUrl<IDepartement[]>(this.url).
      then((res) => {
        this.departements = res
      })
    },
    showCommunes(departement: IDepartement) {
      const url = `https://geo.api.gouv.fr/departements/${departement.code}/communes?fields=nom,code,codesPostaux,population`
      this.$emit('showCommunes', url)
    },
  },
  emits: ['showCommunes'],
})
</script>

<template>
  <h2>Départements</h2>
  <p v-if="!departements">Chargement…</p>
  <ul v-else>
    <li v-for="item in departements" :key="item.code">
      <p>Département : {{ item.nom }}</p>
      <p>Code du département : {{ item.code }}</p>
      <button class="voir-commune" @click="showCommunes(item)">Voir les communes</button>
    </li>
  </ul>
</template>

<style scoped>
li {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  border-radius: 0.75rem;
  background: #eaf5fb;
}
.voir-commune {
  padding: 1rem;
  border-radius: 5px;
  background-color: lawngreen;
  color: red;
  width: 100%;
}

p {
  margin: 0;
}

button {
  margin-top: auto;
  background: white;
}
</style>
