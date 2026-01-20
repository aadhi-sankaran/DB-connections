import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export const processData = (data, xAxisLabel, yAxisLabel) => {
  if (!data || data.length === 0) return { labels: [], values: [] };

                                                           //X-Axis
  const groups = data.reduce((acc, item) => {
    let key = "Unknown";

    if (xAxisLabel === "Age Groups") {
      const age = parseInt(item.age) || 0;
      if (age < 25) key = '18-24';
      else if (age < 35) key = '25-34';
      else if (age < 45) key = '35-44';
      else if (age < 55) key = '45-54';
      else key = '55+';
    } else if (xAxisLabel === "Experience Level") {
      const exp = parseInt(item.experience) || 0;
      if (exp <= 2) key = '0-2 years';
      else if (exp <= 5) key = '3-5 years';
      else if (exp <= 10) key = '6-10 years';
      else key = '10+ years';
    } else if (xAxisLabel === "Location") {
      key = item.location || "Unknown";
    } else if (xAxisLabel === "Company") {
      key = item.previous_company_name || "Unknown";
    }

    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const labels = Object.keys(groups);
  let values = Object.values(groups);
                                                                  // y - axis
  if (yAxisLabel === "Percentage") {
    const total = values.reduce((a, b) => a + b, 0);
    values = values.map(v => ((v / total) * 100).toFixed(1));
  }

  return { labels, values };
};

export const getChartConfig = (labels, values, yAxisLabel, chartType) => {
  const isPieOrDoughnut = chartType.includes("Pie") || chartType.includes("Doughnut");

  const colors = [
    '#ff00ee', '#00d2ff', '#ffcc00', '#7cfc00', '#ff4500', '#9370db',
    '#20b2aa', '#ff6b6b', '#4ecdc4', '#ff9ff3', '#54a0ff', '#5f27cd'
  ];

  return {
    labels: labels,
    datasets: [{
      label: yAxisLabel,
      data: values,
      backgroundColor: isPieOrDoughnut 
        ? colors.slice(0, labels.length) 
        : 'rgba(255, 0, 238, 0.6)',
      borderColor: isPieOrDoughnut ? '#ffffff' : '#ff00ee',
      borderWidth: 2,
      hoverOffset: 15,
      borderRadius: chartType === "Bar Chart" ? 8 : 0,
      pointBackgroundColor: '#002aff',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      tension: 0.4,
      fill: chartType === "Line Graph"
    }]
  };
};