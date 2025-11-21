<template>
  <div ref="chart" style="height: 400px;"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  props: {
    perfData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      chart: null,
    };
  },
  methods: {
    initChart() {
      this.chart = echarts.init(this.$refs.chart);
      const option = {
        title: {
          text: '客户端内存量监控',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            label: {
              backgroundColor: '#6a7985'
            }
          },
          formatter: function(params) {
            let result = params[0].name;
            params.forEach(function(item) {
              result += `<br/>${item.seriesName}: ${item.value} KB`;
            });
            return result;
          }
        },
        legend: {
          data: ['每秒从客户端接收量', '每秒往客户端发送量'],
          top: 'top',
          right: '10%',
          align: 'right'
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: []
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            formatter: '{value} KB'
          }
        },
        dataZoom: [{
          type: 'slider',
          start: 0,
          end: 100
        }],
        series: [{
          name: '每秒从客户端接收量',
          type: 'line',
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0, color: 'rgba(135, 206, 250, 0.5)'
            }, {
              offset: 1, color: 'rgba(135, 206, 250, 0.2)'
            }])
          },
          lineStyle: {color: 'rgba(135, 206, 250, 1)'},
          data: [],
          z: 1
        }, {
          name: '每秒往客户端发送量',
          type: 'line',
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0, color: 'rgba(0, 128, 0, 0.5)'
            }, {
              offset: 1, color: 'rgba(0, 128, 0, 0.2)'
            }])
          },
          lineStyle: {color: 'rgba(0, 128, 0, 1)'},
          data: [],
          z: 2
        }]
      };
      this.chart.setOption(option);
    },
    updateChart(data) {
      const now = new Date();
      const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
      const receiveBytes = (data['每秒从客户端接收字节数'] || 0) / 1024;
      const sendBytes = (data['每秒往客户端发送字节数'] || 0) / 1024;

      const option = this.chart.getOption();
      option.xAxis[0].data.push(timeString);
      option.series[0].data.push(receiveBytes.toFixed(2));
      option.series[1].data.push(sendBytes.toFixed(2));

      if (option.xAxis[0].data.length > 10) {
        option.xAxis[0].data.shift();
        option.series[0].data.shift();
        option.series[1].data.shift();
      }

      this.chart.setOption(option);
    }
  },
  watch: {
    perfData: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.updateChart(newVal);
        }
      },
    },
  },
  mounted() {
    this.initChart();
    window.addEventListener('resize', this.chart.resize);
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.dispose();
      window.removeEventListener('resize', this.chart.resize);
    }
  }
};
</script>

<style scoped>
</style>
