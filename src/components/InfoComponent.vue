<template>
  <div class="main">
    <div class="top-title">
      <span>系统信息</span>
    </div>
    <div class="n host-name">
      <span class="text">主机名称</span>
      <span class="value">{{ msg.hostName }}</span>
    </div>
    <div class="n release">
      <span class="text">发行版本</span>
      <span class="value">{{msg.release}}</span>
    </div>
    <div class="n inner-version">
      <span class="text">内核版本</span>
      <span class="value">{{ msg.innerVersion }}</span>
    </div>
    <div class="n sys-type">
      <span class="text">系统类型</span>
      <span class="value">x86_64</span>
    </div>
    <div class="n start-time">
      <span class="text">启动时间</span>
      <span class="value">{{ msg.timeSinceUptime }}</span>
    </div>
    <div class="n run-time">
      <span class="text">运行时间</span>
      <span class="value">{{ (Number(msg.uptime)/3600).toFixed(2) }}小时</span>
    </div>

    
    
  </div>
</template>

<script>
export default {
  mounted(){
    
  },
  props:{
    msg:{
      type:Object
    }
  }
}
</script>

<style lang="less" scoped>
@media (max-width:1250px){
  .top-title::before{
    left: 20px;
  }
}
.top-title span{
  font-size: 20px;
}
.top-title{
  padding: 10px;
  padding-left: 30px;
  position: relative;
}
.top-title::before {
  position: absolute;
  content: "";
  height: 30px;
  width: 7px;
  background: #3456e9;
  top: 50%;
  left: 2%;
  transform: translateY(-50%);
  border-radius: 10px;
}
.main{
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-bottom: 10px;
  background: white;
  border-radius: 20px;
  border: 4px solid #edeef3;
}
.text{
  margin-right:10px ;
  font-size: 15px;
}
.value{
  color: gray;
  font-size: 15px;
}
.n{
  margin-left: 30px;
}
</style>