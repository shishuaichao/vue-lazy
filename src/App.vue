<script setup lang="ts">
// import HelloWorld from './components/HelloWorld.vue'
import lazy from './components/lazy.vue'
import langPressShowAll from './components/langPressShowAll.vue';
</script>

<template>
  <!-- <HelloWorld msg="Vite + Vue" /> -->
  <lazy></lazy>
   <!-- <langPressShowAll></langPressShowAll> -->
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
