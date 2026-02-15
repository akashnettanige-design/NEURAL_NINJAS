// Market Price Chart Logic
let priceChartInstance = null;

function renderPriceChart(cropName) {
    const ctx = document.getElementById('priceChart').getContext('2d');

    // Destroy existing chart if any
    if (priceChartInstance) {
        priceChartInstance.destroy();
    }

    // Mock Data Generator
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const basePrice = Math.floor(Math.random() * 2000) + 1500;
    const prices = months.map(() => basePrice + Math.floor(Math.random() * 500) - 250);

    priceChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [{
                label: `${cropName} Price Trend (₹/Quintal)`,
                data: prices,
                borderColor: '#2e7d32',
                backgroundColor: 'rgba(46, 125, 50, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '6-Month Market Price History'
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}
