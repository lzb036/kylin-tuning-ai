<template>
    <div class="main">
        <div class="code-container" ref="codeContainer">
            <div v-for="(line, index) in processedData" :key="index" class="line-item">
                <span class="line-number">{{ line.number }}</span>
                <span class="code-content">{{ line.content }}</span>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            dataList: ["暂无错误信息"],
            processedData: []
        };
    },
    mounted() {
        this.processData();
        window.addEventListener('resize', this.processData);
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.processData);
    },
    methods: {
        processData() {
            const containerWidth = this.$refs.codeContainer.clientWidth;
            const charWidth = this.getCharWidth();
            const maxCharsPerLine = Math.floor(containerWidth / charWidth);
            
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
        }
    }
};
</script>

<style scoped>
.main {
    width: 100%;
    font-family: 'Fira Code', monospace;
    display: flex;
    flex-direction: column;
    height: 900px; /* Ensure the main container takes the full viewport height */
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
    overflow-y: auto; /* Internal scrolling */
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
</style>
