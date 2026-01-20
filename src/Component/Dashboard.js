import React, { useMemo } from 'react';
import { Bar, Line, Pie, Doughnut } from 'react-chartjs-2';
import { FaChartBar, FaChartLine, FaChartPie, FaDonate } from 'react-icons/fa';
import { getChartConfig, processData } from './Chart';

const Dashboard = ({
  dataList = [],
  chartType,
  setChartType,
  xAxisLabel,
  setXAxisLabel,
  yAxisLabel,
  setYAxisLabel,
  userRole
}) => {
  const { labels, values } = useMemo(() => 
    processData(dataList, xAxisLabel, yAxisLabel), 
    [dataList, xAxisLabel, yAxisLabel]
  );

  const chartData = useMemo(() => 
    getChartConfig(labels, values, yAxisLabel, chartType), 
    [labels, values, yAxisLabel, chartType]
  );

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        position: chartType === "Pie Chart" || chartType === "Doughnut" ? 'right' : 'top',
        labels: { 
          usePointStyle: true, 
          padding: 10,
          font: { size: 11 }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        titleFont: { size: 12 },
        bodyFont: { size: 12 },
        padding: 8,
        cornerRadius: 4,
        callbacks: {
          label: (context) => {
            let label = context.dataset.label || '';
            if (label) label += ': ';
            label += yAxisLabel === "Percentage" ? `${context.parsed}%` : context.parsed;
            return label;
          }
        }
      },
      title: {
        display: false
      }
    },
    scales: ["Pie Chart", "Doughnut"].includes(chartType) ? {} : {
      x: {
        grid: { display: false },
        ticks: { font: { size: 11 }, maxRotation: 45 },
        title: {
          display: true,
          text: xAxisLabel,
          font: { size: 12, weight: 'bold' },
          color: '#666',
          padding: { top: 10 }
        }
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: { 
          font: { size: 11 },
          callback: (value) => yAxisLabel === "Percentage" ? `${value}%` : value,
          padding: 5
        },
        title: {
          display: true,
          text: yAxisLabel,
          font: { size: 12, weight: 'bold' },
          color: '#666',
          padding: { bottom: 10 }
        }
      }
    },
    layout: {
      padding: {
        top: 10,
        bottom: 10,
        left: 10,
        right: 10
      }
    }
  };

  const renderChart = () => {
    const props = { data: chartData, options: chartOptions };
    switch (chartType) {
      case "Bar Chart": return <Bar {...props} />;
      case "Line Graph": return <Line {...props} />;
      case "Pie Chart": return <Pie {...props} />;
      case "Doughnut": return <Doughnut {...props} />;
      default: return <Bar {...props} />;
    }
  };

  const chartTypes = [
    { value: "Bar Chart", label: "Bar", icon: <FaChartBar /> },
    { value: "Line Graph", label: "Line", icon: <FaChartLine /> },
    { value: "Pie Chart", label: "Pie", icon: <FaChartPie /> },
    { value: "Doughnut", label: "Donut", icon: <FaDonate /> }
  ];

                                                             // X-Axis
  const xAxisOptions = [
    { value: "Age Groups", label: "Age Groups" },
    { value: "Experience Level", label: "Experience" },
    { value: "Location", label: "Location" },
    { value: "Company", label: "Company" }
  ];

                                                                        // Y-Axis
  const yAxisOptions = [
    { value: "Employee Count", label: "Count" },
    { value: "Percentage", label: "Percentage" }
  ];

  return (
    <div className="dashboard-compact">
      <div className="compact-header">
        <div className="header-left">
          <h2 className="compact-title">Dashboard</h2>
          <p className="compact-subtitle">
          </p>
        </div>
        
        <div className="compact-stats">
          <div className="stat-badge">
            <div className="stat-content">
              <div className="stat-label">{userRole === 'admin' ? 'Employees' : 'Your Records'}</div>
              <div className="stat-number">{dataList.length}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="compact-content">
                                              {/* left side  x & y axis box */}
        <div className="compact-controls">
          <div className="control-section">
            <h3 className="section-title">Visualization</h3>
            <div className="chart-type-compact">
              {chartTypes.map((type) => (
                <button
                  key={type.value}
                  className={`type-btn ${chartType === type.value ? 'active' : ''}`}
                  onClick={() => setChartType(type.value)}
                  title={type.label}
                >
                  <span className="type-icon">{type.icon}</span>
                  <span className="type-label">{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="control-section">
            <h3 className="section-title">X-Axis</h3>
            <select 
              className="compact-select"
              value={xAxisLabel} 
              onChange={(e) => setXAxisLabel(e.target.value)}
            >
              {xAxisOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="control-section">
            <h3 className="section-title">Y-Axis</h3>
            <select 
              className="compact-select"
              value={yAxisLabel} 
              onChange={(e) => setYAxisLabel(e.target.value)}
            >
              {yAxisOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="quick-stats">
            <div className="stat-item">
              <span>Categories:</span>
              <strong>{labels.length}</strong>
            </div>
            <div className="stat-item">
              <span>Data Points:</span>
              <strong>{values.reduce((a, b) => a + parseFloat(b), 0).toFixed(0)}</strong>
            </div>
          </div>
        </div>

                                             {/* Right side box */}
        <div className="compact-chart-area">
          <div className="chart-wrapper">
            <div className="chart-title">
              <h3>
                {xAxisLabel} Distribution
                {yAxisLabel === "Percentage" ? " (%)" : " (Count)"}
              </h3>
            </div>
            <div className="chart-container-compact">
              {renderChart()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;