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
      previousData: null,
      option: {
        title: {
          text: '每秒读写内存量监控',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            let result = `${params[0].axisValue}<br/>`;
            params.forEach(item => {
              const value = item.data ? (item.data / 1024).toFixed(2) : '0.00'; // Convert bytes to KB and avoid NaN
              result += `${item.marker}${item.seriesName}: ${value} KB/s<br/>`;
            });
            return result;
          }
        },
        legend: {
          data: ['每秒读取内存量', '每秒写入内存量'],
          top: 'top',
          right: '10%', // Adjust legend position
          align: 'right'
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
              return `${(value / 1024).toFixed(2)} KB/s`; // Convert bytes to KB
            }
          },
          min: 'dataMin',
          max: 'dataMax',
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
            name: '每秒读取内存量',
            type: 'line',
            stack: '总量',
            areaStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: 'rgba(70, 130, 180, 0.8)' }, // SteelBlue
                  { offset: 1, color: 'rgba(70, 130, 180, 0.1)' },
                ]),
              },
            },
            lineStyle: { color: 'rgba(70, 130, 180, 1)' },
            itemStyle: { color: 'rgba(70, 130, 180, 1)' },
            data: [],
          },
          {
            name: '每秒写入内存量',
            type: 'line',
            stack: '总量',
            areaStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: 'rgba(255, 165, 0, 0.8)' }, // Orange
                  { offset: 1, color: 'rgba(255, 165, 0, 0.1)' },
                ]),
              },
            },
            lineStyle: { color: 'rgba(255, 165, 0, 1)' },
            itemStyle: { color: 'rgba(255, 165, 0, 1)' },
            data: [],
          },
        ],
      },
    };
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
  methods: {
    updateChart(data) {
      const now = new Date();
      const timeString = now.getHours().toString().padStart(2, '0') +
        ':' + now.getMinutes().toString().padStart(2, '0') +
        ':' + now.getSeconds().toString().padStart(2, '0');

      const readRate = (data['每秒读取字节数'] || 0) / 1024; // Convert to KB
      const writeRate = (data['每秒写入字节数'] || 0) / 1024; // Convert to KB

      this.option.xAxis.data.push(timeString);
      this.option.series[0].data.push(readRate.toFixed(2));
      this.option.series[1].data.push(writeRate.toFixed(2));

      if (this.option.xAxis.data.length > 10) {
        this.option.xAxis.data.shift();
        this.option.series[0].data.shift();
        this.option.series[1].data.shift();
      }

      this.chart.setOption(this.option, true);
    },
  },
  mounted() {
    this.chart = echarts.init(this.$refs.chart);

    window.addEventListener('resize', () => {
      this.chart.resize();
    });

    if (this.perfData) {
      this.updateChart(this.perfData);
    }
  },
};
</script>

<style scoped>
</style>
