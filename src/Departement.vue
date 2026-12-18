<script setup lang="ts">

import {ref} from "vue";
import {fetchUrl} from "@/services/utils.ts";
import type {IDepartement} from "@/interfaces/IDepartement.ts";
import departement from "@/Departement.vue";

const {url} = defineProps<{
  url: string;
}>();

const refDep = ref<IDepartement>();

fetchUrl<IDepartement>(url)
  .then((departement: IDepartement) => {
    if (departement.code) {
      refDep.value = departement;
    }
  });


</script>

<template>

  <div v-if="departement">
    <ul>
      <li v-for="departemen in departement" :key="departement.code">
        {{departemen.code}} - {{departemen.nom}}
      </li>
    </ul>
  </div>
  <div v-else>Aucun département ici</div>

</template>

<style scoped>

</style>
