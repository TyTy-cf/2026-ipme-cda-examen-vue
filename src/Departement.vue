<script lang="ts">
import { defineComponent } from 'vue'
import { fetchUrl } from '@/services/utils.ts'
import type { IDepartement } from '@/interfaces/IDepartement.ts'

export default defineComponent({
  name: 'Departement',
  props: {
    url: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      departement: [] as IDepartement[],
      showDepartements: null as string|null,
    }
  },
  created(): void {
    if (this.url) {
      fetchUrl<IDepartement[]>(this.url).then((departement: IDepartement[]) => {
        this.departement = departement
      })
    }
  },
})
</script>

<template>
  <div class="m-3">
    <div v-if="departement.length > 0" class="row">
      <div class="col-lg-2 col-md-3 col-12 my-2" v-for="d in departement" :key="d.nom">
        <div class="departement-card mb-0">
          <p class="mb-0">
            {{ d.nom }}
            <br />
            code : {{ d.code }}
            <br />
            code de sa région: {{ d.codeRegion }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.departement-card {
  background-color: #f0f0f0;
  border: #1a1aff 0.15rem solid;
  border-radius: 1.5rem;
  padding: 1rem;
  height: 100%;
}
</style>
