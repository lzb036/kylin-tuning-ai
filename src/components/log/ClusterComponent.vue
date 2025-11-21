<template>
    <div class="main">
        <div v-if="isContentReady" class="code-container" ref="codeContainer">
            <div v-for="(line, index) in processedData" :key="index" class="line-item">
                <span class="line-number">{{ line.number }}</span>
                <span class="code-content">{{ line.content }}</span>
            </div>
        </div>
        <div v-else class="loading-container">
            正在加载...
        </div>
    </div>
</template>

<script>
import axios from 'axios';
import path from '../../../public/js/path'

export default {
    data() {
        return {
            dataList: [],
            processedData: [],
            isLoading: false,
            isContentReady: false,
            interval: null,
            cancelTokenSource: [],  // 用于保存所有取消请求的标记
            previousDataListLength: 0,  // 记录上一次内容的长度
            
        };
    },
    props:{
        is_start:{
            type:Boolean,
            required:true
        }
    },
    beforeDestroy() {
        this.stopInterval()
    },
    created() {
        document.addEventListener('visibilitychange', this.handleVisibilityChange);
    },
    mounted() {
        window.addEventListener('resize', this.processData);
        this.$nextTick(this.processData);
        this.getIsStart()
    },
    methods: {
    async getIsStart() {
            const config = {
                headers: {
                    'token': this.$store.state.token.token,
                    'Content-Type': 'application/json', // 根据需要设置其他请求头
                },
            };
            try {
                const response = await axios.get(path.database_adjust_path.OPTUNA_CURRENT_TASK, config);
                if(response.data.msg=='OK'){
                    console.log('数据库调优正在运行')
                    this.updateModelValue(true)
                }else{
                    console.log('数据库调优没有运行')
                    this.updateModelValue(false)
                }
            } catch (error) {
                console.log("获取数据库调优状态失败", error);
            }
        },
        updateModelValue(value) {
            this.$emit('update:is_start', value); // 触发 'update:modelValue' 事件
        },
        async getLog() {

            const source = axios.CancelToken.source();  // 生成新的CancelToken
            this.cancelTokenSource.push(source)

            this.isLoading = true;
            const config = {
                headers: {
                    'token': this.$store.state.token.token,
                    'Content-Type': 'application/json',
                },
                cancelToken: source.token,
            };
            try {
                const response = await axios.get(path.database_adjust_path.READ_LOG, config);
                console.log("获取数据库调优日志成功", response);
                let arr = response.data.data.split("\n");
                // 检查是否有新增内容
                if (arr.length !== this.dataList.length) {
                    this.previousDataListLength = this.dataList.length;
                    this.dataList = [...arr];
                    this.$nextTick(() => {
                        this.processData();
                        this.isContentReady = true;
                        this.scrollToBottom();  // 新内容出现时滚动到底部
                    });
                }
                this.isLoading = false;
            } catch (error) {
                if (axios.isCancel(error)) {
                        console.log('获取数据库调优日志信息请求终止');
                } else {
                    console.log('获取数据库调优日志信息请求失败');
                }
                this.isLoading = false;
            }
            this.getIsStart()
        },
        //终止所有的已经发出的请求
        cancelAllRequests() {
            // 遍历取消所有未完成的请求
            this.cancelTokenSource.forEach(cancelToken => {
                cancelToken.cancel();
            });
            // 清空取消标记数组
            this.cancelTokenSources = [];
        },
        startInterval() {
            if (!this.interval) {
                this.getLog();
                this.interval = setInterval(this.getLog, 3000);
            }
        },
        stopInterval() {
            if (this.interval) {
                this.cancelAllRequests()
                clearInterval(this.interval);
                this.interval = null;
            }
        },
        handleVisibilityChange() {
            if (document.hidden) {
                this.stopInterval();
            } else {
                this.startInterval();
            }
        },
        processData() {

            if (!this.$refs.codeContainer || this.$refs.codeContainer.clientWidth === 0) {
                // 如果无法获取宽度，尝试延迟处理
                setTimeout(this.processData, 100);
                return;
            }

            if (!this.$refs.codeContainer) {
                console.warn('codeContainer ref is not available');
                return;
            }

            const containerWidth = this.$refs.codeContainer.clientWidth;
            const charWidth = this.getCharWidth();
            const maxCharsPerLine = Math.max(Math.floor(containerWidth / charWidth), 1);

            let processedData = [];
            let lineNumber = 1;

            this.dataList.forEach(item => {
                while (item.length > maxCharsPerLine) {
                    processedData.push({
                        number: lineNumber++,
                        content: item.slice(0, maxCharsPerLine)
                    });
                    item = item.slice(maxCharsPerLine);
                }
                processedData.push({
                    number: lineNumber++,
                    content: item
                });
            });

            this.processedData = processedData;

            // 强制刷新组件
            this.$forceUpdate()
            this.scrollToBottom(); // 每次处理数据完成后滚动到底部
        },
        getCharWidth() {
            const testSpan = document.createElement('span');
            testSpan.style.fontFamily = 'Fira Code, monospace';
            testSpan.style.fontSize = '16px';
            testSpan.style.visibility = 'hidden';
            testSpan.innerText = 'a';
            document.body.appendChild(testSpan);
            const charWidth = testSpan.getBoundingClientRect().width;
            document.body.removeChild(testSpan);
            return charWidth;
        },
        //滚动到最底部
        scrollToBottom() {
            this.$nextTick(() => {
                if (this.$refs.codeContainer) {
                    this.$refs.codeContainer.scrollTop = this.$refs.codeContainer.scrollHeight;
                }
            });
        },
    },
};
</script>

<style scoped>
.main {
    width: 100%;
    font-family: 'Fira Code', monospace;
    display: flex;
    flex-direction: column;
    height: 100vh;
}

.code-container {
    background: #1e1e1e;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    width: 100%;
    height: 100%;
    color: white;
    box-sizing: border-box;
    overflow-y: auto;
    font-size: 20px;
}

.code-container::-webkit-scrollbar {
    width: 10px;
}

.code-container::-webkit-scrollbar-track {
    background: #2e2e2e;
    border-radius: 8px;
}

.code-container::-webkit-scrollbar-thumb {
    background-color: #888;
    border-radius: 8px;
    border: 2px solid #2e2e2e;
}

.code-container::-webkit-scrollbar-thumb:hover {
    background: #555;
}

.line-item {
    display: flex;
    align-items: flex-start;
    padding: 5px 0;
    border-bottom: 1px solid #444;
    white-space: pre-wrap;
}

.line-item:last-child {
    border-bottom: none;
}

.line-number {
    width: 40px;
    text-align: right;
    margin-right: 10px;
    color: #888;
    user-select: none;
    flex-shrink: 0;
}

.code-content {
    flex: 1;
    word-break: break-word;
}

.loading-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    color: white;
    font-size: 20px;
}
</style>
