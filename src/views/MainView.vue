<template>
    <div class="main" style="background: #f4f4f4; height: 100vh; overflow: hidden;">

        <div class="peizhi" v-if="dialog">
            <s-s-h-component></s-s-h-component>
      </div>
      <div v-if="dialog" class="hide"></div>

        <el-container class="el-container" style="height: 100%; overflow-y: auto;">
            <el-aside width="10%" class="aside" :style="asideStyle">
                <aside-component ref="asideComponent" style="height: 100%;"></aside-component>
            </el-aside>
            <el-main width="90%" class="el-main">
                <i @click="show_menu" class='bx bx-menu menu-btn'></i>
                <div style="width: 100%;height: 100%;">
                    <keep-alive>
                        <router-view></router-view>
                    </keep-alive>
                </div>
            </el-main>
        </el-container>
        <div v-if="isSidebarOpen" class="overlay" @click="hide_menu"></div>
    </div>
</template>

<script>
import AsideComponent from '@/components/AsideComponent.vue';
import SSHComponent from '@/components/SSHComponent.vue';

import axios from 'axios'
export default {
    name: 'MainView',
    data() {
        return {
            isSidebarOpen: false,
            dialog:false,
        };
    },
    methods: {
        async testSSHConnection() {
            const config = {
                headers: {
                'token': this.$store.state.token.token,
                'Content-Type': 'application/json',
                },
            };
            try {
                const response = await axios.get('/api/v1/dept/test-ssh', config);
                if (response.data.status!=="failure") {
                console.log("SSH连接测试成功");
                this.dialog=false
                } else {
                this.dialog=true
                console.log("SSH连接失败");
                }
            } catch (error) {
                this.dialog=true
                console.log("SSH连接测试请求失败");
            }
        },
        show_menu() {
            this.isSidebarOpen = true;
        },
        hide_menu() {
            this.isSidebarOpen = false;
        },
        handleResize() {
            if (window.innerWidth > 768) {
                this.isSidebarOpen = false;
            }
        },
        removeChatBotScript() {
            setTimeout(()=>{
                const container = document.getElementById('fastgpt-chatbot-container');
                if (container) {
                    container.style.display = 'none'; // 隐藏，而不是移除
                }
            },500)
        },
        loadChatBotScript(){

            const existingScript = document.getElementById('chatbot-iframe');
            if (existingScript) {
                const container = document.getElementById('fastgpt-chatbot-container');
                if (container) {
                container.style.display = 'flex';  // 重新显示容器
                }
                return; // 如果脚本已存在，不再重新加载
            }

            // 创建 <script> 元素
            const script = document.createElement("script");
            script.src = "/js/ai.js";
            script.id = "chatbot-iframe";
            script.defer = true;

            // 设置自定义属性
            script.setAttribute("data-bot-src", "http://fastgpt.ubeepic.com:3015/chat/share?shareId=ymnv5rm9szustc88yznreixi");
            script.setAttribute("data-default-open", "true");
            script.setAttribute("data-drag", "true");
            script.setAttribute("data-open-icon", "data:image/svg+xml;base64,PHN2ZyB0PSIxNjkwNTMyNzg1NjY0IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjQxMzIiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj48cGF0aCBkPSJNNTEyIDMyQzI0Ny4wNCAzMiAzMiAyMjQgMzIgNDY0QTQxMC4yNCA0MTAuMjQgMCAwIDAgMTcyLjQ4IDc2OEwxNjAgOTY1LjEyYTI1LjI4IDI1LjI4IDAgMCAwIDM5LjA0IDIyLjRsMTY4LTExMkE1MjguNjQgNTI4LjY0IDAgMCAwIDUxMiA4OTZjMjY0Ljk2IDAgNDgwLTE5MiA0ODAtNDMyUzc3Ni45NiAzMiA1MTIgMzJ6IG0yNDQuOCA0MTZsLTM2MS42IDMwMS43NmExMi40OCAxMi40OCAwIDAgMS0xOS44NC0xMi40OGw1OS4yLTIzMy45MmgtMTYwYTEyLjQ4IDEyLjQ4IDAgMCAxLTcuMzYtMjMuMzZsMzYxLjYtMzAxLjc2YTEyLjQ4IDEyLjQ4IDAgMCAxIDE5Ljg0IDEyLjQ4bC01OS4yIDIzMy45MmgxNjBhMTIuNDggMTIuNDggMCAwIDEgOCAyMi4wOHoiIGZpbGw9IiM0ZTgzZmQiIHAtaWQ9IjQxMzMiPjwvcGF0aD48L3N2Zz4=");
            script.setAttribute("data-close-icon", "data:image/svg+xml;base64,PHN2ZyB0PSIxNjkwNTM1NDQxNTI2IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjYzNjciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj48cGF0aCBkPSJNNTEyIDEwMjRBNTEyIDUxMiAwIDEgMSA1MTIgMGE1MTIgNTEyIDAgMCAxIDAgMTAyNHpNMzA1Ljk1NjU3MSAzNzAuMzk1NDI5TDQ0Ny40ODggNTEyIDMwNS45NTY1NzEgNjUzLjYwNDU3MWE0NS41NjggNDUuNTY4IDAgMSAwIDY0LjQzODg1OCA2NC40Mzg4NThMNTEyIDU3Ni41MTJsMTQxLjYwNDU3MSAxNDEuNTMxNDI5YTQ1LjU2OCA0NS41NjggMCAwIDAgNjQuNDM4ODU4LTY0LjQzODg1OEw1NzYuNTEyIDUxMmwxNDEuNTMxNDI5LTE0MS42MDQ1NzFhNDUuNTY4IDQ1LjU2OCAwIDEgMC02NC40Mzg4NTgtNjQuNDM4ODU4TDUxMiA0NDcuNDg4IDM3MC4zOTU0MjkgMzA1Ljk1NjU3MWE0NS41NjggNDUuNTY4IDAgMCAwLTY0LjQzODg1OCA2NC40Mzg4NTh6IiBmaWxsPSIjNGU4M2ZkIiBwLWlkPSI2MzY4Ij48L3BhdGg+PC9zdmc+");

            // 加载脚本
            script.onload = () => {
            console.log("Chat box loaded");
            };

            // 将脚本插入到 DOM 中
            document.body.appendChild(script);
        },

    },
    beforeRouteEnter(to, from, next) {
        next(vm => {
        if (!to.meta.hideFloatingWindow) {
            vm.loadChatBotScript();
        }else{
            vm.removeChatBotScript();  // 移除或隐藏聊天机器人脚本
        }
        });
    },
    beforeRouteUpdate(to, from, next) {
        if (to.meta.hideFloatingWindow) {
            this.removeChatBotScript();  // 如果 meta 信息中需要隐藏，则移除 script
        } else { 
            this.loadChatBotScript();  // 否则加载 script
        }
        next();
    },
    computed: {
        asideStyle() {
            return this.isSidebarOpen ? 'left: 0;' : 'left: -160px;';
        },
    },
    mounted() {
        window.addEventListener('resize', this.handleResize);

        if (!this.$route.meta.hideFloatingWindow) {
            this.loadChatBotScript();
        }

    },
    beforeDestroy() {
        window.removeEventListener('resize', this.handleResize);
        this.removeChatBotScript();  // 移除脚本防止内存泄漏
    },
    components: {
        AsideComponent,
        SSHComponent,
    },
};
</script>

<style scoped>
.hide{
  position: fixed;
  top: 0;
  left: 0;
  background: black;
  opacity: 0.5;
  width: 100%;
  height: 100%;
  z-index: 88888; /* 确保遮罩层在其他元素之上 */
}
.peizhi{
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 99999;
}
.el-container::-webkit-scrollbar {
    width: 8px; /* Width of the scrollbar */
}

.el-container::-webkit-scrollbar-track {
    background: #f1f1f1; /* Background of the scrollbar track */
}

.el-container::-webkit-scrollbar-thumb {
    background: gainsboro; /* Color of the scrollbar thumb */
    border-radius: 10px; /* Rounded corners for the scrollbar thumb */
}

.el-container::-webkit-scrollbar-thumb:hover {
    background: gainsboro; /* Color of the scrollbar thumb when hovered */
}

.el-main {
    height: 100vh;
}

.el-main .menu-btn {
    display: none;
    font-size: 60px;
    cursor: pointer;
}

.aside {
    transition: left 0.5s ease;
    height: 100%;
    z-index: 888;
    overflow: hidden; /* Hide internal scroll */
}

.overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 887;
    cursor: pointer;
}

@media (max-width: 1200px) {
    .aside {
        width: 100px !important; /* Use !important to override inline styles if necessary */
    }
}

@media (max-width: 768px) {
    .el-main .menu-btn {
        display: flex;
    }
    .aside {
        position: fixed;
        left: -100px;
    }
}
</style>
