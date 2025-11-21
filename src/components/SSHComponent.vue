<template>
    <div class="main">
        <div class="config">
            <div class="demo-input-suffix">
                ip：
                <el-input
                    :value="show_btn ? displayIp : ip"
                    :disabled="show_btn"
                    v-model="ip"
                    class="input">
                </el-input>
            </div>

            <div class="demo-input-suffix">
                端口：
                <el-input
                    :disabled="show_btn"
                    v-model="port"
                    class="input">
                </el-input>
            </div>

            <div class="demo-input-suffix">
                账号：
                <el-input
                    :disabled="show_btn"
                    v-model="username"
                    class="input">
                </el-input>
            </div>

            <div class="demo-input-suffix">
                密码：
                <el-input
                    :value="show_btn ? displayPassword : password"
                    :disabled="show_btn"
                    type="password"
                    v-model="password"
                    class="input"
                    show-password>
                </el-input>
            </div>

            <div class="demo-input-suffix">
                数据库账号：
                <el-input
                    :disabled="show_btn"
                    v-model="db_username"
                    class="input">
                </el-input>
            </div>

            <div class="demo-input-suffix">
                数据库密码：
                <el-input
                    :value="show_btn ? displayDbPassword : db_password"
                    :disabled="show_btn"
                    type="password"
                    v-model="db_password"
                    class="input"
                    show-password>
                </el-input>
            </div>

            <el-button @click="edit" v-if="show_btn" class="btn" type="primary">编辑</el-button>
            <div v-if="!show_btn" class="buttons">
                <el-button @click="save" class="btn" type="success">保存</el-button>
                <el-button @click="cancel" class="btn" type="info">取消</el-button>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios'
import path from '../../public/js/path'
export default {
    data(){
        return{
            ip:"",
            username:"root",
            password:"",
            show_btn:true,
            port:22,
            db_password:"",
            db_username:"",
        }
    },
    mounted(){
        this.getInfo()
    },
    activated(){
        this.getInfo()
    },
    computed: {
        displayIp() {
            return this.ip ? this.ip.replace(/^(.{2}).+(.{2})$/, '$1···$2') : '';
        },
        displayPassword() {
            return this.password ? '········' : '';
        },
        displayDbPassword() {
            return this.db_password ? '········' : '';
        }
    },
    methods:{
        async getInfo(){
            const config = {
                    headers: {
                        'token':this.$store.state.token,
                        'Content-Type': 'application/json', // 根据需要设置其他请求头
                    },
                };
            try {
                const response = await axios.get(path.config_path.GET_CONFIG,config);
                this.ip=response.data.data.SSH_HOSTNAME
                this.username=response.data.data.SSH_USERNAME
                this.password=response.data.data.SSH_PASSWORD
                this.port=response.data.data.SSH_PORT
                this.db_username=response.data.data.DM_USERNAME
                this.db_password=response.data.data.DM_PASSWORD
                this.$store.commit("setConfigInfo",response.data.data)
            } catch (error) {
                console.log("请求失败",error)
            }
        },
        edit() {
            this.show_btn = false;
        },
        async save() {
            // 保存逻辑
            this.show_btn = true;
            try {
                const response = await axios.post(path.config_path.UPDATE_CONFIG, {
                    data:{
                        "SSH_HOSTNAME":this.ip,
                        "SSH_PORT":this.port,
                        "SSH_USERNAME":this.username,
                        "SSH_PASSWORD":this.password,
                        "DM_USERNAME":this.db_username,
                        "DM_PASSWORD":this.db_password
                    }
                },{
                    headers:{
                        'Content-Type': 'application/json',
                        'token':this.$store.state.token
                    }
                });
                console.log("修改配置文件成功",response)
                alert("修改配置文件成功，刷新页面即可进入系统。")
            } catch (error) {
                console.error('修改配置文件请求失败:', error);
            }
        },
        cancel() {
            // 取消逻辑，恢复原值
            this.getInfo();
            this.show_btn = true;
        }
    }
}
</script>

<style scoped>
.buttons{
    display: flex;
    gap: 20px;
    align-items: center;
    justify-content: center;
}
.btn{
    width: 130px;
}
.config{
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding-left: 10px;
    padding-bottom: 10px;
}
.input{
    width: 200px;
}
.main{
    background: white;
    display: flex;
    flex-direction: column;
    gap: 20px;
    border-radius: 20px;
    border: 4px solid #edeef3;
    margin-top: 30px;
    padding: 10px;
}
</style>
