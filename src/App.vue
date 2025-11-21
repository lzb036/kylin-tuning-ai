<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<script>
  export default {
    name: "App",
    components:{
    },
    mounted() {
    // 添加页面关闭事件监听器
    window.addEventListener("beforeunload", this.handleBeforeUnload);
  },
  beforeDestroy() {
    // 移除页面关闭事件监听器
    window.removeEventListener("beforeunload", this.handleBeforeUnload);
  },
  methods:{
    handleBeforeUnload(){
    }
  }
  };
</script>

<style lang="less">
  body,html{
    margin: 0;
    padding: 0;
  }
</style>
