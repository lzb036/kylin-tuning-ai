<template>
  <div>
    <div ref="cursor" class="cursor"></div>
  </div>
</template>

<script>
import { gsap } from "gsap";

export default {
  mounted() {
    document.addEventListener("mousemove", this.handleMouseMove);
    document.addEventListener("mouseleave", this.handleMouseLeave);
    document.addEventListener("mouseenter", this.handleMouseEnter);
  },
  beforeDestroy() {
    document.removeEventListener("mousemove", this.handleMouseMove);
    document.removeEventListener("mouseleave", this.handleMouseLeave);
    document.removeEventListener("mouseenter", this.handleMouseEnter);
  },
  methods: {
    handleMouseMove(e) {
      // 控制拖尾效果
      gsap.to(this.$refs.cursor, {
        duration: 0.3,
        x: e.clientX,
        y: e.clientY,
        ease: "power2.out",
        opacity: 1, // 确保拖尾效果可见
      });
    },
    handleMouseLeave() {
      // 当鼠标离开页面时隐藏拖尾效果
      gsap.to(this.$refs.cursor, {
        duration: 0.3,
        opacity: 0,
      });
    },
    handleMouseEnter() {
      // 当鼠标进入页面时显示拖尾效果
      gsap.to(this.$refs.cursor, {
        duration: 0.3,
        opacity: 1,
      });
    },
  },
};
</script>

<style scoped>
.cursor {
  position: fixed;
  top: 0;
  left: 0;
  width: 100px; /* 拖尾光标大小 */
  height: 100px;
  background: radial-gradient(circle, rgba(70, 130, 180, 0.8), rgba(255, 255, 255, 0.5));
  border-radius: 50%; /* 圆形光标 */
  pointer-events: none; /* 确保不影响页面点击 */
  transform: translate(-50%, -50%);
  box-shadow: 0 0 15px rgba(70, 130, 180, 0.5), 0 0 25px rgba(70, 130, 180, 0.3);
  z-index: 999999; /* 设置最高层级 */
  opacity: 1; /* 默认显示 */
}
</style>
