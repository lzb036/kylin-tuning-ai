<template>
  <div class="main">
    <el-button class="get" @click="getData" :loading="isSend" type="primary">Ask Qwen</el-button>
    <VueMarkdown :source="content"></VueMarkdown>
  </div>
</template>

<script>
import axios from 'axios';
import VueMarkdown from 'vue-markdown'
import path from '../../public/js/path';
export default {
  components:{
    VueMarkdown
  },
  data(){
    return{
      isSend:false,
      content:"",
    }
  },
  methods:{
    async getData(){
      this.isSend=true
      const config = {
        headers: {
          'token': this.$store.state.token.token,
          'Content-Type': 'application/json',
        },
      };
      try {
        const response = await axios.get(path.ai_path.AI_INFO, config);
        console.log("获取ai提示信息成功");
        this.isSend=false
        this.content=response.data.data.output.choices[0].message.content
        console.log(this.content)
      } catch (error) {
        console.log("获取ai提示信息失败",error);
      }
    },
  }
}
</script>

<style scoped>
.main{
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px;
}
</style>