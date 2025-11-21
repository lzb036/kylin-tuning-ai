<template>
    <div class="chart" style="height: 400px;"></div>
  </template>
  
  <script>
  import * as echarts from 'echarts';
  
  export default {
    mounted() {
      this.initChart();
    },
    methods: {
      initChart() {
        const chartDom = this.$el;
        const myChart = echarts.init(chartDom);
        const option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {
            data: ['读取', '写入', '读写次数', '读写延迟']
          },
          xAxis: {
            type: 'category',
            data: [
              '07-10 01:30', '07-10 02:00', '07-10 02:30', '07-10 03:00', 
              '07-10 03:30', '07-10 04:00', '07-10 04:30', '07-10 05:00', 
              '07-10 05:30', '07-10 06:00', '07-10 06:30', '07-10 07:00',
              '07-10 07:30', '07-10 08:00', '07-10 08:30', '07-10 09:00', 
              '07-10 09:30', '07-10 10:00', '07-10 10:30', '07-10 11:00',
              '07-10 11:30', '07-10 12:00', '07-10 12:30', '07-10 13:00',
              '07-10 13:30', '07-10 14:00', '07-10 14:30'
            ]
          },
          yAxis: [
            {
              type: 'value',
              name: '传输速率 (KB/s)',
              position: 'left'
            },
            {
              type: 'value',
              name: '读写次数',
              position: 'right'
            }
          ],
          dataZoom: [
            {
              type: 'slider',
              start: 0,
              end: 100
            }
          ],
          series: [
            {
              name: '读取',
              type: 'bar',
              stack: '总量',
              color: '#5d6dc5',
              yAxisIndex: 0,
              data: [320, 332, 301, 334, 390, 330, 320, 360, 400, 310, 320, 330, 340, 350, 360, 370, 380, 390, 400, 410, 420, 430, 440, 450, 460, 470, 480]
            },
            {
              name: '写入',
              type: 'bar',
              stack: '总量',
              color: '#91cd76',
              yAxisIndex: 0,
              data: [120, 132, 101, 134, 90, 230, 210, 180, 150, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240, 250, 260, 270, 280]
            },
            {
              name: '读写次数',
              type: 'bar',
              stack: '总量',
              color: '#f6ca5c',
              yAxisIndex: 1,
              data: [150, 232, 201, 154, 190, 330, 410, 390, 420, 310, 320, 330, 340, 350, 360, 370, 380, 390, 400, 410, 420, 430, 440, 450, 460, 470, 480]
            },
            {
              name: '读写延迟',
              type: 'bar',
              stack: '总量',
              color: '#ea6868',
              yAxisIndex: 1,
              data: [820, 932, 901, 934, 1290, 1330, 1320, 1280, 1250, 1210, 1220, 1230, 1240, 1250, 1260, 1270, 1280, 1290, 1300, 1310, 1320, 1330, 1340, 1350, 1360, 1370, 1380]
            }
          ]
        };
        myChart.setOption(option);
        window.addEventListener('resize', function () {
                myChart.resize();
        });
      }
    }
  };
  </script>
  
  <style scoped>
  </style>
  