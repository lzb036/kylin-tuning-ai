<template>
  <div class="main">
    
      <div class="head">
      <el-select v-model="value_folder" placeholder="请选择文件夹">
        <el-option
          v-for="item in options_folder"
          :key="item.value"
          :label="item.label"
          :value="item.value">
        </el-option>
      </el-select>

      <el-select v-model="value_json" placeholder="请选择json文件">
          <el-option
            v-for="item in options_json"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
      </el-select>
    </div>

    <div class="bottom">
      <log-component :info="value"></log-component>
    </div>

  </div>
</template>

<script>
import LogComponent from '../log/LogComponent.vue';
import axios from 'axios'
import path from '../../../public/js/path';
export default {
components: { LogComponent },
data() {
  return {
    options_folder:[],
    options_json:[],
    value_folder:"",
    value_json:"",
    json_data:[],
    value:{},

  };
},
mounted(){
  this.getFolder()
},
watch: {
    value_folder(newFolder) {
        if (newFolder) {
            this.getJson();
            this.value={}
        }
    },
    value_json(newJson){
      if(newJson!==""){
        this.getData()
      }
    }
},
methods: {
  getData(){
    const value = this.json_data.map(obj => obj[this.value_json]).filter(val => val !== undefined)[0];
    this.value=value
  },
  async getFolder(){
    const config = {
              headers: {
                  'token': this.$store.state.token.token,
                  'Content-Type': 'application/json',
              }
          };
          try {
              const response = await axios.get(path.config_path.FOLDERS, config);
              let folders=[...response.data.data]
              folders.forEach(item=>{
                this.options_folder.push({
                  value:item,
                  label:item
                })
              })
              console.log("获取文件夹成功")
          } catch (error) {
              console.log("获取文件夹失败",error)
          }
  },
  async getJson(){
    try {
              const response = await axios.post(path.config_path.JSON_DATA, {
                  data:{
                    path:this.value_folder
                  }
              },{
                  headers:{
                      'Content-Type': 'application/json',
                      'token':this.$store.state.token.token
                  }
              });
              let jsons=response.data.data
              this.options_json=[]
              this.value_json=""
              const array = Object.entries(jsons).map(([key, value]) => {
                    this.options_json.push({
                      value:key,
                      label:key
                    })
                    return { [key]: value };
              });
              this.json_data=[]
              this.json_data=[...array]
              console.log("获取对应文件夹下json文件请求成功")
          } catch (error) {
              console.error('获取对应文件夹下json文件请求失败:', error);
          }
  },

},
};
</script>

<style lang="less" scoped>
.main{
  width: 100%;
  overflow: hidden;
  box-shadow: 0 0 4px gainsboro;
  border-radius: 20px;
}
/* 你可以在这里添加自定义的样式 */
.bottom{
width: 100%;
padding: 10px;
overflow: hidden;
}
.head{
padding: 10px;
display: flex;
gap: 20px;
padding-top: 0;
}
</style>
