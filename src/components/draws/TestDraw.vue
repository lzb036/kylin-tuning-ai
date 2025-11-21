<template>
    <div class="main">
      <!--火焰图AI提示窗口-->
      <el-drawer
            title="我是标题"
            :visible.sync="ai"
            direction="rtl"
            :with-header="false"
            size="50%">
            <div style="width: 100%;display: flex;justify-content: center">
                <el-button :loading="is_get" @click="getFire" type="primary">Ask Qwen</el-button>
            </div>
            <VueMarkdown :source="fireData"></VueMarkdown>
        
          </el-drawer>

          <!--火焰图窗口-->
          <el-drawer
            title="我是标题"
            :visible.sync="show_fire"
            direction="rtl"
            :with-header="false"
            size="70%">
            
            <div ref="svgContainer" v-if="svgContent" class="fireImg" v-html="svgContent"></div>
            <div v-else-if="svgContent!==''">火焰图加载中...</div>
            <div v-else>无火焰图展示</div>
        
          </el-drawer>


        <div class="left" :class="{'hidden': isHidden}">
          <div class="push-box">
            <img v-show="!isHidden" @click="hideLeft" class="push" src="../../assets/push.png">
          </div>
            <el-tabs v-model="activeName" @tab-click="handleClick" class="centered-tabs" style="width: 100%;">
                <el-tab-pane label="CPU" name="first">
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">数量：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_cpu" :min="0" :max="50000" show-input v-model="prime_cpu" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">线程数量：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_cpu" :min="0" :max="1000" show-input v-model="threads_cpu" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">时间(s)：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_cpu" :min="0" :max="1000" show-input v-model="time_cpu" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                </el-tab-pane>
                <el-tab-pane label="内存" name="second">
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">大小(G)：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_mem" :min="0" :max="10000" show-input v-model="size_mem" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">线程数：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_mem" :min="0" :max="1000" show-input v-model="threads_mem" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">时间(s)：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_mem" :min="0" :max="1000" show-input v-model="time_mem" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                </el-tab-pane>
                <el-tab-pane label="硬盘" name="third">
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">运行作业数：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_disk" :min="0" :max="10000" show-input v-model="num_disk" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">运行时间(s)：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_disk" :min="0" :max="1000" show-input v-model="time_disk" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">文件大小(G)：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_disk" :min="0" :max="1000" show-input v-model="size_disk" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                  <!--<div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">读写比例：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_disk" :min="0" :max="100" show-input v-model="rate_rw" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>-->
                </el-tab-pane>
                <el-tab-pane style="padding-top: 20px;padding-left: 20px;" label="数据库" name="fifth">
                    <el-button @click="rebootTest" type="warning">重启数据库</el-button>
                    <el-button :disabled="isOpen" @click="DmEditor" type="success">修改dm.ini配置文件</el-button>
                    <el-button :disabled="isOpen" @click="PropsEditor" type="success">修改props.dm配置文件</el-button>
                </el-tab-pane>
                <el-tab-pane label="集群rados" name="sixth">
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">读写模式：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                      <el-radio :disabled="is_start_rados" v-model="mode_rados" label="write">write</el-radio>
                      <el-radio :disabled="is_start_rados" v-model="mode_rados" label="read">read</el-radio>
                    </div>
                  </div>
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">顺序：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                      <el-radio :disabled="is_start_rados" v-model="keys_rados" label="rand">rand</el-radio>
                      <el-radio :disabled="is_start_rados" v-model="keys_rados" label="req">req</el-radio>
                    </div>
                  </div>
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">时间(s)：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_rados" :min="0" :max="1000" show-input v-model="time_rados" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                  <div class="box">
                    <div class="title block" :class="{'block-hidden': isHidden}">线程数：</div>
                    <div class="block" :class="{'block-hidden': isHidden}">
                        <el-slider :disabled="is_start_rados" :min="0" :max="1000" show-input v-model="thread_rados" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                    </div>
                  </div>
                </el-tab-pane>
            </el-tabs>
        </div>

      
        <div class="right" :class="{'full-width': isHidden}">
          <div class="pull-box">
            <img v-show="isHidden" @click="showLeft" class="pull" src="../../assets/pull.png">
            <el-button style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" icon="el-icon-document" @click="openTest" type="primary" :loading="isOpen||is_start_cpu||is_start_disk||is_start_mem||is_start_rados" :disabled="isOpen&&is_start_cpu&&is_start_disk&&is_start_mem&&is_start_rados">启动压测</el-button>
            <el-button style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" icon="el-icon-sunny" @click="showFireSvg" type="danger">查看火焰图</el-button>
            <el-button style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" icon="el-icon-document" @click="ai=true" type="success">AI提示火焰图信息</el-button>
          </div>
          <div class="bottom">
                  <keep-alive>
                    <test-component ref="testComponent"></test-component>
                  </keep-alive>
          </div>
        </div>



        <el-drawer :visible.sync="dm_ini" :with-header="false" size="50%">
          <span class="title">dm.ini配置文件参数</span>
          <br>
          <el-button class="submit" type="primary" round @click="submitDm">提交</el-button>
          <div v-for="(value, key) in dm" :key="key" class="dm-param">
            <span>{{ key }}：</span>
            <input type="text" v-model="dm[key]">
          </div>
      </el-drawer>
      
      <el-drawer :visible.sync="props_dm" :with-header="false" size="50%">
          <span class="title">props.dm配置文件参数</span>
          <br>
          <el-button class="submit" type="primary" round @click="submitProps">提交</el-button>
          <div v-for="(value, key) in p" :key="key" class="props-param">
            <span>{{ key }}：</span>
            <input type="text" v-model="p[key]">
          </div>
      </el-drawer>
    </div>
</template>

<script>
import axios from 'axios'
import TestComponent from '../log/TestComponent.vue'
import VueMarkdown from 'vue-markdown'
import path from '../../../public/js/path'
export default {
  components: {
    TestComponent,
    VueMarkdown,
   },
   mounted(){
    this.getSvg()
   },
    name: 'TestDraw',
    data() {
        return {
            dm_ini: false,
            props_dm: false,
            isOpen:false,
            name:"CPU",
            left:false,
            is_start_cpu:false,
            is_start_mem:false,
            is_start_disk:false,
            prime_cpu:2000,
            threads_cpu:4,
            time_cpu:60,
            size_mem:4,
            threads_mem:6,
            time_mem:60,
            num_disk:4,
            time_disk:60,
            size_disk:500,
            rate_rw:75,
            activeName:"first",
            activeName1:"first",
            svgContent:"",
            fireData:"",
            ai:false,
            is_get:false,
            dm:{},
            p:{},
            isHidden: true, // 初始隐藏
            is_start_rados:false,
            show_fire:false,
            mode_rados:'write',
            keys_rados:'rand',
            time_rados:60,
            thread_rados:4,

        }
    },
    methods:{
      showFireSvg(){
        this.getSvg()
        this.show_fire=true
      },
      hideLeft() {
          this.isHidden = true;
      },
      showLeft() {
          this.isHidden = false;
      },
      //获取dm和props两个配置文件的参数
      async getInfo(name) {
        const config = {
          headers: {
            'token': this.$store.state.token.token,
            'Content-Type': 'application/json', // 根据需要设置其他请求头
          },
        };
        try {
          const response = await axios.get('/api/v1/config/' + name, config);
          if (name === "dm-info") {
            this.dm = { ...response.data.data };
          } else {
            this.p = { ...response.data.data };
          }
          console.log("获取配置文件参数成功")
          console.log(this.dm,this.p)
        } catch (error) {
          console.log("获取配置文件参数失败", error);
        }
      },
      DmEditor() {
        setTimeout(() => {
          this.dm_ini = true;
        }, 100);
        this.getInfo("dm-info");
      },
      PropsEditor() {
        setTimeout(() => {
          this.props_dm = true;
        }, 100);
        this.getInfo("props-info");
      },
      //提交dm配置文件修改结果
      async submitDm() {
        try {
                const response = await axios.post(path.config_path.UPDATE_DM, {
                    data:{
                        ...this.dm
                    }
                },{
                    headers:{
                        'Content-Type': 'application/json',
                        'token':this.$store.state.token.token
                    }
                });
                console.log("请求成功",response)
                this.$message({
                    message: '更新成功',
                    type: 'success'
                });
            } catch (error) {
                console.error('请求失败:', error);
                this.$message.error("更新失败")
            }
      },
      //提交props配置文件修改结果
      async submitProps() {
        try {
                const response = await axios.post(path.config_path.UPDATE_PROPS, {
                    data:{
                        ...this.p
                    }
                },{
                    headers:{
                        'Content-Type': 'application/json',
                        'token':this.$store.state.token.token
                    }
                });
                console.log("请求成功",response)
                this.$message({
                    message: '更新成功',
                    type: 'success'
                });
            } catch (error) {
                console.error('请求失败:', error);
                this.$message.error("更新失败")
            }
      },
      //重启数据库
      async rebootTest(){
        const config = {
            headers: {
              'token': this.$store.state.token.token,
              'Content-Type': 'application/json',
            },
          };
          try {
            const response = await axios.get(path.database_path.RESTART_DATABASE, config);
            console.log("数据库重启请求成功", response);
            this.$message({
              message: '数据库重启成功',
              type: 'success'
            });
          } catch (error) {
            console.log("数据库重启请求失败");
            this.$message.error("数据库重启失败");
          }
      },
      //获取ai提示火焰图信息
      async getFire(){
          this.is_get=true
          const config = {
              headers: {
                  'token': this.$store.state.token.token,
                  'Content-Type': 'application/json', // 根据需要设置其他请求头
              },
          };
          try {
              const response = await axios.get(path.ai_path.AI_INFO_FLAME, config);
              this.fireData=response.data.data.output.choices[0].message.content
              console.log("获取ai提示火焰图成功");
              this.$nextTick(() => {
                  this.runSvgScripts();
              });
              this.is_get=false
              
          } catch (error) {
              console.log("获取ai提示火焰图成功", error);
          }
      },
      //获取火焰图
      async getSvg(){
        const config = {
          headers: {
            'token': this.$store.state.token.token,
            'Content-Type': 'application/json',
          },
        };
        try {
          const response = await axios.get(path.benchmark_path.BENCHMARK_SVG, config);
          console.log("获取火焰图成功",response)
          this.svgContent=response.data.data
          this.$nextTick(() => {
            this.runSvgScripts();
          });
        } catch (error) {
          console.log("获取火焰图失败");
        }
      },
      runSvgScripts() {
      const svgContainer = this.$refs.svgContainer;
      const svg = svgContainer.querySelector('svg');
      if (svg) {
        const scripts = svg.querySelectorAll('script');
        scripts.forEach((script) => {
          const newScript = document.createElement('script');
          newScript.type = 'text/javascript';
          newScript.textContent = script.textContent;
          document.body.appendChild(newScript);
          document.body.removeChild(newScript);
        });

        // 手动触发 SVG 的 onload 事件
        const onloadEvent = new Event('load');
        svg.dispatchEvent(onloadEvent);
      }
    },

    //开启集群压测
    async sendTestRados(){
      this.is_start_rados=true

      const config = {
          headers: {
            'token':this.$store.state.token.token,
            'Content-Type': 'application/json', // 根据需要设置其他请求头
          },
      };
      try {
        const response = await axios.post(path.benchmark_path.START_BENCHMARK_RADOS,{
          mode:this.mode_rados,
          keys:this.keys_rados,
          time:this.time_rados,
          threads:this.thread_rados
        },config);
        console.log("集群压测启动成功",response)
        setTimeout(()=>{
          this.$message({
            message: '集群压测结束',
        });
          this.is_start_rados=false
        },this.time_rados*1000)
        this.$message({
            message: '集群压测启动成功',
            type: 'success'
        });
      } catch (error) {
        console.log("集群压测启动失败",error)
        this.$message.error("集群压测启动失败")
      }
    },
    //开启磁盘压测
    async sendTestDisk(){
      this.is_start_disk=true
      const config = {
          headers: {
            'token':this.$store.state.token.token,
            'Content-Type': 'application/json', // 根据需要设置其他请求头
          },
      };
      try {
        const response = await axios.post(path.benchmark_path.START_BENCHMARK_FIO,{
            numjobs:this.num_disk,
            runtime:this.time_disk,
            size:this.size_disk
            //rwmixread:this.rate_rw
        },config);
        setTimeout(()=>{
          this.$message({
            message: '磁盘压测结束',
          });
          this.is_start_disk=false
        },this.time_disk*1000)
        console.log("磁盘压测启动成功",response)
        this.$message({
            message: '磁盘压测启动成功',
            type: 'success'
        });
      } catch (error) {
        console.log("磁盘压测启动失败",error)
        this.$message.error("磁盘压测启动失败")
      }
    },
    //开启内存压测
    async sendTestMEM(){
      this.is_start_mem=true
      const config = {
          headers: {
            'token':this.$store.state.token.token,
            'Content-Type': 'application/json', // 根据需要设置其他请求头
          },
      };
      try {
        const response = await axios.post(path.benchmark_path.BENCHMARK_MEM,{
            size:this.size_mem,
            time:this.time_mem,
            threads:this.threads_mem
        },config);
        setTimeout(()=>{
          this.$message({
            message: '内存压测结束',
          });
          this.is_start_mem=false
        },this.time_mem*1000)
        console.log("内存压测启动成功",response)
        this.$message({
            message: '内存压测启动成功',
            type: 'success'
        });
      } catch (error) {
        console.log("内存压测启动失败",error)
        this.$message.error("内存压测启动失败")
      }
    },
    //CPU压测
    async sendTestCPU(){
      this.is_start_cpu=true
      const config = {
          headers: {
            'token':this.$store.state.token.token,
            'Content-Type': 'application/json', // 根据需要设置其他请求头
          },
      };
      try {
        const response = await axios.post(path.benchmark_path.BENCHMARK_CPU,{
            prime:this.prime_cpu,
            time:this.time_cpu,
            threads:this.threads_cpu
        },config);
        setTimeout(()=>{
          this.$message({
            message: 'CPU压测结束',
          });
          this.is_start_cpu=false
        },this.time_cpu*1000)
        console.log('CPU压测启动成功',response)
        this.$message({
            message: 'CPU压测启动启动成功',
            type: 'success'
        });
      } catch (error) {
        console.log(" CPU压测启动失败",error)
        this.$message.error("CPU压测启动失败")
        this.is_start_cpu=false
      }
    },
    //启动数据库压测
    async sendTestData(){
      this.isOpen=true
      this.getInfo("props-info");
      const runMins=Number(this.p.runMins)
      const config = {
          headers: {
            'token':this.$store.state.token.token,
            'Content-Type': 'application/json', // 根据需要设置其他请求头
          },
      };
      try {
        const response = await axios.get(path.benchmark_path.START_BENCHMARK,config);
        console.log('数据库压测启动成功',response)
        setTimeout(()=>{
          this.$message({
            message: '数据库压测结束'+runMins,
          });
          this.isOpen=false
        },runMins*1000*60)
        this.$message({
            message: '数据库压测启动成功',
            type: 'success'
        });
      } catch (error) {
        console.log("数据库压测启动失败",error)
        this.$message.error("数据库压测启动失败")
      }
    },
      handleClick(tab,event){
        console.log(tab, event, this.activeName);
      },
      handle(command){
        this.name=command
        console.log(command)
      },
      openTest(){
        if(this.activeName==="first"){
          this.sendTestCPU()
        }else if(this.activeName==="second"){
          this.sendTestMEM()
        }else if(this.activeName==="third"){
          this.sendTestDisk()
        }else if(this.activeName==="sixth"){
          this.sendTestRados()
        }else{
          this.sendTestData()
        }
        this.getSvg()
      },
    },

    //每次进入压测页面时，开启获取日志请求
    beforeRouteEnter(to, from, next) {
        next(vm => {
          vm.$refs.testComponent.startInterval()
        });
    },
    //每次路由离开后，停止获取压测信息
    beforeRouteLeave(to, from, next) {
        this.$refs.testComponent.stopInterval()
        next();
    },
    
}
</script>

<style scoped>
.main{
    display: flex;
    width: 100%;
    position: relative;
    height: 100%;
    overflow: hidden;
    border-radius: 20px;
    box-shadow: 0 0 4px gainsboro;
}
.svgContainer {
    width: 100%;
    height: calc(100vh - 20px); /* 这里的20px可以根据具体布局调整 */
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: auto;
}

.fireImg {
    width: 100%;
    height: auto; /* 内部高度让其自适应 */
}

.bottom{
  height: 100vh;
}
.block {
    opacity: 1;
    visibility: visible;
    transition: opacity 0.5s ease, visibility 0.5s ease; /* 应用于整个块，包括里面的文字 */
}

.block-hidden {
    opacity: 0;
    visibility: hidden;
}
.pull-box,.push-box{
    display: flex;
    width: 100%;
    padding: 10px;
    gap: 10px;
}
.push{
    width: 50px;
    height: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-bottom: 20px;
}
.pull{
    width: 50px;
    height: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
}
.pull:hover,.push:hover{
    width: 55px;
    height: 55px;
}
.right {
    width: 70%;
    background: white;
    transition: width 0.5s ease; /* 添加过渡效果 */
    height: 100%;
}
.right.full-width {
    width: 100%; /* 当 left 隐藏时，right 占据 100% 宽度 */
}
.left {
    width: 30%;
    height: 100%;
    background: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom: 10px;
    transition: width 0.5s ease; /* 添加过渡效果 */
}
.left.hidden {
    width: 0; /* 隐藏时将宽度设为0 */
}
.ai{
    position: absolute;
    top: 20%;
    right: 5%;
    width: 50px;
    height: 50px;
    z-index: 999;
}
.el{
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 30px;
}
.test{
  width: 50%;
  margin:  0 auto;
}
.centered-tabs >>> .el-tabs__header {
    display: flex;
    justify-content: center;
}
.full-width {
    width: 90%;
    margin: 0 auto;
}
.box {
    padding-left: 10px;
}
.title {
    font-size: 15px;
    font-weight: bold;
    color: grey;
    margin-bottom: 10px;
}
.search {
    margin: 10px;
}
.down {
    position: absolute;
    top: 30%;
    right: 5%;
    width: 50px;
    height: 50px;
    z-index: 889;
}
.submit {
    margin-left: 10px;
    margin-top: 10px;
  }
  .dm-param,
  .props-param {
    padding: 10px;
  }
  .title {
    font-size: 25px;
    font-weight: bold;
    color: gray;
    margin-left: 10px;
    margin-top: 10px;
    margin-bottom: 20px;
  }
  .dm-param span,
  .props-param span {
    font-size: 15px;
    font-weight: bold;
    color: gray;
  }
  .dm-param input,
  .props-param input {
    border: 2px solid gainsboro;
    border-radius: 15px;
    font-size: 20px;
    outline: none;
    width: 300px;
  }
.top{
    padding: 10px;
}

</style>