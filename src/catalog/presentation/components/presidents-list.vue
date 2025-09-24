<script setup>
import {Presidents} from "../../domain/model/president.entity.js";
import PresidentItem from "./president-item.vue";

const props = defineProps({ presidents: { type: Array[Presidents], required: true}})
const { presidents } = props;
</script>

<template >
  <div v-for="president in presidents" class="col-12 md:col-6 lg:col-4">
    <president-item :president="president" />
  </div>
</template>

<style scoped>

</style>
