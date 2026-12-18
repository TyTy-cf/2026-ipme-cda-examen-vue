<script lang="ts">
import { defineComponent } from 'vue'
import DepartementList from '@/Components/DepartementList.vue'
import RegionList from '@/Components/RegionList.vue'
import Navigation from '@/Components/Navigation.vue'

export default defineComponent({
  name: 'app',
  components: {
    DepartementList,
    RegionList,
    Navigation,
  },
  data() {
    return {
      route: 'regions',
      region: null as number | null,
    }
  },
  methods: {
    goTo(route: string) {
      this.route = route
      console.log(route)
    },
  },
})
</script>

<template>
  <div class="container">
    <h1>Geo API</h1>
    <Navigation v-model:route="route" />
    <RegionList v-if="route === 'regions'" />
    <DepartementList v-if="route === 'departements'" url="https://geo.api.gouv.fr/departements" />
  </div>
</template>

<style scoped></style>
