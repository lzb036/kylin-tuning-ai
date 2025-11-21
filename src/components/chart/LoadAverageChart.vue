<template>
    <div class="chart" ref="chart" style="width: 100%; height: 400px;"></div>
  </template>
  
  <script>
  import * as echarts from 'echarts';
  
  export default {
    name: 'EChartsComponent',
    data() {
      return {
        chart: null,
        oneMinuteData: [
          ['2023-07-10 12:00', 0.4],
          ['2023-07-10 12:01', 0.5],
          ['2023-07-10 12:02', 0.6],
          ['2023-07-10 12:03', 0.3],
          ['2023-07-10 12:04', 0.4],
        ],
        fiveMinuteData: [
          ['2023-07-10 12:00', 0.3],
          ['2023-07-10 12:05', 0.4],
          ['2023-07-10 12:10', 0.5],
          ['2023-07-10 12:15', 0.4],
          ['2023-07-10 12:20', 0.3],
        ],
        tenMinuteData: [
          ['2023-07-10 12:00', 0.2],
          ['2023-07-10 12:10', 0.3],
          ['2023-07-10 12:20', 0.4],
          ['2023-07-10 12:30', 0.3],
          ['2023-07-10 12:40', 0.2],
        ],
        resourceUtilizationData: [
          ['2023-07-10 12:00', 20],
          ['2023-07-10 12:10', 25],
          ['2023-07-10 12:20', 30],
          ['2023-07-10 12:30', 22],
          ['2023-07-10 12:40', 28],
        ],
      };
    },
    mounted() {
      this.initChart();
      this.startDataGeneration();
      window.addEventListener('resize', this.handleResize);
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.handleResize);
      if (this.chart) {
        this.chart.dispose();
      }
    },
    methods: {
      initChart() {
        this.chart = echarts.init(this.$refs.chart);
  
        const option = {
          tooltip: {
            trigger: 'axis',
          },
          legend: {
            data: ['1分钟', '5分钟', '10分钟', '资源利用率'],
          },
          xAxis: {
            type: 'time',
            boundaryGap: false,
            axisLabel: {
              formatter: (value) => {
                const date = new Date(value);
                const month = date.getMonth() + 1;
                const day = date.getDate();
                const hour = date.getHours();
                const minute = date.getMinutes();
                return `${month}-${day} ${hour}:${minute}`;
              },
            },
          },
          yAxis: [
            {
              type: 'value',
              name: '负载情况',
              min: 0,
              max: 1,
              position: 'left',
              axisLabel: {
                formatter: '{value} %',
              },
            },
            {
              type: 'value',
              name: '资源利用率',
              min: 0,
              max: 100,
              position: 'right',
              axisLabel: {
                formatter: '{value} %',
              },
            },
          ],
          dataZoom: [
            {
              type: 'slider',
              xAxisIndex: 0,
              start: 0,
              end: 100,
            },
          ],
          series: [
            {
              name: '1分钟',
              type: 'line',
              data: this.oneMinuteData,
              itemStyle: {
                color: '#5d6dc5',
              },
            },
            {
              name: '5分钟',
              type: 'line',
              data: this.fiveMinuteData,
              itemStyle: {
                color: '#91cd76',
              },
            },
            {
              name: '10分钟',
              type: 'line',
              data: this.tenMinuteData,
              itemStyle: {
                color: '#f6ca5c',
              },
            },
            {
              name: '资源利用率',
              type: 'line',
              yAxisIndex: 1,
              data: this.resourceUtilizationData,
              itemStyle: {
                color: '#ea6868',
              },
            },
          ],
        };
  
        this.chart.setOption(option);
      },
      startDataGeneration() {
        setInterval(() => {
          this.generateData('oneMinuteData', 1);
        }, 60000); // 每分钟生成一次数据
  
        setInterval(() => {
          this.generateData('fiveMinuteData', 5);
        }, 300000); // 每5分钟生成一次数据
  
        setInterval(() => {
          this.generateData('tenMinuteData', 10);
        }, 600000); // 每10分钟生成一次数据
  
        setInterval(() => {
          this.generateData('resourceUtilizationData', 10, true);
        }, 600000); // 每10分钟生成一次数据
      },
      generateData(dataKey, interval, isResourceUtilization = false) {
        const now = new Date();
        let value;
  
        if (isResourceUtilization) {
          value = Math.random() * 100; // 生成随机资源利用率数据
        } else {
          value = Math.random(); // 生成随机负载情况数据
        }
  
        this[dataKey].push([now, value]);
  
        // 更新图表数据
        this.chart.setOption({
          series: [
            { name: '1分钟', data: this.oneMinuteData },
            { name: '5分钟', data: this.fiveMinuteData },
            { name: '10分钟', data: this.tenMinuteData },
            { name: '资源利用率', data: this.resourceUtilizationData },
          ],
        });
      },
      handleResize() {
        if (this.chart) {
          this.chart.resize();
        }
      },
    },
  };
  </script>
  
  <style scoped>
  </style>
  