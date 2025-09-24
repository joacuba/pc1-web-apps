<script setup>
import {useI18n} from "vue-i18n";

const { t } = useI18n();

const name="Joaquin Antonio"
const lastName="Cuba Pareja"
const code="u201621281"
</script>

<template>
  <div >
    <div>
     {{ t('footer.copy')}}
    </div>
    <div>
      {{ t('footer.by' , { name:name, lastName:lastName, code:code})}}
    </div>
  </div>

</template>

<style scoped>

</style>