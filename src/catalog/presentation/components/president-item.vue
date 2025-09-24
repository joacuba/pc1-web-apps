<script setup>
import {Presidents} from "../../domain/model/president.entity.js";
import {useI18n} from "vue-i18n";
import {computed} from "vue";
const {t} = useI18n();

const props = defineProps({ president: { type: Presidents , required: true}})
const { president } = props;
const vicePresidents = president.vicePresidents

</script>

<template>
  <pv-card class="m-2 hover:shadow-8">
    <template #header>
      <img :src="president.photo" :alt="president.name" class="image-fit"/>
    </template>
    <template #title>
      <h2>
        {{ president.name }}
      </h2>
    </template>
    <template #subtitle>
      <h3>
        {{ president.ordinal}}
      </h3>
    </template>
    <template #content>
      <h4>VicePresidents: </h4>
      <div v-for="vicePresident in vicePresidents" class="flex flex-col">
        <p>{{ vicePresident }}</p>
      </div>
      <p>{{ president.yearsInOffice }}</p>
    </template>
    <template #footer>
      <a target="_blank">{{ t("url") }}</a>
    </template>
  </pv-card>

</template>

<style scoped>

.image-fit {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

</style>
