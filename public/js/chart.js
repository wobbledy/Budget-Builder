fetch("/api/expense")
  .then(res => res.json())
  .then(expenses => {
    console.log(expenses)
    const categories = expenses.map(item => item.category)
    const amounts = expenses.map(item => item.amount)
    const data = {
      labels: categories,
      values: amounts,
      colors: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF", "#FF9F40", "#C9CBCF", "#8DD17E"],
      label: "Expenses",
      hoverOffset: 4,
      responsive: false,
      maintainAspectRatio: false
    };

    const chartContainer = document.querySelector('#chart-container');
    const canvas = document.createElement('canvas');
    const chart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: data.labels,
        datasets: [{
          data: data.values,
          backgroundColor: data.colors,
          hoverOffset: data.hoverOffset
        }]
      },
      options: {
        responsive: data.responsive,
        maintainAspectRatio: data.maintainAspectRatio,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: {
                size: 14
              }
            }
          },
          title: {
            display: true,
            text: data.label,
            font: {
              size: 18
            }
          }
        }
      }
    });

    chartContainer.appendChild(canvas);

    // Adds up every expense for the total under the list
    const total = amounts.reduce((sum, amount) => sum + parseFloat(amount), 0)
    document.querySelector('#expense-total').textContent = '$' + total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  })


