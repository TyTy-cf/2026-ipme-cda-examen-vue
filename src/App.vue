<script lang="ts">
import NavComponent from '@/components/NavComponent.vue'
import RegionComponent from '@/components/RegionComponent.vue'
import DepartementComponent from '@/components/DepartementComponent.vue'
import { defineComponent } from 'vue'
import CommuneComponent from '@/components/CommuneComponent.vue'

export default defineComponent({
  name: 'App',
  components: { CommuneComponent, NavComponent, RegionComponent, DepartementComponent },
  data() {
    return {
      selectedMode: 'regions' as string,
      selectedDepartement: '' as string,
      selectedRegion: '' as string
    }
  },
  methods: {
    changemode(event: string): void {
      this.selectedMode = event
    },
    gotocommunes(event: string): void {
      this.selectedDepartement = event
      this.changemode('communes')
    },
    gotodeps(event: string): void {
      this.selectedRegion = event
      this.changemode('departements')
    },
  },
})
</script>

<template>
  <h1>Géo API</h1>
  <NavComponent @navigate="changemode($event)" />
  <RegionComponent v-if="selectedMode == 'regions'" @showdeps="gotodeps" />
  <DepartementComponent
    v-if="selectedMode == 'departements'"
    @showcommunes="gotocommunes($event)"
    url="selectedRegion"
  />
  <CommuneComponent v-if="selectedMode == 'communes'" :url="selectedDepartement" />
</template>

<style scoped></style>
