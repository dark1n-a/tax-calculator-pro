function updateChartData(profit, tax, opv, so, vosms) {
    const ctx = document.getElementById('taxChart').getContext('2d');

    if (currentChart) {
        currentChart.destroy();
    }

    currentChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Чистая прибыль', 'Налог 3%', 'ОПВ', 'СО', 'ВОСМС'],
            datasets: [{
                data: [profit, tax, opv, so, vosms],
                backgroundColor: [
                    '#10b981',
                    '#f59e0b',
                    '#3b82f6',
                    '#8b5cf6',
                    '#ec4899'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'right',
                    labels: {
                        color: '#94a3b8',
                        font: {
                            size: 12
                        },
                        boxWidth: 12
                    }
                }
            },
            cutout: '70%'
        }
    });
}