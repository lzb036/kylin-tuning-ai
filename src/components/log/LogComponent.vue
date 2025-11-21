<template>
  <div class="main">
    <json-viewer :value="info" :expand-depth="2" />
  </div>
</template>

<script>
import JsonViewer from 'vue-json-viewer';
export default {
  components:{
    JsonViewer,
  },
  data(){
    return{

    }
  },
  props: {
    info: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.main {
  padding: 20px;
  border-radius: 4px;
  font-family: Arial, sans-serif;
  width: 100%;
  background-color: #f5f5f5;
  overflow: scroll;
}
</style>
