<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'NavComponent',
  emits: ['navigate'],
})
</script>

<template>
  <div>
    <button @click="$emit('navigate', 'regions')">Région</button>
    <button @click="$emit('navigate', 'departements')">Département</button>
  </div>
</template>

<style scoped></style>
