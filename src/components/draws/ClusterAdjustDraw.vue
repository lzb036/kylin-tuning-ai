<template>
    <div class="main">
        <el-drawer
            title="我是标题"
            :visible.sync="left1"
            direction="rtl"
            :with-header="false"
            size="90%">
            <!-- 这里放置你的内容 -->
            <div class="params-view">
                <el-row :gutter="20">
                    <el-col class="col" v-for="(item,index) in allDateArr" :key="index" :span="6">
                        <div v-if="item[0].includes('字节')">
                        <el-statistic
                            group-separator=","
                            :precision="2"
                            :value="item[1]/1024"
                            :title="item[0].replace('字节数','内存量')+'(KB)'"
                        ></el-statistic>
                        </div>
                        <div v-else-if="item[0].includes('时间')">
                        <el-statistic
                            group-separator=","
                            :value="item[1]"
                            :title="item[0]+'(s)'"
                        ></el-statistic>
                        </div>
                        <div v-else>
                        <el-statistic
                            group-separator=","
                            :value="item[1]"
                            :title="item[0]"
                        ></el-statistic>
                        </div>
                    </el-col>
                </el-row>
            </div>
            <se-and-in :perfData="allData"></se-and-in>
            <se-an-re :perfData="allData"></se-an-re>
            <re-and-wr :perfData="allData"></re-and-wr>
        </el-drawer>

        <el-drawer
            title="我是标题"
            :visible.sync="show_result"
            direction="rtl"
            :with-header="false"
            size="60%">
            <result-chart style="margin-top: 20px;" :data="result_data"></result-chart>
        </el-drawer>


        <div class="left" :class="{'hidden': isHidden}">
                <div class="push-box">
                    <img v-show="!isHidden" @click="hideLeft" class="push" src="../../assets/push.png">
                </div>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">训练轮数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="1000" show-input v-model="trainNum" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">有效训练轮数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="1000" show-input v-model="RealtrainNum" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">读写模式：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-radio :disabled="is_start" v-model="mode_rados" label="write">write</el-radio>
                                <el-radio :disabled="is_start" v-model="mode_rados" label="read">read</el-radio>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">顺序：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-radio :disabled="is_start" v-model="keys_rados" label="rand">rand</el-radio>
                                <el-radio :disabled="is_start" v-model="keys_rados" label="req">req</el-radio>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">配置压测参数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <span class="preheat">预热训练时间(分钟)：</span>
                                <el-slider :disabled="is_start" :min="0" :max="30" show-input v-model="preheatTime" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <span class="formal">正式训练时间(分钟)：</span>
                                <el-slider :disabled="is_start" :min="0" :max="30" show-input v-model="formalTime" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div v-show="!isHidden" class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">参数选择：</div>
                            <div class="select">
                                <el-select :disabled="is_start" v-model="value1" multiple placeholder="请选择">
                                    <el-option
                                    v-for="item in options"
                                    :key="item.value"
                                    :label="item.label"
                                    :value="item.value">
                                    </el-option>
                                </el-select>
                            </div>
                            <!--<div class="btns" style="margin-top: 10px;">
                                <el-button @click="getBaseParam" type="warning">基础优化参数</el-button>
                                <el-button @click="getBetterParam" type="warning">进阶优化参数</el-button>
                            </div>-->
                        </div>
                        <div class="button-container">
                            <el-button type="primary" v-if="!is_start" @click="start" :loading="start_ing">启动</el-button>
                            <el-button type="danger" v-if="is_start" @click="stop" :loading="stop_ing">关闭</el-button>
                        </div>
            </div>


        <div class="right" :style="{ width: isHidden ? '100%' : '70%' }" :class="{'full-width': isHidden}">
            <div class="pull-box">
                <img v-show="isHidden" @click="showLeft" class="pull" src="../../assets/pull.png">
                <el-button @click="getResult()" style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" type="primary" icon="el-icon-search">查看调优结果</el-button>
                <el-button @click="drawer=true" style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" type="info" icon="el-icon-document">查看可调参数</el-button>
                <el-button @click="left1=true" style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" type="info" icon="el-icon-data-line">图形化监控</el-button>
            </div>
            <div class="run">
                <run-component :is_start.sync="is_start" v-if="an === 'first'" ref="runComponent"></run-component>
            </div>
        </div>
        <el-drawer
            title="可调参数"
            :visible.sync="drawer"
            direction="ltr"
            :with-header="false"
            size="70%">
            <el-table :data="formattedParams" style="width: 100%">
                <el-table-column v-for="(col, index) in columns" :key="index" :prop="col.prop" :label="col.label" :width="col.width"></el-table-column>
            </el-table>
        </el-drawer>
    </div>
</template>

<script>
    import axios from 'axios';
    //import p from '../../../public/js/p'
    import p from '../../../public/js/p_clu'
    import path from '../../../public/js/path';
    import RunComponent from '../log/RunComponent.vue';

    import SeAndIn from '../../components/chart/SeAndIn.vue'
    import SeAnRe from '../../components/chart/SeAnRe.vue'
    import ReAndWr from '../../components/chart/ReAndWr.vue'
    import ResultChart from '../chart/ResultChart.vue'

    export default {
        components: { RunComponent,SeAndIn,SeAnRe,ReAndWr,ResultChart},
        mounted() {
            this.getInfo();
            this.getFirstParams();
        },
        //每次进入压测页面时，只开启获取数据库调优日志请求
        beforeRouteEnter(to, from, next) {
            next(vm => {
                vm.$refs.runComponent.startInterval()
            });
        },
        //每次路由离开后，停止获取压测信息
        beforeRouteLeave(to, from, next) {
            this.$refs.runComponent.stopInterval()
            next();
        },
        destroyed() {
            this.$refs.runComponent.stopInterval()
        },
        data() {
            return {
                an:"first",
                activeButton: 'run', // 默认选中的按钮
                activeName: 'first',
                trainNum: 0,
                RealtrainNum: 0,
                preheat: 0,
                preheatTime: 0,
                formalTime: 0,
                formal: 0,
                checkAll: false,
                isIndeterminate: true,
                drawer: false,
                reboot: false,
                left: false,
                left1: false,
                columns: [],
                formattedParams: [],
                options: [],
                value1: [],
                paramName: [],
                is_start: false,
                start_ing: false,
                stop_ing: false,
                bestLineLoading: false,
                intervalId: null,
                allData:{},
                allDateArr:[],
                url:"",
                params:{},
                show_result:false,
                result_data:"",
                isHidden: true, // 初始隐藏
                mode_rados:'write',
                keys_rados:'rand'
            };
        },
        created() {
            this.initializeParams();
        },
        computed:{
        },
        watch: {
            left1(newVal) {
                if (newVal) {
                    this.startInterval();
                } else {
                    this.stopInterval();
                }
            },
        },
        methods: {
            hideLeft() {
                this.isHidden = true;
            },
            showLeft() {
                this.isHidden = false;
            },
            async getResult(){
                this.show_result=true
                const config = {
                    headers: {
                        'token': this.$store.state.token.token,
                        'Content-Type': 'application/json', // 根据需要设置其他请求头
                    },
                };
                try {
                    const response = await axios.get(path.database_adjust_path.BOOST_RESULT, config);
                    console.log("获取调优结果成功");
                    this.result_data=response.data.data
                } catch (error) {
                    console.log("获取调优结果失败", error);
                }
            },
            
            startInterval() {
                this.intervalId = setInterval(this.getAllDate, 4000);
            },
            stopInterval() {
                clearInterval(this.intervalId);
                this.intervalId = null;
            },
            async getAllDate() {
                const config = {
                    headers: {
                        'token': this.$store.state.token.token,
                        'Content-Type': 'application/json', // 根据需要设置其他请求头
                    },
                };
                try {
                    const response = await axios.get(path.database_path.GET_DATABASE_STATS, config);
                    console.log("获取可视化参数请求成功");
                    this.allData={...response.data.data}
                    // 将对象转化为数组的方法
                    const objToArray = (obj) => {
                    return Object.entries(obj);
                    };

                    // 使用该方法
                    const result = objToArray(this.allData);
                    this.allDateArr=[...result]
                } catch (error) {
                    console.log("获取可视化参数请求失败", error);
                }
            },
            getBaseParam() {
                let baseParam = ["MEMORY_POOL", "MEMORY_TARGET", "BUFFER"];
                this.value1=[]
                this.value1 = [...new Set([...this.value1, ...baseParam])];
            },
            getBetterParam() {
                let betterParam = ["MEMORY_POOL", "MEMORY_TARGET", "BUFFER", "RECYCLE", "CACHE_POOL_SIZE", "DICT_BUF_SIZE"];
                this.value1=[]
                this.value1 = [...new Set([...this.value1, ...betterParam])];
            },
            async getFirstParams() {
                const config = {
                    headers: {
                        'token': this.$store.state.token.token,
                        'Content-Type': 'application/json', // 根据需要设置其他请求头
                    },
                };
                try {
                    const response = await axios.get(path.database_adjust_path.GET_COMBINED_DATA, config);
                    if (response.data.data || response.data.data !== "" || response.data.data !== undefined) {
                        console.log(response.data.data);
                        this.trainNum = Number(response.data.data.MAX_TRIALS);
                        this.RealtrainNum = Number(response.data.data.MIN_VALID_TRAININGS);
                        this.preheatTime = Number(response.data.data.PREHEAT_TIME);
                        this.formalTime = Number(response.data.data.FORMAL_TIME);
                        this.reboot = Number(response.data.data.RESTART_AFTER_PREHEAT) === 0 ? false : true;
                        /*response.data.data.params.split(',').forEach(item => {
                            this.value1.push(item);
                        });*/
                    }
                    this.$message({
                        message: '初始化配置文件信息成功',
                        type: 'success'
                    });

                } catch (error) {
                    console.log("初始化配置文件信息失败", error);
                    this.$message.error("初始化配置文件信息失败");
                }
            },

            setActiveButton(button) {
                this.activeButton = button;
            },
            initializeParams() {
                const headers = p[0];
                this.columns = headers.map((header, index) => ({
                    label: header,
                    prop: `col${index}`,
                    width: index === headers.length - 1 ? '' : 150 // 调整最后一列的宽度
                }));
                this.formattedParams = p.slice(1).map(row => {
                    const formattedRow = {};
                    row.forEach((cell, index) => {
                        formattedRow[`col${index}`] = cell;
                    });
                    return formattedRow;
                });
            },
            async getInfo() {
                this.setOption()
            },
            setOption() {
                p.forEach((item,index) => {
                    if(index!==0){
                        this.options.push({
                            value: item[0],
                            label: item[0]
                        });
                    }
                });
            },
            async send() {
                try {
                    let real_params = "";
                    this.value1.forEach(item => {
                        real_params += (item + ",");
                    });
                    
                    real_params = real_params.substring(0, real_params.length - 1);
                    console.log(real_params)
                    const response = await axios.post(path.database_adjust_path.PROCESS_PARAMS, {
                        data: {
                            MAX_TRIALS: this.trainNum,
                            MIN_VALID_TRAININGS: this.RealtrainNum,
                            PREHEAT_TIME: this.preheatTime,
                            FORMAL_TIME: this.formalTime,
                            RESTART_AFTER_PREHEAT: this.reboot ? 1 : 0,
                            params: real_params
                        }
                    }, {
                        headers: {
                            'Content-Type': 'application/json',
                            'token': this.$store.state.token.token
                        }
                    });
                    console.log("传递参数请求成功", response);
                } catch (error) {
                    console.error('传递参数请求失败', error);
                }
            },
            async start_stop(option) {
                let name = "";
                this.start_ing = true;
                this.stop_ing = true;
                try {
                    const response = await axios.post(path.database_adjust_path.OPTUNA_CONTROL, {
                        data: {
                            optuna: option
                        }
                    }, {
                        headers: {
                            'Content-Type': 'application/json',
                            'token': this.$store.state.token.token
                        }
                    });
                    console.log("启动请求成功", response);
                    if (option === "start") {
                        this.is_start = true;
                        name = "启动";
                    } else {
                        this.is_start = false;
                        name = "关闭";
                    }
                    this.$message({
                        message: name + '成功',
                        type: 'success'
                    });
                    this.start_ing = false;
                    this.stop_ing = false;
                } catch (error) {
                    console.error('请求失败:', error);
                    this.$message.error(name + "失败");
                }
            },
            start() {
                this.send()
                setTimeout(()=>{
                    this.start_stop("start");
                },200)
            },
            stop() {
                this.start_stop("stop");
            },
        }

    };
</script>

<style scoped>
.run{
    width: 100%;
    height: 100%;
}
.pull-box,.push-box{
    display: flex;
    width: 100%;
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
.params-view{
    margin-bottom: 40px;
}
.col{
    margin-top: 20px;
    margin-bottom: 20px;
}
.down1 {
    position: absolute;
    top: 45%;
    right: 5%;
    width: 50px;
    height: 50px;
    z-index: 888;
}
.ai{
    position: absolute;
    top: 15%;
    right: 5%;
    width: 50px;
    height: 50px;
}
.button-container button {
    width: 60%;
    padding-bottom: 10px;
}
.log {
    margin-top: 10px;
}
.down {
    position: absolute;
    top: 30%;
    right: 5%;
    width: 50px;
    height: 50px;
    z-index: 888;
}
.search {
    margin: 10px;
}
.title {
    font-size: 15px;
    font-weight: bold;
    color: grey;
    margin-bottom: 10px;
}
.main {
    display: flex;
    width: 100%;
    position: relative;
    overflow: hidden;
    height: 100%;
    box-shadow: 0 0 4px gainsboro;
    border-radius: 20px;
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
.block {
    opacity: 1;
    visibility: visible;
    transition: opacity 0.5s ease, visibility 0.5s ease; /* 应用于整个块，包括里面的文字 */
}

.block-hidden {
    opacity: 0;
    visibility: hidden;
}
.full-width {
    width: 90%;
    margin: 0 auto;
}
.tooltip {
    display: flex;
    justify-content: center;
}
.centered-tabs >>> .el-tabs__header {
    display: flex;
    justify-content: center;
}
.box {
    padding-left: 10px;
    width: 100%;
}
.button-container {
    display: flex;
    justify-content: center;
    margin-top: 20px;
    width: 100%;
}
@media screen and (max-width: 1250px) {
    .main {
        flex-direction: column;
    }
    .right, .left {
        width: 100%;
        margin-left: 0;
    }
}
</style>
