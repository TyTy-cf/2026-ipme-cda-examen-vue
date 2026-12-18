<script lang="ts">
import { defineComponent } from 'vue'
import Region from '@/components/Region.vue'
import DepartementRegion from '@/components/DepartementRegion.vue'
import Navigation from '@/components/Navigation.vue'
import Departement from '@/components/Departement.vue'
import Communes from '@/components/Communes.vue'

export default defineComponent({
  name: 'Home',
  components: { Navigation, Region, Departement, DepartementRegion, Communes },
  data() {
    return {
      codeRegion: null as string | null,
      urlCommunes: null as string | null,
      currentView: 'regions' as string,
    }
  },
  methods: {
    getDepartement(code: string): void {
      this.codeRegion = code
    },
    showCommunes(url: string) {
      this.urlCommunes = url
      this.currentView = 'communes'
    },
    navigate(view: string) {
      this.currentView = view
    },
  },
})
</script>

<template>
  <div class="home">
    <h1>Geo API</h1>
    <nav>
      <Navigation @navigate="navigate" />
    </nav>
    <div class="region" v-if="currentView === 'regions'">
      <Region @get-departement="getDepartement" />
      <DepartementRegion
        v-if="codeRegion"
        :url="`https://geo.api.gouv.fr/regions/${codeRegion}/departements`"
      />
    </div>
    <div class="departement" v-if="currentView === 'departements'">
      <Departement url="https://geo.api.gouv.fr/departements" @show-communes="showCommunes" />
    </div>
    <Communes v-if="currentView === 'communes' && urlCommunes" :url="urlCommunes" />
  </div>
</template>

<style>
.home {
  display: grid;
  grid-template-columns: 12rem minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  gap: 1.5rem;
  max-width: 80rem;
  margin: 0 auto;
  padding: 1rem;
}
.home > h1 {
  grid-column: 1 / -1;
}
ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
  gap: 1rem;
  padding: 0;
  list-style-type: none;
}

</style>
