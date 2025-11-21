<template>
  <div class="main">
    <el-tabs v-model="activeName" class="centered-tabs" style="width: 100%;height: 100%;">
      <el-tab-pane style="width: 100%;" label="grafana" name="grafana">
        <iframe src="https://grafana.ubeepic.com:16688/dashboards" style="width: 100%; height: 100vh;" sandbox="allow-same-origin allow-scripts allow-forms" frameborder="0" allow="*" />
      </el-tab-pane>
      <el-tab-pane style="width: 100%;" label="ceph" name="ceph">
        <iframe src="https://ceph.ubeepic.com:7800/" style="width: 100%; height: 100vh;" sandbox="allow-same-origin allow-scripts allow-forms" frameborder="0" allow="*" />
      </el-tab-pane>
    </el-tabs>
  </div>
  </template>
  
  <script>
  export default {
    data(){
      return{
        activeName:'grafana'
      }
    }
  }
  </script>
  
  <style scoped>
  .main{
    width: 100%;
    height: 100%;
  }
  
  
  </style>