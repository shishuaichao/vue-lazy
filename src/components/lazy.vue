<script setup lang="ts">
import { ref } from 'vue'
const imgList = ref([
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg',
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg',
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-4.jpeg',
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-5.jpeg',
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-6.jpeg',
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-7.jpeg',
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-8.jpeg',
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-31.jpeg',
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-32.jpeg',
    'https://fastly.jsdelivr.net/npm/@vant/assets/apple-33.jpeg',
])
</script>

<template>
  <h2 id="h2">标题</h2>
  <div v-for="v,i in imgList" :key="i" class="img_box">
    <img :src="v" alt="v" v-lazy="v">
  </div>
</template>

<style scoped>
.img_box {
    width: 100vw;
    height: 200px;
    border: 2px solid #666;
    margin-bottom: 40px;
    box-sizing: border-box;
    overflow: hidden;
    position: relative;
}
img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}
</style>