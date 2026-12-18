<script setup lang="ts">
import type { ICommune } from './interfaces/ICommune';
import { ref } from 'vue';
import { fetchUrl } from '@/services/utils';

const refCommunes = ref<ICommune[]>([]);

const { url } = defineProps<{
  url: string;
}>();

fetchUrl<ICommune[]>(url)
  .then((communes: ICommune[]) => {
    if (communes.length > 0) {
      refCommunes.value = communes;
    }
  });


</script>

<template>
  <h2>Communes</h2>
  <div class="card" v-if="refCommunes">
    <div v-for="communes in refCommunes" :key="communes.nom">
    <p class="mb-1">{{ communes.nom }}</p>
    <div class="d-flex align-item gap-2">
        <p>{{ communes.code }}</p>
        <p>{{ communes.codePostal }}</p>
        <p>{{ communes.population }}</p>
    </div>
    </div>
  </div>
  <div v-else>...Chargement</div>
</template>