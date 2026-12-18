<script lang="ts">
import { defineComponent } from 'vue'
import Departement from '@/Departement.vue';
import Region from '@/Region.vue'


export default defineComponent({
  name: 'app',
  components: { Region, Departement },
})
</script>

<template>
  <h1>Géo API</h1>
  <Region></Region>
  <Departement> </Departement>
</template>

<style scoped>
h1 {
  font-size: medium;
  color: green;
}
</style>
