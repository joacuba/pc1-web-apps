<script setup>
import NavVar from "./nav-var.vue";
import FooterContent from "./footer-content.vue";
import PresidentsList from "../../../catalog/presentation/components/presidents-list.vue";
import {computed, onMounted, ref} from "vue";
import {catalogStore} from "../../../catalog/application/catalog.store.js";

const rerenderKey = ref(0);
const presidents = computed(()=> catalogStore.presidents);

onMounted(()=>{
  catalogStore.loadPresidents();
  const presidents = computed(()=> catalogStore.presidents);
  rerenderKey.value += 1;
})
</script>

<template>
  <nav-var></nav-var>
  <div class="grid">
    <presidents-list v-if="presidents.length > 0" v-model:presidents="presidents" :key="rerenderKey"/>
  </div>
  <footer-content></footer-content>
</template>

<style scoped>

</style>
