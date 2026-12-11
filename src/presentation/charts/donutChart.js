// start chart
let donut = null;

export function renderDonut (completed, pending){
    if (donut) donut.destroy();
    const donutChart = document.querySelector("#donutChart");

    donut = new Chart(donutChart,{
        
        type: 'doughnut',

        data: {
            labels: ['completed', 'pending'],
            
            datasets: [{
                data: [completed , pending],
                backgroundColor: [
                    "#19c995",
                    "#2a2f45"
                ],
                borderWidth: 0,
                borderRadius: 20,
            }]
        },
        options: {
            cutout: "78%",
            plugins: {
                legend: {display: false}
            }
        }
    })
}



