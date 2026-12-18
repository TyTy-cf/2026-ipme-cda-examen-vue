<script lang="ts">
import { defineComponent } from 'vue'
import { fetchUrl } from '@/services/utils.ts'
import type { IRegion } from '@/interfaces/IRegion.ts'

export default defineComponent({
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Region',
  data() {
    return {
      regions: Array<IRegion>,
    }
  },
  created() {
    fetchUrl<IRegion>("https://geo.api.gouv.fr/regions");
  },
})
</script>

<template></template>

<style scoped></style>
