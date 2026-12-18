<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: "Navigation",

  emits: ['navigate'],
})
</script>

<template>
  <div class="nav">
    <button @click="$emit('navigate', 'regions')">Régions</button>
    <button @click="$emit('navigate', 'departements')">Départements</button>
  </div>
</template>
<style scoped>
button {
  background-color: pink;
  color: black;
}
.nav {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
@media (max-width: 44rem) {
  .nav {
    flex-direction: row;
    flex-wrap: wrap;
  }

  button {
    flex: 1 1 8rem;
  }
}
</style>

