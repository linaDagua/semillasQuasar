<template>
  <div class="fixed-center text-center">
    <div id="chart1">
      <apexchart type="bar" height="240" :options="chartOptionsBar" :series="seriesBar"></apexchart>
      <apexchart type="pie" width="350" :options="chartOptions" :series="series"></apexchart>
    </div>

  </div>
</template>

<script>
import VueApexCharts from 'vue-apexcharts'
export default {
  name: "chart",
  data() {
    return {

      seriesBar: [{
        data: [21, 22, 10, 28, 16, 21, 13, 30]
      }],
      chartOptionsBar: {
        chart: {

          height: 200,
          type: 'bar',
          events: {
            click: function(chart, w, e) {
              // console.log(chart, w, e)
            }
          }
        },
        plotOptions: {
          bar: {
            distributed: false
          }
        }
      },
      dataLabels: {
        enabled: false
      },
      legend: {
        show: false
      },
      xaxis: {
        categories: [
          ['John', 'Doe'],
          ['Joe', 'Smith'],
          ['Jake', 'Williams'],
          'Amber',
          ['Peter', 'Brown'],
          ['Mary', 'Evans'],
          ['David', 'Wilson'],
          ['Lily', 'Roberts'],
        ],
        labels: {
          style: {

            fontSize: '12px'
          }
        }
      },

      series: [44, 55, 13, 43, 22],
      chartOptions: {
        chart: {
          width: 380,
          type: 'pie',
        },
        labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
        responsive: [{
          breakpoint: 480,
        }]
      },
  }
}}
</script>
