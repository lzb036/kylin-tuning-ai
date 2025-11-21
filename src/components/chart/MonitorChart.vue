<template>
  <div ref="chart" style="height: 400px;"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  props: {
    netData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      chart: null,
      previousData: null,
      option: {
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            let result = `${params[0].axisValue}<br/>`;
            params.forEach(item => {
              const value = item.data ? item.data.toFixed(2) : '0.00'; // 避免NaN，无数据时显示0.00
              result += `${item.marker}${item.seriesName}: ${value} KB/s<br/>`;
            });
            return result;
          }
        },
        legend: {
          data: ['上行', '下行'],
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: [],
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            formatter: function (value) {
              return `${value.toFixed(0)} KB/s`;
            }
          },
          min: 0,  // 手动设置最小值
          max: 'dataMax',  // 或者手动设置最大值，比如 10
        },
        dataZoom: [
          {
            type: 'slider',
            start: 0,
            end: 100,
            bottom: 20,
          },
        ],
        series: [
          {
            name: '下行',
            type: 'line',
            stack: '总量',
            areaStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: 'rgba(173, 216, 230, 0.8)' },
                  { offset: 1, color: 'rgba(173, 216, 230, 0.1)' },
                ]),
              },
            },
            data: [],
          },
          {
            name: '上行',
            type: 'line',
            stack: '总量',
            areaStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: 'rgba(144, 238, 144, 0.8)' },
                  { offset: 1, color: 'rgba(144, 238, 144, 0.1)' },
                ]),
              },
            },
            data: [],
          },
        ],
      },
    };
  },
  watch: {
    netData: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.updateChart(newVal);
        }
      },
    },
  },
  methods: {
    updateChart(data) {
      if (!this.previousData) {
        this.previousData = data; // 第一次接收数据时，只设置previousData，不进行图表更新
        return;
      }

      const now = new Date();
      const timeString = now.getHours().toString().padStart(2, '0') +
        ':' + now.getMinutes().toString().padStart(2, '0') +
        ':' + now.getSeconds().toString().padStart(2, '0');

      
      const sentRate = (data.网络.总发送字节数 - this.previousData.网络.总发送字节数)/1024;
      const recvRate = (data.网络.总接收字节数 - this.previousData.网络.总接收字节数)/1024;

      this.option.xAxis.data.push(timeString);
      this.option.series[0].data.push(sentRate);
      this.option.series[1].data.push(recvRate);

      if (this.option.xAxis.data.length > 10) {
        this.option.xAxis.data.shift();
        this.option.series[0].data.shift();
        this.option.series[1].data.shift();
      }

      this.chart.setOption(this.option, true);
      this.previousData = data;
    },
  },
  mounted() {
    this.chart = echarts.init(this.$refs.chart);

    window.addEventListener('resize', () => {
      this.chart.resize();
    });

    if (this.netData) {
      this.updateChart(this.netData);
    }
  },
};
</script>


<style>
</style>
