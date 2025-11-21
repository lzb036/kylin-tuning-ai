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
            <el-tabs v-model="activeName" class="centered-tabs" style="width: 100%;">
                <el-tab-pane label="CPU" name="cpu">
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
                            <div class="title block" :class="{'block-hidden': isHidden}">压力：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="100000" show-input v-model="prime" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">线程数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="10000" show-input v-model="threads" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">配置压测参数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <span class="preheat">预热训练时间(秒)：</span>
                                <el-slider :disabled="is_start" :min="0" :max="3600" show-input v-model="preheatTime" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <span class="formal">正式训练时间(秒)：</span>
                                <el-slider :disabled="is_start" :min="0" :max="3600" show-input v-model="formalTime" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                            <!--<div class="box" style="padding-left: 0;margin-top: 10px;">
                                <span class="reboot">是否预热后重启：</span>
                                <el-switch
                                    v-model="reboot"
                                    active-color="#13ce66"
                                    inactive-color="#e4e7ed"
                                    :disabled="is_start">
                                </el-switch>
                            </div>-->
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
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="内存" name="mem">
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">训练轮数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="1000" show-input v-model="trainNum_mem" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">有效训练轮数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="1000" show-input v-model="RealtrainNum_mem" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">大小(G)：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="100" show-input v-model="size_mem" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">线程数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="10000" show-input v-model="threads_mem" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">配置压测参数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <span class="preheat">预热训练时间(秒)：</span>
                                <el-slider :disabled="is_start" :min="0" :max="3600" show-input v-model="preheatTime_mem" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <span class="formal">正式训练时间(秒)：</span>
                                <el-slider :disabled="is_start" :min="0" :max="3600" show-input v-model="formalTime_mem" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                            <div class="box" style="padding-left: 0;margin-top: 10px;">
                                <span class="reboot">是否预热后重启：</span>
                                <el-switch
                                    v-model="reboot_mem"
                                    active-color="#13ce66"
                                    inactive-color="#e4e7ed"
                                    :disabled="is_start">
                                </el-switch>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div v-show="!isHidden" class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">参数选择：</div>
                            <div class="select">
                                <el-select :disabled="is_start" v-model="value_mem" multiple placeholder="请选择">
                                    <el-option
                                    v-for="item in options_mem"
                                    :key="item.value"
                                    :label="item.label"
                                    :value="item.value">
                                    </el-option>
                                </el-select>
                            </div>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="磁盘" name="fio">
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">训练轮数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="1000" show-input v-model="trainNum_fio" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">有效训练轮数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="1000" show-input v-model="RealtrainNum_fio" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">运行作业数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="1000" show-input v-model="num_fio" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">文件大小(G)：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <el-slider :disabled="is_start" :min="0" :max="1000" show-input v-model="size_fio" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                        </div>
                        <el-divider></el-divider>
                        <div class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">配置压测参数：</div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <span class="preheat">预热训练时间(秒)：</span>
                                <el-slider :disabled="is_start" :min="0" :max="3600" show-input v-model="preheatTime_fio" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                            <div class="block" :class="{'block-hidden': isHidden}">
                                <span class="formal">正式训练时间(秒)：</span>
                                <el-slider :disabled="is_start" :min="0" :max="3600" show-input v-model="formalTime_fio" class="full-width" show-tooltip :tooltip-class="'tooltip'"></el-slider>
                            </div>
                            <!--<div class="box" style="padding-left: 0;margin-top: 10px;">
                                <span class="reboot">是否预热后重启：</span>
                                <el-switch
                                    v-model="reboot_fio"
                                    active-color="#13ce66"
                                    inactive-color="#e4e7ed"
                                    :disabled="is_start">
                                </el-switch>
                            </div>-->
                        </div>
                        <el-divider></el-divider>
                        <div v-show="!isHidden" class="box">
                            <div class="title block" :class="{'block-hidden': isHidden}">参数选择：</div>
                            <div class="select">
                                <el-select :disabled="is_start" v-model="value_fio" multiple placeholder="请选择">
                                    <el-option
                                    v-for="item in options_fio"
                                    :key="item.value"
                                    :label="item.label"
                                    :value="item.value">
                                    </el-option>
                                </el-select>
                            </div>
                        </div>
                    </el-tab-pane>
                </el-tabs>
            </div>

        <div class="right" :style="{ width: isHidden ? '100%' : '70%' }" :class="{'full-width': isHidden}">
            <div class="pull-box">
                <img v-show="isHidden" @click="showLeft" class="pull" src="../../assets/pull.png">
                <el-button type="primary" v-if="!is_start" @click="start" style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" :loading="start_ing">启动</el-button>
                <el-button type="danger" v-if="is_start" @click="stop" style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" :loading="stop_ing">关闭</el-button>
                <el-button @click="getResult()" style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" type="primary" icon="el-icon-search">查看调优结果</el-button>
                <el-button @click="drawer=true" style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" type="info" icon="el-icon-document">查看可调参数</el-button>
                <el-button @click="left1=true" style="margin-bottom: 10px;font-size: 20px;font-weight: 700;" type="info" icon="el-icon-data-line">图形化监控</el-button>
            </div>
            <div class="run">
                <inner-component :is_start.sync="is_start" ref="runComponent"></inner-component>
            </div>
        </div>
        <el-drawer
            title="可调参数"
            :visible.sync="drawer"
            direction="ltr"
            :with-header="false"
            size="70%">
            <el-table v-show="activeName=='cpu'" :data="formattedParams" style="width: 100%">
                <el-table-column v-for="(col, index) in columns" :key="index" :prop="col.prop" :label="col.label" :width="col.width"></el-table-column>
            </el-table>
            <el-table v-show="activeName=='mem'" :data="formattedParams_mem" style="width: 100%">
                <el-table-column v-for="(col, index) in columns_mem" :key="index" :prop="col.prop" :label="col.label" :width="col.width"></el-table-column>
            </el-table>
            <el-table v-show="activeName=='fio'" :data="formattedParams_fio" style="width: 100%">
                <el-table-column v-for="(col, index) in columns_fio" :key="index" :prop="col.prop" :label="col.label" :width="col.width"></el-table-column>
            </el-table>
        </el-drawer>
    </div>
</template>

<script>
    import axios from 'axios';
    import p from '../../../public/js/p_inner_cpu'
    import p_mem from '../../../public/js/p_inner_mem'
    import p_fio from '../../../public/js/p_inner_fio';
    import path from '../../../public/js/path';
    import InnerComponent from '../log/InnerComponent.vue';

    import SeAndIn from '../../components/chart/SeAndIn.vue'
    import SeAnRe from '../../components/chart/SeAnRe.vue'
    import ReAndWr from '../../components/chart/ReAndWr.vue'
    import ResultChart from '../chart/ResultChart.vue'

    export default {
        components: {SeAndIn,SeAnRe,ReAndWr,ResultChart, InnerComponent},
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
                activeButton: 'run', // 默认选中的按钮
                activeName: 'cpu',
                trainNum: 0,
                trainNum_mem:0,
                trainNum_fio:0,
                RealtrainNum: 0,
                RealtrainNum_mem:0,
                RealtrainNum_fio:0,
                preheatTime: 0,
                preheatTime_mem:0,
                preheatTime_fio:0,
                formalTime: 0,
                formalTime_mem:0,
                formalTime_fio:0,
                prime:0,
                threads:0,
                size_mem:0,
                threads_mem:0,
                num_fio:0,
                size_fio:0,
                checkAll: false,
                rate_rw:0,
                isIndeterminate: true,
                drawer: false,
                reboot: false,
                reboot_mem:false,
                reboot_fio:false,
                left1: false,
                columns: [],
                columns_mem:[],
                columns_fio:[],
                formattedParams: [],
                formattedParams_mem:[],
                formattedParams_fio:[],
                options: [],
                options_mem:[],
                options_fio:[],
                value1: [],
                value_mem:[],
                value_fio:[],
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
            };
        },
        created() {
            this.initializeParams();
            this.initializeParams_mem();
            this.initializeParams_fio();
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
                    console.log("获取调优结果对比图成功");
                    this.result_data=response.data.data
                } catch (error) {
                    console.log("获取调优结果对比图失败", error);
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
                    const response = await axios.get(path.database_path.DB_STATUS, config);
                    console.log("获取监控可视化参数请求成功");
                    this.allData={...response.data.data}
                    // 将对象转化为数组的方法
                    const objToArray = (obj) => {
                    return Object.entries(obj);
                    };

                    // 使用该方法
                    const result = objToArray(this.allData);
                    this.allDateArr=[...result]
                } catch (error) {
                    console.log("获取监控可视化参数请求失败", error);
                }
            },
            async getFirstParams() {
                const config = {
                    headers: {
                        'token': this.$store.state.token.token,
                        'Content-Type': 'application/json', // 根据需要设置其他请求头
                    },
                };
                try {
                    const response = await axios.get(path.kernel_tune_path.GET_COMBINED_DATA_KERNEL, config);
                    if (response.data.data || response.data.data !== "" || response.data.data !== undefined) {
                        this.trainNum = Number(response.data.data.MAX_TRIALS);
                        this.trainNum_mem=this.trainNum
                        this.trainNum_fio=this.trainNum
                        this.RealtrainNum = Number(response.data.data.MIN_VALID_TRAININGS);
                        this.RealtrainNum_mem=this.RealtrainNum
                        this.RealtrainNum_fio=this.RealtrainNum
                        this.preheatTime = Number(response.data.data.PREHEAT_TIME);
                        this.preheatTime_mem=this.preheatTime
                        this.preheatTime_fio=this.preheatTime
                        this.formalTime = Number(response.data.data.FORMAL_TIME);
                        this.formalTime_mem=this.formalTime
                        this.formalTime_fio=this.formalTime
                        //this.reboot = Number(response.data.data.RESTART_AFTER_PREHEAT) === 0 ? false : true;
                        response.data.data.params.split(',').forEach(item => {
                            this.value_mem.push(item);
                        });
                        this.prime=Number(response.data.data.prime);
                        this.threads=Number(response.data.data.threads)
                        this.threads_mem=this.threads
                        this.size_mem=Number(response.data.data.size)
                        this.size_fio=this.size_mem
                    }
                    this.$message({
                        message: '初始化参数成功',
                        type: 'success'
                    });

                } catch (error) {
                    console.log("初始化参数失败", error);
                    this.$message.error("初始化参数失败");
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
            initializeParams_mem() {
                const headers = p_mem[0];
                this.columns_mem = headers.map((header, index) => ({
                    label: header,
                    prop: `col${index}`,
                    width: index === headers.length - 1 ? '' : 150 // 调整最后一列的宽度
                }));
                this.formattedParams_mem = p_mem.slice(1).map(row => {
                    const formattedRow = {};
                    row.forEach((cell, index) => {
                        formattedRow[`col${index}`] = cell;
                    });
                    return formattedRow;
                });
            },
            initializeParams_fio() {
                const headers = p_fio[0];
                this.columns_fio = headers.map((header, index) => ({
                    label: header,
                    prop: `col${index}`,
                    width: index === headers.length - 1 ? '' : 150 // 调整最后一列的宽度
                }));
                this.formattedParams_fio = p_fio.slice(1).map(row => {
                    const formattedRow = {};
                    row.forEach((cell, index) => {
                        formattedRow[`col${index}`] = cell;
                    });
                    return formattedRow;
                });
            },
            async getInfo() {
                this.setOption()
                this.setOption_mem()
                this.setOption_fio()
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
            setOption_mem() {
                p_mem.forEach((item,index) => {
                    if(index!==0){
                        this.options_mem.push({
                            value: item[0],
                            label: item[0]
                        });
                    }
                });
            },
            setOption_fio(){
                p_fio.forEach((item,index) => {
                    if(index!==0){
                        this.options_fio.push({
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
                    const response = await axios.post(path.kernel_tune_path.PROCESS_PARAMS_KERNEL, {
                        data: {
                            MAX_TRIALS: this.trainNum,
                            MIN_VALID_TRAININGS: this.RealtrainNum,
                            PREHEAT_TIME: this.preheatTime,
                            FORMAL_TIME: this.formalTime,
                            params: real_params,
                            prime:this.prime,
                            threads:this.threads
                        }
                    }, {
                        headers: {
                            'Content-Type': 'application/json',
                            'token': this.$store.state.token.token
                        }
                    });
                    console.log("传递并处理参数成功", response);
                } catch (error) {
                    console.error('传递并处理参数失败', error);
                }
            },
            async send_mem(){
                try {
                    let real_params = "";
                    this.value_mem.forEach(item => {
                        real_params += (item + ",");
                    });
                    
                    real_params = real_params.substring(0, real_params.length - 1);
                    console.log(real_params)
                    const response = await axios.post(path.kernel_tune_path.PROCESS_PARAMS_KERNEL, {
                        data: {
                            MAX_TRIALS: this.trainNum_mem,
                            MIN_VALID_TRAININGS: this.RealtrainNum_mem,
                            PREHEAT_TIME: this.preheatTime_mem,
                            FORMAL_TIME: this.formalTime_mem,
                            params: real_params,
                            prime:this.size_mem,
                            threads:this.threads_mem
                        }
                    }, {
                        headers: {
                            'Content-Type': 'application/json',
                            'token': this.$store.state.token.token
                        }
                    });
                    console.log("传递并处理参数成功", response);
                } catch (error) {
                    console.error('传递并处理参数失败', error);
                }
            },
            async send_fio(){
                try {
                    let real_params = "";
                    this.value_fio.forEach(item => {
                        real_params += (item + ",");
                    });
                    
                    real_params = real_params.substring(0, real_params.length - 1);
                    console.log(real_params)
                    const response = await axios.post(path.kernel_tune_path.PROCESS_PARAMS_KERNEL, {
                        data: {
                            MAX_TRIALS: this.trainNum_fio,
                            MIN_VALID_TRAININGS: this.RealtrainNum_fio,
                            PREHEAT_TIME: this.preheatTime_fio,
                            FORMAL_TIME: this.formalTime_fio,
                            params: real_params,
                            numjobs:this.num_fio,
                            size:this.size_fio
                        }
                    }, {
                        headers: {
                            'Content-Type': 'application/json',
                            'token': this.$store.state.token.token
                        }
                    });
                    console.log("传递并处理参数成功", response);
                } catch (error) {
                    console.error('传递并处理参数失败', error);
                }
            },
            async start_stop(option) {
                let name = "";
                this.start_ing = true;
                this.stop_ing = true;
                try {
                    const response = await axios.post(path.kernel_tune_path.OPTUNA_CONTROL_KERNEL, {
                        data: {
                            optuna: option,
                            mode:this.activeName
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
                if(this.activeName=='cpu'){
                    this.send()
                }else if(this.activeName=='mem'){
                    this.send_mem()
                }else{
                    this.send_fio()
                }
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
