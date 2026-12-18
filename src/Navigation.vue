<script setup lang="ts">
import { defineOptions, defineProps, defineEmits } from 'vue'
defineOptions({ name: 'ListNavigation' })

const props = defineProps<{
  selectedList: 'regions' | 'departements'
}>()

const emit = defineEmits<{
  (e: 'navigate', listType: 'regions' | 'departements'): void
}>()
</script>

<template>
  <nav class="d-flex gap-2 my-3">
    <button
      :class="{
        btn: true,
        'btn-secondary': props.selectedList === 'regions',
        'btn-outline-light': props.selectedList !== 'regions',
      }"
      type="button"
      @click="emit('navigate', 'regions')"
    >
      Régions
    </button>
    <button
      :class="{
        btn: true,
        'btn-secondary': props.selectedList === 'departements',
        'btn-outline-light': props.selectedList !== 'departements',
      }"
      type="button"
      @click="emit('navigate', 'departements')"
    >
      Départements
    </button>
  </nav>
</template>
