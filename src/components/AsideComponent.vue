<template>
  <div class="main">
      <el-menu
          class="el-menu"
          :collapse="isCollapse"
          text-color="black"
          active-text-color="#3456e9"
          :default-active="activeIndex"
      >
          <el-menu-item @click="draw(1)" index="1" class="menu-item">
              <i class="el-icon-house"></i>
              <span slot="title">首页</span>
          </el-menu-item>

          <el-menu-item @click="draw(2)" index="2" class="menu-item">
              <i class="el-icon-coin"></i>
              <span slot="title">压测</span>
          </el-menu-item>

          <el-menu-item @click="draw(9)" index="9" class="menu-item">
              <i class="el-icon-coordinate"></i>
              <span class="title" slot="title">内核调优</span>
          </el-menu-item>

          <el-menu-item @click="draw(3)" index="3" class="menu-item">
              <i class="el-icon-coordinate"></i>
              <span class="title" slot="title">数据库调优</span>
          </el-menu-item>

          <el-menu-item @click="draw(10)" index="10" class="menu-item">
              <i class="el-icon-coordinate"></i>
              <span class="title" slot="title">集群调优</span>
          </el-menu-item>

          <el-menu-item @click="draw(11)" index="11" class="menu-item">
              <i class="el-icon-coordinate"></i>
              <span class="title" slot="title">Nginx调优</span>
          </el-menu-item>

          <el-menu-item @click="draw(8)" index="8" class="menu-item">
              <i class="el-icon-chat-dot-round"></i>
              <span slot="title">麒麟AI</span>
          </el-menu-item>

          <el-menu-item @click="draw(4)" index="4" class="menu-item">
              <i class="el-icon-monitor"></i>
              <span slot="title">麒麟CLI</span>
          </el-menu-item>

          <el-menu-item @click="draw(7)" index="7" class="menu-item">
              <i class="el-icon-data-analysis"></i>
              <span slot="title">结果</span>
          </el-menu-item>

          <el-menu-item @click="draw(5)" index="5" class="menu-item">
            <i class="el-icon-view"></i>           
            <span slot="title">监控</span>
          </el-menu-item>

          <el-menu-item @click="draw(6)" index="6" class="menu-item">
              <i class="el-icon-tickets"></i>
              <span slot="title">日志</span>
          </el-menu-item>
      </el-menu>
  </div>
</template>

<script>

export default {
  name: 'AsideComponent',
  data() {
      return {
          isCollapse: false,
          activeIndex:JSON.parse((localStorage.getItem('index'))) ? JSON.parse((localStorage.getItem('index'))).index : '1',
          index_path: [
              { index: 1, path: '/home' },
              { index: 2, path: '/test' },
              { index: 3, path: '/adjust' },
              { index: 4, path: '/setting' },
              { index: 5, path: '/monitor'},
              { index: 6, path: '/log'},
              {index:7,path:'/result'},
              {index:8,path:'/ai'},
              {index:9,path:'/inner'},
              {index:10,path:'/cluster'},
              {index:11,path:'/nginx'}
          ]
      };
  },
  mounted(){
    const index= localStorage.getItem('index') ?  Number(JSON.parse((localStorage.getItem('index'))).index) : 1
    if(this.$route.path!==this.index_path[index-1].path){
        this.$router.push(this.index_path[index-1].path);
    }
  },
  methods: {
      draw(index) {
          this.index_path.forEach(item => {
              if (item.index === index && item.path !== this.$route.path) {
                localStorage.setItem('index',JSON.stringify({
                  index:item.index+'',
                  date:(new Date()).getTime()+(1000*60*60*24)
                }))
                this.$router.push(item.path);
              }
          });
      },

  },
  beforeDestroy(){
    
  },
};
</script>

<style scoped>
  .span{
    font-family: '华文彩云';
    font-size: 23px;
    font-weight: 900;
    
  }
  .el-menu {
    gap: 25px;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    background-color: #e5eafc; /* 侧边栏的背景颜色 */
  }
  
  .menu-item {
    font-family: '楷体';
    font-size: 20px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    max-width: 200px; /* 设置选项的最大宽度 */
    width: 90%; /* 设置选项的宽度为侧边栏宽度的90% */
    padding: 10px 20px;
    transition: background-color 0.3s, border-color 0.3s, color 0.3s; /* 添加颜色过渡效果 */
    border: 2px solid transparent;
    background-color: #f0f3fe; /* 设置未选中项的背景颜色 */
    border-radius: 10px;
    position: relative; /* 为伪元素定位做准备 */
  }
  
  .menu-item:hover span {
    color: #3456e9; /* 设置悬浮时的文字颜色 */
  }
  
  .menu-item:hover i {
    color: #3456e9; /* 设置悬浮时的图标颜色 */
  }
  
  .menu-item.is-active {
    border-color: #3456e9;
    background-color: #ffffff; /* 设置选中项的背景颜色 */
    color: #3456e9; /* 设置选中项的文字颜色 */
  }
  
  .menu-item.is-active i {
    color: #3456e9; /* 设置选中项的图标颜色 */
  }
  
  .menu-item.is-active::before {
    content: "";
    position: absolute;
    left: 7%;
    top: 50%;
    width: 6px;
    height: 22px;
    background-color: #3456e9; /* 设置选中项的标志颜色 */
    border-radius: 2px; /* 可选，圆角 */
    transform: translateY(-50%); /* 垂直居中 */
  }
  
  .menu-item i {
    font-size: 25px;
    transition: color 0.3s; /* 添加图标颜色过渡效果 */
  }
  
  .menu-item .el-icon-house,
  .menu-item .el-icon-data-line,
  .menu-item .el-icon-coordinate,
  .menu-item .el-icon-setting {
    margin-right: 8px;
  }
  
  @media (max-width: 1200px) {
    .menu-item span {
      display: none;
    }
    .menu-item i {
      font-size: 35px;
    }
  }
</style>


