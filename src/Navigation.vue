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
        'btn-success': props.selectedList === 'regions',
        'btn-outline-success': props.selectedList !== 'regions',
      }"
      type="button"
      @click="emit('navigate', 'regions')"
    >
      Régions
    </button>
    <button
      :class="{
        btn: true,
        'btn-success': props.selectedList === 'departements',
        'btn-outline-success': props.selectedList !== 'departements',
      }"
      type="button"
      @click="emit('navigate', 'departements')"
    >
      Départements
    </button>
  </nav>
</template>
