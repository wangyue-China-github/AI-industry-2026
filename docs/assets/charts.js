(function () {
  var style = getComputedStyle(document.documentElement);
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var catModel = style.getPropertyValue('--cat-model').trim();
  var catFinance = style.getPropertyValue('--cat-finance').trim();
  var catGov = style.getPropertyValue('--cat-gov').trim();
  var catScience = style.getPropertyValue('--cat-science').trim();
  var catCompute = style.getPropertyValue('--cat-compute').trim();

  var months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  var cats = [
    { name: '模型与产品', color: catModel, data: [5, 3, 4, 4, 3, 2, 3, 4, 2, 6, 4, 4] },
    { name: '融资上市并购', color: catFinance, data: [3, 2, 2, 1, 4, 2, 2, 3, 3, 3, 3, 2] },
    { name: '治理与安全', color: catGov, data: [1, 2, 3, 3, 2, 3, 3, 2, 3, 0, 0, 3] },
    { name: '算力与产业', color: catCompute, data: [1, 2, 1, 1, 1, 3, 2, 1, 1, 0, 2, 0] },
    { name: '技术与科学', color: catScience, data: [0, 1, 0, 1, 0, 0, 0, 0, 1, 1, 1, 1] }
  ];

  // --- Chart 1: 月度 × 类别分布（堆叠柱状图） ---
  var elMonthly = document.getElementById('chart-monthly');
  if (elMonthly) {
    var chartMonthly = echarts.init(elMonthly, null, { renderer: 'svg' });
    chartMonthly.setOption({
      animation: false,
      color: cats.map(function (c) { return c.color; }),
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        appendToBody: true,
        formatter: function (params) {
          var total = 0;
          var lines = params.map(function (p) {
            total += p.value;
            return p.marker + ' ' + p.seriesName + '：' + p.value + ' 条';
          });
          return '<b>' + params[0].axisValue + '（共 ' + total + ' 条）</b><br>' + lines.join('<br>');
        }
      },
      legend: {
        bottom: 0,
        textStyle: { color: muted, fontSize: 11 },
        itemWidth: 12,
        itemHeight: 8
      },
      grid: { left: 36, right: 16, top: 30, bottom: 56 },
      xAxis: {
        type: 'category',
        data: months,
        axisLine: { lineStyle: { color: rule } },
        axisTick: { show: false },
        axisLabel: { color: muted, fontSize: 11 }
      },
      yAxis: {
        type: 'value',
        max: 10,
        interval: 2,
        name: '条',
        nameTextStyle: { color: muted, fontSize: 11 },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } },
        axisLabel: { color: muted, fontSize: 11 }
      },
      series: cats.map(function (c) {
        return {
          name: c.name,
          type: 'bar',
          stack: 'total',
          barWidth: '52%',
          itemStyle: { color: c.color },
          emphasis: { itemStyle: { opacity: 0.85 } },
          data: c.data
        };
      })
    });
    window.addEventListener('resize', function () { chartMonthly.resize(); });
  }

  // --- Chart 2: 全年类别构成（环形图） ---
  var elTotal = document.getElementById('chart-total');
  if (elTotal) {
    var chartTotal = echarts.init(elTotal, null, { renderer: 'svg' });
    var totalData = cats.map(function (c) {
      return { name: c.name, value: c.data.reduce(function (a, b) { return a + b; }, 0), itemStyle: { color: c.color } };
    });
    chartTotal.setOption({
      animation: false,
      tooltip: {
        trigger: 'item',
        appendToBody: true,
        formatter: function (p) { return p.marker + ' ' + p.name + '：' + p.value + ' 条（' + p.percent + '%）'; }
      },
      legend: {
        bottom: 0,
        textStyle: { color: muted, fontSize: 11 },
        itemWidth: 12,
        itemHeight: 8
      },
      series: [{
        type: 'pie',
        radius: ['42%', '64%'],
        center: ['50%', '44%'],
        avoidLabelOverlap: true,
        itemStyle: { borderColor: '#FAF7F1', borderWidth: 2 },
        label: {
          show: true,
          position: 'center',
          formatter: function () { return '120 条\n全年大事记'; },
          color: ink,
          fontSize: 13,
          lineHeight: 20,
          fontWeight: 600
        },
        emphasis: { label: { show: false } },
        data: totalData
      }]
    });
    window.addEventListener('resize', function () { chartTotal.resize(); });
  }
})();
