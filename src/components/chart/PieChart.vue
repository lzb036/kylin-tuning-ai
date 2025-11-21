<template>
    <div ref="chart" style="height: 200px;"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
    name: 'PieChart',
    props: {
        obj: {
            type: Object,
            required: true
        }
    },
    mounted() {
        window.addEventListener('resize', this.handleResize);
        this.$nextTick(() => {
            this.renderChart();
        });
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.handleResize);
    },
    watch: {
        obj: {
            deep: true,
            handler() {
                this.renderChart();
            }
        }
    },
    methods: {
        renderChart() {
            if (!this.$refs.chart) {
                return;
            }

            const chart = echarts.init(this.$refs.chart);

            const gradientColor = new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: this.obj.begain },
                { offset: 1, color: this.obj.end }
            ]);

            const option = {
                tooltip: {
                    trigger: 'item',
                    formatter: '{b}: {c}%',
                    position: (point, params, dom, rect, size) => {
                        const x = point[0] - size.contentSize[0] / 2;
                        const y = 10;
                        return [x, y];
                    }
                },
                series: [{
                    name: this.obj.title,
                    type: 'gauge',
                    startAngle: 270,
                    endAngle: -90,
                    progress: {
                        show: true,
                        width: 11,
                        roundCap: true,
                        itemStyle: {
                            color: gradientColor,
                            shadowBlur: 15,
                            shadowColor: 'rgba(0, 0, 0, 0.2)'
                        }
                    },
                    axisLine: {
                        lineStyle: {
                            width: 11,
                            color: [[1, 'rgba(235, 237, 240, 0.5)']]
                        }
                    },
                    axisTick: { show: false },
                    axisLabel: { show: false },
                    pointer: { show: false },
                    anchor: { show: false },
                    splitLine: { show: false },
                    title: { show: false },
                    detail: {
                        valueAnimation: true,
                        fontSize: 30,
                        offsetCenter: [0, "10%"],
                        formatter: (value) => {
                            let name = option.series[0].data[0].name;
                            return `{a|${value}%}\n\n{b|${name}}`;
                        },
                        rich: {
                            a: {
                                fontSize: 25,
                                color: this.obj.color,
                                textShadow: '0 0 10px rgba(0, 0, 0, 0.5)'
                            },
                            b: {
                                fontSize: 20,
                                color: 'rgba(30, 144, 255, 0.7)',
                                textShadow: '0 0 10px rgba(0, 0, 0, 0.5)'
                            }
                        }
                    },
                    data: [{
                        value: this.obj.value.toFixed(2),
                        name: this.obj.title,
                    }]
                }]
            };

            chart.setOption(option);
        },
        handleResize() {
            const chart = echarts.getInstanceByDom(this.$refs.chart);
            if (chart) {
                chart.resize();
            }
        }
    }
};
</script>

<style scoped>
</style>
