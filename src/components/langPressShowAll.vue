<template>
  <div class="scroll">
    <hr>
    <hr>
    <hr>
    <h4>1. 单行省略（默认）</h4>
    <!-- 1. 单行省略（默认） -->
    <div style="width: 200px; margin: 20px;" v-longpress-ellipsis>
        这是单行超出省略的文本，长按我可以查看完整内容，适配移动端和PC端哦
    </div>
    <hr>
    <hr>
    <hr>
    <h4>2. 多行省略（指令参数指定行数）</h4>
    <!-- 2. 多行省略（指令参数指定行数） -->
    <div v-longpress-ellipsis:2 style="width: 200px; margin: 20px;">
        这是多行超出省略的文本，指定了2行省略，长按我展示全部内容，浮层会自动定位在文本附近，样式也可以自定义
    </div>
    <hr>
    <hr>
    <hr>
    <h4>3. 自定义配置（长按时间、浮层样式）</h4>
    <!-- 3. 自定义配置（长按时间、浮层样式） -->
    <div v-longpress-ellipsis="{
        delay: 300, // 长按300ms触发
        tooltipStyle: { // 自定义浮层样式
            background: '#fff',
            color: '#000',
            border: '1px solid #ccc'
        }
    }" style="width: 200px; margin: 20px;">
        自定义配置的省略文本，长按300ms就触发，浮层样式也是自定义的
    </div>
    <hr>
    <hr>
    <hr>
    <h4>1. 单行省略（默认）</h4>
    <!-- 1. 单行省略（默认） -->
    <div style="width: 200px; margin: 20px;" v-longpress-ellipsis>
        这是单行超出省略的文本，长按我可以查看完整内容，适配移动端和PC端哦
    </div>
    <hr>
    <hr>
    <hr>
    <h4>2. 多行省略（指令参数指定行数）</h4>
    <!-- 2. 多行省略（指令参数指定行数） -->
    <div v-longpress-ellipsis:2 style="width: 200px; margin: 20px;">
        这是多行超出省略的文本，指定了2行省略，长按我展示全部内容，浮层会自动定位在文本附近，样式也可以自定义
    </div>
    <hr>
    <hr>
    <hr>
    <h4>3. 自定义配置（长按时间、浮层样式）</h4>
    <!-- 3. 自定义配置（长按时间、浮层样式） -->
    <div v-longpress-ellipsis="{
        delay: 300, // 长按300ms触发
        tooltipStyle: { // 自定义浮层样式
            background: '#fff',
            color: '#000',
            border: '1px solid #ccc'
        }
    }" style="width: 200px; margin: 20px;">
        自定义配置的省略文本，长按300ms就触发，浮层样式也是自定义的
    </div>
  </div>
</template>
<script setup>


</script>
<style scoped>
    .scroll {
        
        height: 100vh;
        overflow-y: auto;
    }
    * {
        user-select: none;
    }
</style>