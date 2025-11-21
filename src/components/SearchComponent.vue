<template>
    <el-tabs style="height: 100%;overflow: auto;" type="border-card" tab-position="left">
        <el-tab-pane label="依赖">
            <div class="item" v-for="(item, index) in list" :key="index">
                <el-tooltip class="item" effect="dark" :content="item.detail" placement="top">
                    <span class="name">{{ item.name }}</span>
                </el-tooltip>
                <span :style="item.state==='安装' ? 'color:green' : 'color:orange'" class="state" @click="InstallDe(item)">{{ item.state }}</span>
            </div>
        </el-tab-pane>
        <el-tab-pane label="安装日志">安装日志</el-tab-pane>
    </el-tabs>
</template>

<script>
import axios from 'axios';
import path from '../../public/js/path';
export default {
    data() {
        return {
            list: []
        };
    },
    methods: {
        async InstallDe(item) {
            const config = {
                headers: {
                'token':this.$store.state.token.token,
                'Content-Type': 'application/json', // 根据需要设置其他请求头
                },
            };
            try {
                let data=JSON.parse(`${item.name}:install`)
            const response = await axios.post(path.config_path.INSTALL_DEPENDENCIES,{
                data:{
                    data
                }
            },config);
            console.log("安装依赖请求成功",response)
            } catch (error) {
            console.log("安装依赖请求失败",error)
            }
        },
        async getDependency() {
            const config = {
                headers: {
                    'token': this.$store.state.token.token,
                    'Content-Type': 'application/json',
                },
            };
            try {
                const response = await axios.get(path.config_path.DEPENDENCY_CHECK, config);
                console.log("获取依赖信息成功");
                let arr = Object.keys(response.data.data).map(key => [key, response.data.data[key]]);
                arr.forEach(item => {
                    this.list.push({
                        name: item[0],
                        detail: item[1],
                        state: (item[1] === "未安装") ? "安装" : "已安装"
                    });
                });
                console.log(this.list);
            } catch (error) {
                console.log("获取依赖请求失败", error);
            }
        },
    },
    mounted() {
        this.getDependency();
    },
};
</script>

<style scoped>
.item {
    display: flex;
    justify-content: space-between;
    background: whitesmoke;
    padding: 10px;
    margin-top: 10px;
    align-items: center;
}
.state {
    margin-right: 10px;
    cursor: pointer;
}
</style>
