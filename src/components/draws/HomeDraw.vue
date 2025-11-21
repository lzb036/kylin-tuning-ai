<template>
  <div class="host">

    <el-drawer
      title="我是标题"
      :visible.sync="ai"
      direction="rtl"
      :with-header="false"
      size="50%">

      <keep-alive>
        <ai-component></ai-component>
      </keep-alive>

    </el-drawer>
    <div class="left">
      <div class="head" style="height: 25%;">
        <div class="top-title">
          <span>概览</span>
        </div>
        <el-row :gutter="10" class="flex-container">
          <el-col :span="6" class="flex-item logo-box">
            <img class="logo" src="../../assets/yhql.jpg" alt="银河麒麟">
          </el-col>
          <el-col :span="6" class="flex-item">
            <div class="grid-content bg-purple rely">
              <div class="title">依赖安装情况</div>
              <el-button @click="search" style="width: 100px;margin: 0 auto;" type="success">查看</el-button>
            </div>
          </el-col>
          <el-col :span="6" class="flex-item">
            <div class="grid-content bg-purple tuning">
              <div class="title">调优运行状态</div>
              <div class="tuning-box">
                <div class="tuning-state">{{ status_best ? '运行中' : '停机中' }}</div>
                <div class="point" :style="status_best ? 'background:green' : 'background:red'"></div>
              </div>
            </div>
          </el-col>
          <el-col :span="6" class="flex-item">
            <div class="grid-content bg-purple ai-box">
              <div class="title">ai提示调优信息</div>
              <img @click="ai=true" class="ai" src="../../assets/ai-result.png" alt="ai">
            </div>
          </el-col>
        </el-row>
      </div>
      <div class="top" style="height: 52%;">
        <div class="top-title">
          <span>状态</span>
        </div>
        <el-row :gutter="10" class="flex-container" style="display: flex;align-items: center;height: 100%;padding-bottom: 20px;">
          <el-col :span="6" class="flex-item">
            <div class="grid-content bg-purple">
              <pie-chart :obj="cpu"></pie-chart>
              <div class="tooltip" style="padding-left: 10px;padding-top: 10px;">
                <c-p-u-info-component :obj="info"></c-p-u-info-component>
              </div>
              <div style="text-align: center;padding-bottom: 20px;color: grey;font-weight: bold;font-size: 15px;">({{ info.CPU已用.toFixed(2)+"/"+info.CPU总数 }})核</div>
            </div>
          </el-col>
          <el-col :span="6" class="flex-item">
            <div class="grid-content bg-purple">
              <pie-chart :obj="memory"></pie-chart>
              <div style="height: 200px;" class="tooltip">
                <memory-info-component :obj="info"></memory-info-component>
              </div>
              <div style="text-align: center;padding-bottom: 20px;color: grey;font-weight: bold;font-size: 15px;">({{ (info.已用内存/(1024*1024)).toFixed(2)+"/"+(info.总内存/(1024*1024)).toFixed(2) }})MB</div>
            </div>
          </el-col>
          <el-col :span="6" class="flex-item">
            <div class="grid-content bg-purple">
              <pie-chart :obj="load"></pie-chart>
              <div class="tooltip">
                <load-info-component :obj="info"></load-info-component>
              </div>
              <div style="text-align: center;padding-bottom: 20px;color: grey;font-weight: bold;font-size: 15px;">运行流畅</div>
            </div>
          </el-col>
          <el-col :span="6" class="flex-item">
            <div class="grid-content bg-purple">
              <pie-chart :obj="disk"></pie-chart>
              <div class="tooltip">
                <disk-info-component :obj="info"></disk-info-component>
              </div>
              <div style="text-align: center;padding-bottom: 20px;color: grey;font-weight: bold;font-size: 15px;">{{ (info.磁盘.磁盘数据[0].已用/(1024*1024*1024)).toFixed(2)+"GB / "+(info.磁盘.磁盘数据[0].总量/(1024*1024*1024)).toFixed(2) }}GB</div>
            </div>
          </el-col>
        </el-row>
      </div>
      <div class="bottom" style="height: 65%;">
        <div class="monitor">
          <el-tabs v-model="activeName">
            <el-tab-pane label="网络IO" name="first">
                <monitor-chart :netData="info"></monitor-chart>
            </el-tab-pane>
            <el-tab-pane label="磁盘IO" name="second">
              <div style="display: flex;gap: 10px;align-items: center;justify-content: space-around;">
                <div style="display: flex;flex-direction: column;align-items: center">
                  <span>读取</span>
                  <span>{{ info.磁盘.IO延迟数据[1]['每秒读取(kB/s)'] }}KB</span>
                </div>
                <div style="display: flex;flex-direction: column;align-items: center">
                  <span>写入</span>
                  <span>{{ info.磁盘.IO延迟数据[1]['每秒写入(kB/s)'] }}KB</span>
                </div>
                <div style="display: flex;flex-direction: column;align-items: center;">
                  <span>每秒读写</span>
                  <span>{{ info.磁盘.IO延迟数据[1].每次读写次数 }}次</span>
                </div>
                <div style="display: flex;flex-direction: column;align-items: center">
                  <span>IO延迟</span>
                  <span>{{ info.磁盘.IO延迟数据[1]['平均延迟(ms)'] }}ms</span>
                </div>
              </div>
              <disk-i-o-chart :netData="info"></disk-i-o-chart>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
    </div>
    <div class="right">
      <info-component :msg="msg"></info-component>
      
      <state-component :obj="info"></state-component>

      <keep-alive>
          <service-component></service-component>
      </keep-alive>
    </div>

    <el-drawer
      title="我是标题"
      :visible.sync="search_show"
      direction="rtl"
      :with-header="false"
      size="50%">

      <search-component></search-component>

    </el-drawer>

  </div>
</template>

<script>
import PieChart from '../chart/PieChart.vue'
import MonitorChart from '../chart/MonitorChart.vue'
import DiskIOChart from '../chart/DiskIOChart.vue'
import InfoComponent from '../InfoComponent.vue'
import ServiceComponent from '../ServiceComponent.vue'
import StateComponent from '../StateComponent.vue'

import SearchComponent from '../SearchComponent.vue'

import LoadInfoComponent from '../piein-info-group/LoadInfoComponent.vue'
import CPUInfoComponent from '../piein-info-group/CPUInfoComponent.vue'
import MemoryInfoComponent from '../piein-info-group/MemoryInfoComponent.vue'
import DiskInfoComponent from '../piein-info-group/DiskInfoComponent.vue'
import AiComponent from '../AiComponent.vue'

import path from '../../../public/js/path'

import axios from 'axios'

export default {
  components: {
    PieChart,
    MonitorChart,
    InfoComponent,
    ServiceComponent,
    LoadInfoComponent,
    CPUInfoComponent,
    MemoryInfoComponent,
    DiskInfoComponent,
    SearchComponent,
    DiskIOChart,
    AiComponent,
    StateComponent,
  },
  name: "HomeDraw",
  data() {
    return {
      search_show:false,
      dialog:false,
      cpu: {
        title: 'CPU',
        color: 'black',
        value: 0,
        begain: '#1E90FF',
        end: 'rgba(30, 144, 255, 0.3)',
      },
      memory: {
        title: '内存',
        color: 'black',
        value: 0,
        begain: '#1E90FF',
        end: 'rgba(30, 144, 255, 0.3)',
        a: 0,
        b: 0
      },
      load: {
        title: '负载',
        color: 'black',
        value: 0,
        begain: '#1E90FF',
        end: 'rgba(30, 144, 255, 0.3)',
      },
      disk: {
        title: '挂载硬盘',
        color: 'black',
        value: 0,
        begain: '#1E90FF',
        end: 'rgba(30, 144, 255, 0.3)',
      },
      msg: {},
      info: {},
      intervalId: null,
      status_best:false,
      activeName: 'first',
      ai:false,
      cancelTokenSource: [],  // 用于保存所有取消请求的标记
    }
  },
  methods: {
    search(){
      this.search_show=true
    },
    allSet() {
      this.cpu.value = this.info.CPU已用百分比;
      this.setColor(this.cpu.value, this.cpu);

      this.load.value = this.info.负载使用率百分比;
      this.setColor(this.load.value, this.load);

      this.memory.value = this.info.内存使用率百分比;
      this.setColor(this.memory.value, this.memory);

      this.disk.value = (this.info.磁盘.磁盘数据)[0].已用百分比;
      this.setColor(this.disk.value, this.disk);
    },
    setColor(percent, obj) {
      if (percent >= 60 && percent < 80) {
        obj.begain = "#FF8C00";
        obj.end = "rgba(255, 140, 0, 0.3)";
      } else if (percent < 60) {
        obj.begain = "#1E90FF";
        obj.end = "rgba(30, 144, 255, 0.3)";
      } else {
        obj.begain = "#FF0000";
        obj.end = "rgba(255, 0, 0, 0.3)";
      }
    },
    async getInfo() {

      const source = axios.CancelToken.source();  // 生成新的CancelToken
      this.cancelTokenSource.push(source)

      const config = {
        headers: {
          'token': this.$store.state.token.token,
          'Content-Type': 'application/json',
        },
        cancelToken: source.token//使用唯一取消请求的标记
      };
      try {
        const response = await axios.get(path.config_path.SERVER_INFO, config);
        console.log("获取服务器信息成功");
        this.info={...response.data.data.数据}
        this.msg.uptime = this.info.运行时间;
        this.msg.timeSinceUptime = this.info.自上次运行时间;
        this.msg.release = this.info.发行版本.PRETTY_NAME;
        this.msg.innerVersion = this.info.内核版本;
        this.msg.hostName = this.info.主机名;
        this.allSet()
      } catch (error) {
        if (axios.isCancel(error)) {
          console.log('页面销毁或路由跳转使得请求终止');
        } else {
          console.log('获取服务器信息请求失败');
        }
      }
    },
    startInterval() {
      this.intervalId = setInterval(() => {
        this.getInfo();
      }, 3000);
    },
    clearInterval() {
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    },
    async testSSHConnection() {
      const config = {
        headers: {
          'token': this.$store.state.token.token,
          'Content-Type': 'application/json',
        },
      };
      try {
        const response = await axios.get(path.config_path.TEST_SSH, config);
        if (response.data.status!=="failure") {
          console.log("SSH连接测试成功");
          this.getInfo();
          if(!this.intervalId){
            this.startInterval();
          }
        } else {
          this.dialog=true
          console.log("SSH连接失败");
        }
      } catch (error) {
        console.log("SSH连接测试请求失败");
      }
    },
    checkToken(){
      if(this.$store.state.token.date<(new Date()).getTime()){
        this.$alert('登录身份失效,请刷新', '提示', {
            confirmButtonText: '确定'
          });
          this.$store.commit("clearToken")
      }else{
        this.testSSHConnection()
      }
    },
    //终止所有的已经发出的请求
    cancelAllRequests() {
      // 遍历取消所有未完成的请求
      this.cancelTokenSource.forEach(cancelToken => {
        cancelToken.cancel();
      });
      // 清空取消标记数组
      this.cancelTokenSources = [];
    },
  },
  mounted() {
    this.checkToken()
  },
  beforeDestroy() {
    this.cancelAllRequests();  // 调用取消所有请求的方法
    this.clearInterval();
  },
  beforeRouteEnter(to, from, next) {
    next(vm => {
      if (!vm.intervalId) {
        vm.testSSHConnection();
      }
    });
  },
  beforeRouteLeave(to, from, next) {
    this.cancelAllRequests();  // 调用取消所有请求的方法
    this.clearInterval();
    next();
  },
}
</script>


<style lang="less" scoped>
.ai-box{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.ai{
  width: 30px;
  width: 30px;
}
.monitor{
  padding: 10px;
}
::v-deep .el-tabs--left .el-tabs__header {
  display: flex;
  flex-direction: column;
  align-items: center;
}

::v-deep .el-tabs--left .el-tabs__item {
  display: flex;
  align-items: center;
  justify-content: center;
}
.rely{
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.logo{
  width: 160px;
  height: 90px;
  padding-left: 10px;
}
.logo-box{
  display: flex;
  justify-content: center;
  align-items: center;
}
.title{
  font-size: 15px;
  text-align: center;
  margin-bottom: 10px;
  color: grey;
}
.databases-box,.rely-box,.tuning-box{
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
  gap: 10px;
  position: relative;
}
.databases-running,.rely-state,.tuning-state{
  font-size: 20px;
  font-weight: bold;
}
.point{
  width: 10px;
  height: 10px;
  background: green;
  border-radius: 50%;
}
.relies{
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: center;
  font-size: 15px;
}
.rely-tooltip button{
  background: red;
  color: white;
  border-radius: 15px;
  display: block;
  width: 100%;
  font-size: 15px;
  outline: none;
  margin-top: 5px;
  border: none;
  transition: background-color 0.3s, transform 0.3s;
}
.rely-tooltip button:hover {
  background: red;
  transform: scale(1.05);
}
.rely-tooltip button:active {
  transform: scale(0.95);
}
.databases-tooltip,.rely-tooltip {
  display: none; /* 默认隐藏 */
  position: absolute;
  top: 100%; /* 调整位置以确保悬浮框在元素下方 */
  left: 50%;
  transform: translateX(-50%);
  background: white;
  box-shadow: 0 0 4px gainsboro;
  padding: 5px 10px;
  border-radius: 5px;
  z-index: 999;
  width: 150px;
  text-align: center;
  .btn {
    display: block;
    width: 100%;
    margin: 5px 0;
    padding: 5px 0;
    border: none;
    border-radius: 5px;
    color: white;
    cursor: pointer;
    transition: background-color 0.3s, transform 0.3s;
  }
  .btn-start {
    background: green;
    border-radius: 15px;
  }
  .btn-stop {
    background: red;
    border-radius: 15px;
  }
  .btn-restart {
    background: orange;
    border-radius: 15px;
  }
  .btn:hover {
    transform: scale(1.05);
  }
  .btn:active {
    transform: scale(0.95);
  }
}
.databases:hover .databases-tooltip, .rely:hover .rely-tooltip{
  display: block; /* 悬浮时显示悬浮框 */
}
.left {
  width: 70%;
}
.right {
  width: 30%;
  margin-left: 20px;
}
.host {
  display: flex;
  width: 100%;
  height: 100%;
}
.top-title {
  padding: 10px;
  padding-left: 30px;
  position: relative;
}
.head .top-title {
  margin-bottom: 20px;
}
.top-title::before {
  position: absolute;
  content: "";
  height: 30px;
  width: 7px;
  background: #3456e9;
  top: 50%;
  left: 1%;
  transform: translateY(-50%);
  border-radius: 10px;
}
.top-title span {
  font-size: 20px;
}
.flex-container {
  display: flex;
  align-items: center;
  overflow: visible;
  padding-top: 0;
}
.top {
  background: #ffffff;
  border-radius: 20px;
  overflow: visible;
  border: 4px solid #edeef3;
  margin-bottom: 20px;
}
.head {
  background: #ffffff;
  border-radius: 20px;
  overflow: visible;
  margin-bottom: 20px;
  border: 4px solid #edeef3;
}
.bottom {
  background: #ffffff;
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 20px;
  border: 4px solid #edeef3;
}
.el-row {
  margin-bottom: 20px;
  display: flex;
  flex-wrap: wrap; // 允许换行
  &:last-child {
    margin-bottom: 0;
  }
}
.el-col {
  border-radius: 4px;
  flex: 1 1 25%; // 每个子元素占据 25% 的宽度
  max-width: 25%; // 最大宽度为 25%
  margin-bottom: 20px; // 添加底部间距
  @media (max-width: 1200px) {
    flex: 1 1 50%; // 当宽度小于 1200px 时，每个子元素占据 50% 的宽度
    max-width: 50%;
  }
  @media (max-width: 768px) {
    flex: 1 1 100%; // 当宽度小于 768px 时，每个子元素占据 100% 的宽度
    max-width: 100%;
  }
}
.grid-content {
  border-radius: 20px;
  min-height: 36px;
  overflow: visible;
  position: relative; /* 添加相对定位以便悬浮框的绝对定位 */
}
.tooltip {
  display: none; /* 默认隐藏 */
  position: absolute;
  top: -200px; /* 调整位置以确保悬浮框在最上方 */
  left: 70%;
  transform: translateX(-50%);
  background: white;
  box-shadow: 0 0 4px gainsboro;
  padding: 5px 10px;
  border-radius: 5px;
  z-index: 999;
  width: 300px;
  height: 200px;
}
.flex-item:hover .tooltip {
  display: block; /* 悬浮时显示悬浮框 */
}
.row-bg {
  padding: 10px 0;
  background-color: #f9fafc;
}

/* 添加以下媒体查询以实现竖直排列布局 */
@media (max-width: 1250px) {
  .host {
    flex-direction: column;
  }
  .left, .right {
    width: 100%;
    margin-left: 0;
  }
  .el-col {
    flex: 1 1 100%;
    max-width: 100%;
  }
  .top-title::before{
    left: 20px;
  }
  .right{
    padding-top: 50px;
  }
  .bottom{
    height: fit-content;
  }
}
</style>