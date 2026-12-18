<script setup lang="ts">
import Region from '@/Region.vue'
import Departement from '@/Departement.vue'
import Navigation from '@/Navigation.vue'
import { defineComponent } from 'vue'

defineComponent({
  name: 'App',
  data() {
    return {
      selectedView: null as string | null,
    }
  },
  methods: {
    showDepartements(): void {
      this.selectedView = 'https://geo.api.gouv.fr/departements'
    },
    showRegions(): void {
      this.selectedView = null
    },
  },
})
</script>

<template>
  <h1 class="text-center mt-3">Géo API</h1>
  <navigation></navigation>

  <div v-if="selectedView">
    <departement url="https://geo.api.gouv.fr/departements"></departement>
  </div>
  <div v-else>
    <Region></Region>
  </div>
</template>

<style scoped></style>
