<script lang="ts">
import { defineComponent } from 'vue'
import { fetchUrl } from '@/services/utils.ts'
import type { IRegion } from '@/interfaces/IRegion.ts'

export default defineComponent({
  name: 'Region',
  data() {
    return {
      region: [] as IRegion[],
    }
  },
  created(): void {
    fetchUrl<IRegion[]>('https://geo.api.gouv.fr/regions').then((region: IRegion[]) => {
      this.region = region;
    })
  },
})
</script>

<template>
  <div class="m-3">
    <div v-if="region.length > 0" class="row">
      <div class="col-lg-2 col-md-3 col-12 my-2" v-for="r in region" :key="r.nom">
        <div class="region-card mb-0">
          <p class="mb-0">
            {{ r.nom }}
            <br />
            code : {{ r.code }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.region-card {
  background-color: #f0f0f0;
  border: #ff1a1a 0.15rem solid;
  border-radius: 1.5rem;
  padding: 1rem;
  height: 100%;
}
</style>
