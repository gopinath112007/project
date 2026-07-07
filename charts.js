/**
 * Sentinel Analytics Dashboard Charts
 * Manages Chart.js rendering and dataset operations
 * Exposed globally on window.SentinelCharts
 */

window.SentinelCharts = {
    platformChart: null,
    drugChart: null,
    trafficChart: null,

    init(platformCanvasId, drugCanvasId, trafficCanvasId) {
        this.renderPlatformChart(platformCanvasId);
        this.renderDrugChart(drugCanvasId);
        this.renderTrafficChart(trafficCanvasId);
    },

    renderPlatformChart(canvasId) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        // Mock distribution counts
        const data = {
            labels: ['Telegram', 'WhatsApp', 'Instagram'],
            datasets: [{
                data: [45, 25, 30],
                backgroundColor: [
                    '#0088cc', // TG Blue
                    '#25d366', // WA Green
                    '#e1306c'  // IG Pink
                ],
                borderWidth: 1,
                borderColor: '#0f131c'
            }]
        };

        this.platformChart = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            color: '#8e9fae',
                            font: { family: 'Inter', size: 10 }
                        }
                    }
                },
                cutout: '65%'
            }
        });
    },

    renderDrugChart(canvasId) {
        const ctx = document.getElementById(canvasId).getContext('2d');

        const data = {
            labels: ['Stimulants (Coke/Meth)', 'Cannabis', 'Opioids (Fentanyl/Oxy)', 'Synthetics (MDMA/LSD)', 'Syrups/Lean'],
            datasets: [{
                label: 'Flagged Matches',
                data: [38, 29, 21, 14, 8],
                backgroundColor: 'rgba(0, 240, 255, 0.25)',
                borderColor: '#00f0ff',
                borderWidth: 1.5,
                borderRadius: 4
            }]
        };

        this.drugChart = new Chart(ctx, {
            type: 'bar',
            data: data,
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#5e6f80', font: { size: 9 } }
                    },
                    y: {
                        grid: { display: false },
                        ticks: { color: '#8e9fae', font: { size: 9 } }
                    }
                }
            }
        });
    },

    renderTrafficChart(canvasId) {
        const ctx = document.getElementById(canvasId).getContext('2d');

        const data = {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
                {
                    label: 'Critical Alert Activity',
                    data: [12, 19, 15, 25, 32, 45, 38],
                    borderColor: '#ff3b30',
                    backgroundColor: 'rgba(255, 59, 48, 0.05)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2
                },
                {
                    label: 'Total Monitored Nodes',
                    data: [25, 28, 30, 35, 42, 58, 62],
                    borderColor: '#00f0ff',
                    backgroundColor: 'rgba(0, 240, 255, 0.03)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2
                }
            ]
        };

        this.trafficChart = new Chart(ctx, {
            type: 'line',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#8e9fae',
                            font: { family: 'Inter', size: 10 }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#8e9fae', font: { size: 10 } }
                    },
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#8e9fae', font: { size: 10 } }
                    }
                }
            }
        });
    },

    // Dynamically increment counters for visual dashboard effect
    incrementTrafficData() {
        if (!this.trafficChart) return;
        
        // Add a random increment to last day's metrics
        const datasetCount = this.trafficChart.data.datasets[0].data.length;
        this.trafficChart.data.datasets[0].data[datasetCount - 1] += Math.floor(Math.random() * 2);
        this.trafficChart.data.datasets[1].data[datasetCount - 1] += Math.floor(Math.random() * 2);
        this.trafficChart.update('none'); // silent update without resetting animation
    }
};
