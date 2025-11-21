<template>
    <div class="main">
      <div class="top-title">
        <span>当前服务器场景</span>
      </div>
      <div class="state">
        <span>当前负载情况：</span>
        <span :style="getState.color">{{ getState.name }}</span>
      </div>
      <el-tabs v-model="activeName" class="centered-tabs">
          <el-tab-pane label="CPU占用top5" name="first">
              <el-table
                      :data="tableData1"
                      style="width: 100%">
                      <el-table-column
                          prop="进程名称"
                          label="进程名称"
                          width="150">
                      </el-table-column>
                      <el-table-column
                          prop="CPU使用百分比"
                          label="使用百分比"
                          width="100">
                      </el-table-column>
                      <el-table-column
                          prop="进程id"
                          label="进程id"
                          cell-class-name="operator-cell">
                      </el-table-column>
                  </el-table>
          </el-tab-pane>
          <el-tab-pane label="内存占用top5" name="second">
              <el-table
                      :data="tableData2"
                      style="width: 100%">
                      <el-table-column
                          prop="进程名称"
                          label="进程名称"
                          width="150">
                      </el-table-column>
                      <el-table-column
                          prop="内存使用百分比"
                          label="使用百分比"
                          width="100">
                      </el-table-column>
                      <el-table-column
                          prop="进程id"
                          label="进程id"
                          cell-class-name="operator-cell">
                      </el-table-column>
                  </el-table>
          </el-tab-pane>
      </el-tabs>
    </div>
  </template>
  
  <script>
  export default {
    computed:{
        getState(){
            let a=this.obj.逻辑核心数*0.15
            let b=this.obj.逻辑核心数*0.5
            let c=this.obj.逻辑核心数
            if(this.obj['15分钟负载']<=a){
                return {
                    name:"低负载",
                    color:"color:gray"
                }
            }else if(this.obj['15分钟负载']<=b){
                return {
                    name:"中等负载",
                    color:"color:green"
                }
            }else if(this.obj['15分钟负载']<=c){
                return {
                    name:"高负载",
                    color:"color:orange"
                }
            }else{
                return {
                    name:"超负载",
                    color:"color:red"
                }
            }
            
        }
    },
      props:{
          obj:{
              type:Object
          }
      },
      data(){
          return{
              activeName:"first",
              tableData1:[],
              tableData2:[],
          }
      },
      watch:{
          obj(newValue){
              this.tableData1=[]
              this.tableData2=[]
              newValue.CPU占用Top5进程.forEach(item=>{
                  this.tableData1.push({
                      进程名称:item.进程名称,
                      CPU使用百分比:item.CPU使用百分比,
                      进程id:item.进程ID
                  })
              })
              newValue.内存占用Top5进程.forEach(item=>{
                  this.tableData2.push({
                      进程名称:item.进程名称,
                      内存使用百分比:item.内存使用率,
                      进程id:item.进程ID
                  })
              })
  
          }
      }
  }
  </script>
  
  <style scoped lang="less">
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
    padding: 10px;
    margin-top: 20px;
  }
  .centered-tabs .el-tabs__nav-wrap {
    justify-content: center;
  }
  .centered-tabs .el-tabs__nav {
    display: flex;
    justify-content: center;
    width: 100%;
  }
  </style>
  