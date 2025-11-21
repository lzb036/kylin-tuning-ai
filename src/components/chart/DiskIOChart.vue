<template>
  <div ref="chart" style="height: 400px;"></div>
</template>

<script>
import * as echarts from 'echarts';

function debounce(func, wait) {
  let timeout;
  return function (...args) {
    const later = () => {
      timeout = null;
      func.apply(this, args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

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
      option: {
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            let result = `${params[0].axisValue}<br/>`;
            params.forEach(item => {
              const value = item.data ? item.data.toFixed(2) : '0.00';
              result += `${item.marker}${item.seriesName}: ${value} KB/s<br/>`;
            });
            return result;
          }
        },
        legend: {
          data: ['写入', '读取'],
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
              return `${value.toFixed(2)} KB/s`;
            }
          },
          min: 0,
          max: 'dataMax',
        },
        series: [
          {
            name: '读取',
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
            name: '写入',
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
      const now = new Date();
      const timeString = now.getHours().toString().padStart(2, '0') +
        ':' + now.getMinutes().toString().padStart(2, '0') +
        ':' + now.getSeconds().toString().padStart(2, '0');

      const recvRate = data.磁盘.IO延迟数据[1]['每秒写入(kB/s)'];
      const sentRate = data.磁盘.IO延迟数据[1]['每秒读取(kB/s)'];

      this.option.xAxis.data.push(timeString);
      this.option.series[0].data.push(sentRate);
      this.option.series[1].data.push(recvRate);

      if (this.option.xAxis.data.length > 10) {
        this.option.xAxis.data.shift();
        this.option.series[0].data.shift();
        this.option.series[1].data.shift();
      }

      if (this.chart) {
        this.chart.setOption(this.option, true);
      }
    },
    resizeChart() {
      if (this.chart) {
        this.chart.resize();
      }
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.chart = echarts.init(this.$refs.chart);

      window.addEventListener('resize', debounce(this.resizeChart, 100));

      if (this.netData) {
        this.updateChart(this.netData);
      }

      const resizeObserver = new ResizeObserver(debounce(() => {
        this.resizeChart();
      }, 100));
      resizeObserver.observe(this.$refs.chart);

      this.$once('hook:beforeDestroy', () => {
        resizeObserver.disconnect();
      });
    });
  },
};
</script>

<style>
</style>
