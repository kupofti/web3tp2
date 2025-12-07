import { Chart } from "chart.js";

const canvas = document.querySelector("#");

const chart = new Chart(canvas, {
    type: 'line',
    data: {
        labels: ['0s', '1s', '2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s', '10s'],
        datasets: [
            {
                label: 'Rotation Speed',
                data: [0.5, 0.55, 0.6, 0.58, 0.62, 0.65, 0.63, 0.67, 0.7, 0.68, 0.72],
                borderColor: '#0f0',
                backgroundColor: 'rgba(0, 255, 0, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            },
            {
                label: 'Vibration Intensity',
                data: [0.3, 0.32, 0.35, 0.34, 0.38, 0.4, 0.39, 0.42, 0.45, 0.43, 0.47],
                borderColor: '#f0f',
                backgroundColor: 'rgba(255, 0, 255, 0.1)',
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
                    color: '#0f0'
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 1,
                grid: {
                    color: 'rgba(0, 255, 0, 0.1)'
                },
                ticks: {
                    color: '#0f0'
                }
            },
            x: {
                grid: {
                    color: 'rgba(0, 255, 0, 0.1)'
                },
                ticks: {
                    color: '#0f0'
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
}

setInterval(() => {

    updateMetrics();
    
}, 2000);