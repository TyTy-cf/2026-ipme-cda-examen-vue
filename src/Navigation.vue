<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Navigation',
  emits: ['showRegions', 'showDepartements'],
  methods: {
    ShowRegions(): void {
      this.$emit('showRegions')
    },
    ShowDepartements(): void {
      this.$emit('showDepartements')
    },
  },
})
</script>

<template>
  <div class=" mt-3 row text-center justify-content-center">
    <div class="joli-bouton col-auto mx-3" @click="ShowRegions">Régions</div>
    <div class="joli-bouton col-auto mx-3" @click="ShowDepartements">Départements</div>
  </div>
</template>

<style scoped>
.joli-bouton {
  cursor: pointer;
  text-decoration: underline;
  background-color: #f0f0f0;
  border: #1aff1a 0.15rem solid;
  border-radius: 1.5rem;
  padding: 1rem;
}
</style>
