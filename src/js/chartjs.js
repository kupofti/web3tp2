import { Chart, registerables } from "chart.js";
Chart.register(...registerables);

// "reactor" metrics chart

const metricsCanvas = document.querySelector("#chart");

const chart = new Chart(metricsCanvas, {
    type: 'line',
    data: {
        labels: ['0s', '1s', '2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s', '10s'],
        datasets: [
            {
                label: 'Instability ratio',
                data: [0.5, 0.55, 0.6, 0.58, 0.62, 0.65, 0.63, 0.67, 0.7, 0.68, 0.72],
                borderColor: '#636',
                backgroundColor: 'rgba(102, 51, 102, 0.2)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            },
            {
                label: 'Energy output',
                data: [0.3, 0.32, 0.35, 0.34, 0.38, 0.4, 0.39, 0.42, 0.45, 0.43, 0.47],
                borderColor: '#C25',
                backgroundColor: 'rgba(204, 34, 85, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: '#EA0'
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(238, 171, 0, 0.1)'
                },
                ticks: {
                    color: '#EA0'
                }
            },
            x: {
                grid: {
                    color: 'rgba(238, 171, 0, 0.1)'
                },
                ticks: {
                    color: '#EA0'
                }
            }
        }
    }
});

const updateMetrics = (...points) => {
    for (const [i, point] of points.entries()) {
        const data = chart.data.datasets[i].data;
        data.shift();
        data.push(point);
    }

    chart.update();
};

let metrics = [0.5, 0.3];
const queueMetrics = (...points) => metrics = points;

setInterval(() => {

    updateMetrics(...metrics);

}, 1000);

// aesthetic radar chart

const radarCanvas = document.querySelector('#radarChart');
const radarCanvas2 = document.querySelector('#radarChart2');

const makeRandomData = () => Array.from({ length: 6 }, () => Math.floor(Math.random() * 100));

const makeRandomRadar = (canvas, f = '#EA0', bg = 'rgba(238, 171, 0, 0.3)') => new Chart(canvas, {
    type: 'radar',
    data: {
        labels: ['A', 'B', 'C', 'D', 'E', 'F'],
        datasets: [{
            label: 'Bogus Data',
            data: makeRandomData(),
            fill: true,
            backgroundColor: bg,
            borderColor: f,
            pointBackgroundColor: f
        }]
    },
    options: {
        responsive: true,
        scales: {
            r: {
                ticks: {
                    display: false
                },
                angleLines: {
                    color: 'rgba(255,255,255,0.2)'
                },
                grid: {
                    color: 'rgba(255,255,255,0.1)'
                },
                pointLabels: {
                    display: false
                }
            }
        },
        plugins: {
            legend: {
                display: false
            }
        }
    }
});

const radar1 = makeRandomRadar(radarCanvas);
const radar2 = makeRandomRadar(radarCanvas2, "#C25", "rgba(204, 34, 85, 0.3)");


setInterval(() => {
    radar1.data.datasets[0].data = makeRandomData();
    radar1.update();

    radar2.data.datasets[0].data = makeRandomData();
    radar2.update();
}, 1000);

export { queueMetrics };