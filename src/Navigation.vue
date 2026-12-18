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
    
  <button @click="navigate('region')">Régions</button>
  <button @click="navigate('departement')">Départements</button>

</template>