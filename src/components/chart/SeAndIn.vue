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
          text: '插入/查找语句执行次数监控',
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
          formatter: function (params) {
            let result = `${params[0].axisValue}<br/>`;
            params.forEach(item => {
              const value = item.data ? item.data.toFixed(2) : '0.00'; // 避免NaN，无数据时显示0.00
              result += `${item.marker}${item.seriesName}: ${value} 次/s<br/>`;
            });
            return result;
          }
        },
        legend: {
          data: ['执行select语句数', '执行insert语句数'],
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
            formatter: '{value} 次/s'
          }
        },
        dataZoom: [{
          type: 'slider',
          start: 0,
          end: 100
        }],
        series: [{
          name: '执行select语句数',
          type: 'line',
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(70, 130, 180, 0.8)' }, // SteelBlue
              { offset: 1, color: 'rgba(70, 130, 180, 0.1)' }
            ])
          },
          lineStyle: { color: 'rgba(70, 130, 180, 1)' },
          itemStyle: { color: 'rgba(70, 130, 180, 1)' },
          data: []
        }, {
          name: '执行insert语句数',
          type: 'line',
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(255, 165, 0, 0.8)' }, // Orange
              { offset: 1, color: 'rgba(255, 165, 0, 0.1)' }
            ])
          },
          lineStyle: { color: 'rgba(255, 165, 0, 1)' },
          itemStyle: { color: 'rgba(255, 165, 0, 1)' },
          data: []
        }]
      };
      this.chart.setOption(option);
    },
    updateChart(data) {
      const now = new Date();
      const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
      const selectRate = data['每秒执行select语句数'] || 0;
      const insertRate = data['每秒执行insert语句数'] || 0;

      const option = this.chart.getOption();
      option.xAxis[0].data.push(timeString);
      option.series[0].data.push(selectRate);
      option.series[1].data.push(insertRate);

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
