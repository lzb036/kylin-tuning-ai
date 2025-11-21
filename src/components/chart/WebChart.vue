<template>
    <div class="chart1" style="height: 400px;"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
    mounted() {
        this.drawChart();
    },
    methods: {
        drawChart() {
            const chart = echarts.init(document.querySelector('.chart1'));

            const option = {
                tooltip: {
                    trigger: 'axis'
                },
                grid: {
                    left: '5%',
                    right: '5%',
                    bottom: '15%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: ['07-10 08:00', '07-10 09:00', '07-10 10:00', '07-10 11:00', '07-10 12:00']
                },
                yAxis: {
                    type: 'value',
                    axisLabel: {
                        formatter: '{value} KB/s'
                    }
                },
                dataZoom: [
                    {
                        type: 'slider',
                        start: 0,
                        end: 100
                    }
                ],
                series: [
                    {
                        name: '上行',
                        type: 'line',
                        stack: '总量',
                        smooth: true,
                        lineStyle: {
                            width: 0
                        },
                        showSymbol: false,
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                                offset: 0, color: '#5d6dc5'
                            }, {
                                offset: 1, color: '#a4b3e6'
                            }])
                        },
                        emphasis: {
                            focus: 'series'
                        },
                        data: [120, 132, 101, 134, 90]
                    },
                    {
                        name: '下行',
                        type: 'line',
                        stack: '总量',
                        smooth: true,
                        lineStyle: {
                            width: 0
                        },
                        showSymbol: false,
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                                offset: 0, color: '#91cd76'
                            }, {
                                offset: 1, color: '#c6e9b3'
                            }])
                        },
                        emphasis: {
                            focus: 'series'
                        },
                        data: [220, 182, 191, 234, 290]
                    }
                ]
            };

            chart.setOption(option);
            window.addEventListener('resize', function () {
                chart.resize();
            });
        }
    }
}
</script>

<style scoped>
.chart1 {
    margin: 0 auto;
}
</style>
