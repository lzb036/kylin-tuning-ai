<template>
    <div class="main">
        <div class="left" :class="{'hidden': isHidden}">
            <button @click="hideLeft">隐藏</button>
        </div>
        <div class="right" :class="{'full-width': isHidden}">
            <button @click="showLeft">显示</button>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            isHidden: true, // 初始隐藏
        };
    },
    methods: {
        hideLeft() {
            this.isHidden = true;
        },
        showLeft() {
            this.isHidden = false;
        },
    },
};
</script>

<style scoped>
.main {
    width: 100%;
    height: 100%;
    display: flex;
    background: pink;
    position: relative;
}

.left {
    width: 30%;
    height: 100%;
    background: green;
    transition: width 0.5s ease; /* 添加过渡效果 */
    overflow: hidden;
}

.left.hidden {
    width: 0; /* 隐藏时将宽度设为0 */
}

.right {
    width: 69%;
    height: 100%;
    background: skyblue;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: width 0.5s ease; /* 添加过渡效果 */
}

.right.full-width {
    width: 100%; /* 当 left 隐藏时，right 占据 100% 宽度 */
}

/* 调整按钮样式 */
button {
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
    background-color: #fff;
    border: 1px solid #ccc;
    border-radius: 5px;
}
</style>
