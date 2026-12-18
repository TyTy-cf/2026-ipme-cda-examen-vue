<script lang="ts">
import { defineComponent } from 'vue'
import type { IDepartement } from '@/interfaces/departement.ts'
import { fetchUrl } from '@/services/utils.ts'
import type { IRegion } from '@/interfaces/regions.ts'

export default defineComponent({
  name: 'Departement',
  data() {
    return {
      departements: null as IDepartement[] | null,
    }
  },
  props: {
    url: {
      type: String,
      required: true,
    },
  },
  watch: {
    url: {
      immediate: true,
      handler(url: string) {
        fetchUrl<IDepartement[]>(url).then((res) => {
          console.log(res)
          this.departements = res
        })
      },
    },
  },
})
</script>

<template>
  <div class="departement">
    <ul v-if="departements">
      <p>{{ departements[0]?.codeRegion }}</p>
      <li v-for="item in departements" :key="item.code">
        {{ item.nom }}
        {{ item.code }}
      </li>
    </ul>
  </div>
</template>

<style scoped></style>
