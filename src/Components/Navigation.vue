<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'NavigationComponent',
  props: ['route'],
  emits: ['update:route'],
})
</script>

<template>
  <div class="row">
    <div class="col-auto">
      <a
        class="btn btn-primary"
        :class="[route === 'regions' ? 'disabled' : '']"
        @click="$emit('update:route', 'regions')"
        >Régions</a
      >
    </div>
    <div class="col-auto">
      <a
        class="btn btn-primary"
        :class="[route === 'departements' ? 'disabled' : '']"
        @click="$emit('update:route', 'departements')"
      >
        Départements
      </a>
    </div>
  </div>
</template>

<style scoped></style>
