<template>
    <div class="chart" ref="chart" style="height: 400px;"></div>
  </template>
  
  <script>
  import * as echarts from 'echarts';
  
  export default {
    name: 'MemoryUsageChart',
    data() {
      return {
        chart: null,
        memoryData: [
          // 示例数据，可以替换为实际数据
          { time: '07-10 10:00', value: 12 },
          { time: '07-10 11:00', value: 15 },
          { time: '07-10 12:00', value: 18 },
          { time: '07-10 13:00', value: 20 },
          { time: '07-10 14:00', value: 22 },
          { time: '07-10 15:00', value: 25 },
        ]
      };
    },
    mounted() {
      this.initChart();
      window.addEventListener('resize', this.resizeChart);
    },
    methods: {
      initChart() {
        this.chart = echarts.init(this.$refs.chart);
  
        const option = {
          tooltip: {
            trigger: 'axis',
            formatter: '{b} : {c}%'
          },
          xAxis: {
            type: 'category',
            data: this.memoryData.map(item => item.time),
            axisLabel: {
              formatter: '{value}'
            }
          },
          yAxis: {
            type: 'value',
            axisLabel: {
              formatter: '{value} %'
            }
          },
          series: [{
            data: this.memoryData.map(item => item.value),
            type: 'line',
            smooth: true,
            lineStyle: {
              color: '#5d6dc5'
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#5d6dc5' },
                { offset: 1, color: '#e0e7ff' }
              ])
            }
          }],
          dataZoom: [{
            type: 'slider',
            start: 0,
            end: 100,
            bottom: 20
          }, {
            type: 'inside'
          }]
        };
  
        this.chart.setOption(option);
      },
      resizeChart() {
        if (this.chart) {
          this.chart.resize();
        }
      }
    },
    beforeDestroy() {
      if (this.chart) {
        this.chart.dispose();
      }
      window.removeEventListener('resize', this.resizeChart);
    }
  };
  </script>
  
  <style>
  </style>
  