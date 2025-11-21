<template>
  <div ref="chart" style="width: 100%; height: 600px;"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  name: 'BarChart',
  props: {
    data: {
      type: Object,
      required: true
    }
  },
  mounted() {
    this.initChart();
  },
  watch: {
    data: {
      handler() {
        this.initChart();
      },
      deep: true
    }
  },
  methods: {
    initChart() {
      const chartDom = this.$refs.chart;
      const myChart = echarts.init(chartDom);

      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        legend: {
          data: ['优化前', '优化后']
        },
        grid: {
          top: '5%',
          bottom: '5%',
          left: '3%',
          right: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: ['tpmC', 'tpmTOTAL']
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            name: '优化前',
            type: 'bar',
            data: [
              this.data['优化前'].tpmC,
              this.data['优化前'].tpmTOTAL
            ],
            itemStyle: {
              color: '#49cc90'
            }
          },
          {
            name: '优化后',
            type: 'bar',
            data: [
              this.data['优化后'].tpmC,
              this.data['优化后'].tpmTOTAL
            ],
            itemStyle: {
              color: '#61affe'
            }
          }
        ]
      };

      myChart.setOption(option);
    }
  }
};
</script>

<style scoped>
</style>
