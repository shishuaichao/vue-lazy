<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Button, Rate, Skeleton } from 'vant'
import iconTips from './iconTips.vue';

defineProps<{ msg: string }>()

// const count = ref(3)
// const iconTipsRef = ref<InstanceType<typeof iconTips>>()
// const iconTipsRef = ref(undefined)
// 伪循环：永远拿不到有效尺寸
let count = 0;
const checkDom = () => {
  const dom = document.getElementById('h2');
  let num = dom?.offsetHeight
  console.log('DOM 高度：', dom, dom?.offsetHeight); // 始终为 0
  if (num) return
  count++;
  if (count < 100) {
    setTimeout(checkDom, 50); // 盲等 50ms
    // requestAnimationFrame(checkDom)
  }
};
checkDom();

const showSkeleton = ref(true)

setTimeout(() => {
  showSkeleton.value = false
}, 2000);



onMounted(() => {
  // checkDom();
  // iconTipsRef.value.init(['sss'])
})
</script>

<template>
  <!-- <van-skeleton title :row="3" v-if="showSkeleton" /> -->
  <h2 ref="titleRef" id="h2">{{ msg }}</h2>
  <Button>{{ msg }}</Button>
  <!-- <Rate v-model="count"></Rate> -->
  <iconTips msg="1"></iconTips>
  <iconTips msg="2"></iconTips>
  <iconTips msg="3"></iconTips>
  <iconTips msg="4"></iconTips>
  <iconTips msg="5"></iconTips>
  <iconTips msg="6"></iconTips>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
