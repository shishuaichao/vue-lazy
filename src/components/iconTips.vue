<script setup lang="ts">
import { ref } from 'vue'
import { useClickAway } from '@vant/use'

const iconRef = ref(undefined)
const showIcon = ref(false)
useClickAway(iconRef, () => {
    showIcon.value = false
})
const iconClick = () => {
    showIcon.value = !showIcon.value
}
interface expose {
    initExpose: (num: string) => string
}
const init = (num: string[]) => {
    console.log('num', num)
    return num
}
defineExpose({
    init
})
export type { expose };
</script>

<template>
  <div class="flex" ref="iconRef">
    <div class="icon" @click="iconClick">☆</div>
    <div class="desc" v-if="showIcon">这是一段描述文本</div>
  </div>
</template>

<style scoped>
.flex {
    display: flex;
}
.icon {
    width: 50px;
    height: 50px;
    border: 1px solid #ccc;
    cursor: pointer;
    justify-content: center;
    display: flex;
    align-items: center;
    background-color: #999;
}
.desc {
    background-color: #333;
    color: #fff;
}
</style>