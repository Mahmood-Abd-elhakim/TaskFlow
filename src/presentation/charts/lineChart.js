// start chart
let weekly = null;

export function renderWeekly (dates, values){
    
    if (weekly) weekly.destroy();
    const weeklyChart = document.querySelector("#weeklyChart");

    const ctx = weeklyChart.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 0, 200);
    gradient.addColorStop(0, "rgba(25, 201, 149, 0.4)");
    gradient.addColorStop(1, "rgba(25, 201, 149, 0)");

    weekly = new Chart(weeklyChart,{
        
        type: 'line',

        data: {
            labels: dates,
            
            datasets: [{
                data: values,
                backgroundColor: gradient,
                borderColor: "#19c995",
                borderWidth: 3,
                tension: 0.4,
                cubicInterpolationMode: "monotone",
                fill: true,
                pointRadius: 0,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {legend: {display: false}},
            scales: {
                y:{ display: false },
                x:{
                    offset: true,
                    grid:{color:'rgba(255,255,255,0.05)'},
                    ticks:{
                        color:'#a0a6bd',
                        autoSkip: false,
                        maxRotation: 0,
                    },
                },
            },
        interaction: { mode: "index", intersect: false },    
        }
    })
}


