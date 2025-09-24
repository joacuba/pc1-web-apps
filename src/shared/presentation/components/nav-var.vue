<script setup>
import LanguageSwitcher from "./language-switcher.vue";
import logo from "../../application/logo.store.js";
</script>

<template>
  <div>
    <pv-menubar>
      <template #start>
        <div class="mr-auto">
          <img :src="logo" alt="White House Logo"/>
        </div>
      </template>
      <template #end>
        <language-switcher></language-switcher>
      </template>
    </pv-menubar>
  </div>
</template>

<style scoped>

</style>