<script lang="ts">

import { defineComponent } from 'vue'
import type Region from './Region.vue'; 
import Departement from './Departement.vue';

export default defineComponent({
  name: 'Navigation',
  emits: ['navigate'],
  methods: {
    navigate(choice: string) {
      this.$emit('navigate', choice)
    }
  }
 
})

</script>

<template>

 <div class="m-2 gap-2 d-flex">
    <button class="btn btn-primary" @click="navigate('regions')">Régions</button>
    <button class="btn btn-primary"@click="navigate('departements')">Départements</button>
 </div>

</template>