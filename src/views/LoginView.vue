

<template>
    <div class="main">
        <trailing-cursor></trailing-cursor>
        <vue-particles
            class="login-bg"
            color="#39AFFD"
            :particleOpacity="0.7"
            :particlesNumber="90"
            shapeType="circle"
            :particleSize="5"
            linesColor="#8DD1FE"
            :linesWidth="1.5"
            :lineLinked="true"
            :lineOpacity="0.5"
            :linesDistance="170"
            :moveSpeed="3"
            :hoverEffect="true"
            hoverMode="grab"
            :clickEffect="true"
            clickMode="push"
            >
    </vue-particles>

        <div class="container">
                <div :style="part1_style" class="part1">
                    <!--登录表单-->
                    <div v-if="show_login" class="login">
                        <input placeholder="用户名" id="login-username" type="text" v-model="username">
                        <input placeholder="密码" id="login-password" type="password" v-model="password">
                        <button @click="login" class="login-submit cursor">登录</button>
                        <div class="info" style="display: flex;flex-direction: column;gap: 5px;">
                            <span style="color: red;font-size: 15px;font-weight: bold;">已自动填充,请点击登录</span>
                            <span style="color: red;font-size: 15px;font-weight: bold;">用户名：admin</span>
                            <span style="color: red;font-size: 15px;font-weight: bold;">密码：123456</span>
                        </div>
                    </div>
                    <!--注册表单-->
                    <div v-if="!show_login" class="register">
                        <input placeholder="用户名" id="register-username" type="text">
                        <input placeholder="邮箱" id="register-email" type="email">
                        <input placeholder="密码" id="register-password" type="password">
                        <button class="register-submit cursor" @click="register">注册</button>
                    </div>
                </div>
                <div :style="part2_style" class="part2">
                    <!--登录按钮-->
                    <button v-if="!show_login" class="to-login cursor" @click="toLogin">前往登录</button>
                    <!--注册按钮-->
                    <button v-if="show_login" class="to-register cursor" @click="toRegister">前往注册</button>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios'
import TrailingCursor from '@/components/cursor/TrailingCursor.vue';
export default {
    name: "LoginView",
    components:{
        TrailingCursor
    },
    data(){
        return{
            show_login: true,
            style1:"transform:translateX(-100%);",
            style2:"transform:translateX(100%);",
            part1_style: "",
            part2_style: "",
            username:"admin",
            password:"123456"
        }
    },
    methods:{
        toLogin(){
            this.show_login = true;
            this.part1_style = "transform:translateX(0);";
            this.part2_style = "transform:translateX(0);";
        },
        toRegister(){
            this.show_login = false;
            this.part1_style = this.style2;
            this.part2_style = this.style1;
        },
        login(){
            this.send()

        },
        async send() {
            try {
                const response = await axios.post('/api/v1/base/access_token', {
                    username:this.username,
                    password:this.password
                },{
                    headers:{
                        'Content-Type': 'application/json'
                    }
                });
                if(response.data.msg==="OK"){
                    //登录成功
                    //登录后保存token到vuex
                    this.$store.commit("setToken", {
                        token:response.data.data.access_token,
                        date:(new Date()).getTime()+(1000*60*60*24)
                    })
                    this.$router.push("/home")
                    this.$message({
                        message: '登录成功',
                        type: 'success'
                    });
                }else{
                    //登录失败
                    this.$message.error("用户名或密码错误")
                }
            } catch (error) {
                console.error('请求失败:', error);
            }
        },
        register(){
            confirm("暂未开放该功能")
        }

    }
}
</script>

<style scoped>
    .login-bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
    }
    .main{
        width: 100%;
        height: 100vh;
        background: url("@/assets/bac.png") center;
        background-size: cover;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .container{
        height: 500px;
        width: 1000px;
        border-radius: 20px;
        box-shadow: 0 0.9rem 1.7rem rgba(0, 0, 0, 0.25),
        0 0.7rem 0.7rem rgba(0, 0, 0, 0.22);
        display: flex;
        /*确保子元素的边框角不会超出父元素，也就是使得两者相同*/
        overflow: hidden;
    }
    .part1{
        background-image: linear-gradient(to top, #cfd9df 0%, #e2ebf0 100%);
        position: relative;
        width: 50%;
        height: 100%;
        left: 0;
        transition: all 0.6s ease-in-out;
    }
    .part2{
        background: url('@/assets/bac.png');
        background-size: cover;
        background-position: center;
        position: relative;
        width: 50%;
        height: 100%;
        right: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        transition: all 0.6s ease-in-out;
    }
    #login-username, #login-password, #register-username, #register-email, #register-password {
        width: 300px;
        font-size: 25px;
        border: none;
        outline: none;
        border-radius: 20px;
        padding-left: 10px;
        color: transparent;
        font-weight: 700;
        background-clip: text;
        background: linear-gradient(to right, #4facfe 0%, #09b3fe 100%);
        -webkit-background-clip: text;
        box-shadow: 0 10px 40px -10px #3282b8;
        caret-color: #6d8298; /* Custom cursor color */
        transition: all 0.3s ease-in-out;
    }

    /* Hover effect */
    #login-username:hover, #login-password:hover, #register-username:hover, #register-email:hover, #register-password:hover {
        box-shadow: 0px 0px 20px #09b3fe, 0px 0px 20px #09b3fe;
        transform: scale(1.05);
    }
    #login-username:focus, #login-password:focus, #register-username:focus, #register-email:focus, #register-password:focus {
        box-shadow: 0px 0px 20px #09b3fe, 0px 0px 20px #09b3fe;
        transform: scale(1.05);
    }
    .login{
        height: 100%;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 50px;
        align-items: center;
    }
    .register{
        height: 100%;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 50px;
        align-items: center;
    }
    .login-submit,.register-submit{
        border: none;
        width: 200px;
        font-size: 30px;
        font-weight: 700;
        border-radius: 20px;
        background: linear-gradient(45deg, rgba(2, 27, 58, 0.5) 0%, rgba(2, 59, 127, 0.5) 100%);
        transition: all 0.3s ease;
        color: white;
        font-weight: 500;
        cursor: pointer;
    }
    /* 悬浮效果 */
    .login-submit:hover,
    .register-submit:hover {
        background: linear-gradient(45deg, rgba(2, 59, 127, 0.7) 0%, rgba(2, 27, 58, 0.7) 100%);
        transform: scale(1.05);
    }

    /* 点击效果 */
    .login-submit:active,
    .register-submit:active {
        transform: scale(0.95);
    }
    .to-login,.to-register{
        border: none;
        width: 250px;
        font-size: 35px;
        font-weight: 700;
        border-radius: 20px;
        background: linear-gradient(45deg, rgba(2, 27, 58, 0.5) 0%, rgba(2, 59, 127, 0.5) 100%);
        transition: all 0.3s ease;
        box-shadow: 0 0 1.5rem rgba(0, 0, 0, 0.25);
        color: white;
        font-weight: 500;
        margin-top: 35%;
        cursor: pointer;
    }
    /* 悬浮效果 */
    .to-login:hover,
    .to-register:hover {
        background: linear-gradient(45deg, rgba(2, 59, 127, 0.7) 0%, rgba(2, 27, 58, 0.7) 100%);
        transform: scale(1.05);
    }

    /* 点击效果 */
    .to-login:active,
    .to-register:active {
        transform: scale(0.95);
    }


</style>