<script lang="ts">
import { defineComponent, type PropType } from "vue";
import type {IRegion} from "@/interfaces/IRegion.ts";
import {fetchUrl} from "@/services/utils.ts";

export default defineComponent({
  name: "regions",

  data () {
    return{
      url:"https://geo.api.gouv.fr/regions",
      regions: null as IRegion[] | null,
    }
  },

  created() : void {
    if (!this.url) return;
    fetchUrl<IRegion>(this.url)
      .then((regions: IRegion) => {
        if (regions.code) {
          this.regions = regions;
        }
      });
  }
})

</script>

<template>
<h1>Nos régions ont du talent</h1>
  <div v-if="regions">
    <ul>
      <li v-for="region in regions" :key="region.code">
        {{region.code}} - {{region.nom}}
      </li>
    </ul>
  </div>
  <div v-else>Aucune région ici</div>

</template>

<style scoped>

</style>
