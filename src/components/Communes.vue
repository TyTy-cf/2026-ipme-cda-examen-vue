<script lang="ts">
import { defineComponent } from 'vue'
import type { ICommune } from '@/interfaces/commune.ts'
import { fetchUrl } from '@/services/utils.ts'

export default defineComponent({
  name: 'Communes',
  data() {
    return {
      communes: null as ICommune[] | null,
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
        fetchUrl<ICommune[]>(url).then((res) => {
          console.log(res)
          this.communes = res
        })
      },
    },
  },
})
</script>

<template>
  <div class="commune">
    <h2 v-if="!communes">Chargement…</h2>
    <ul v-else>
      <li v-for="item in communes" :key="item.code">
        {{ item.nom }}
        {{ item.code }}
        {{ item.codesPostaux.join(", ") }}
        {{ item.population }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
li {
  background-color: lightblue;
  padding: 10px;
  border-radius: 15px;
}
h2 {
  text-align: center;
  font-weight: 800;
  font-size: 1rem;
  color: #25536b;
}
</style>
