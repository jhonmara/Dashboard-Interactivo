let chart;
let chart2;

// botón
document.getElementById("btnCargar").addEventListener("click", cargarDatos);

async function cargarDatos() {

    const mensaje = document.getElementById("mensaje");
    const crypto = document.getElementById("cryptoSelect").value;

    mensaje.textContent = "Cargando datos...";

    const url = `https://api.coingecko.com/api/v3/coins/${crypto}/market_chart?vs_currency=usd&days=7`;

    try {

        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Error al obtener datos");
        }

        const data = await respuesta.json();

        const precios = data.prices.map(p => p[1]);
        const fechas = data.prices.map(p => {

            const fecha = new Date(p[0]);
            return fecha.toLocaleDateString();

        });

        crearGrafica(fechas, precios, crypto);
        crearGraficaBarras(fechas, precios, crypto);

        mensaje.textContent = "Datos cargados correctamente";

    } catch (error) {

        mensaje.textContent = "Error al cargar datos";

        console.error(error);

    }

}



function crearGrafica(labels, datos, nombre) {

    const ctx = document.getElementById("myChart");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [
                {
                    label: nombre,
                    data: datos,
                    borderWidth: 2,
                }
            ]
        },
        options: {
            responsive: true
        }
    });

}



function crearGraficaBarras(labels, datos, nombre) {

    const ctx2 = document.getElementById("myChart2");

    if (chart2) {
        chart2.destroy();
    }

    chart2 = new Chart(ctx2, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [
                {
                    label: nombre + " barras",
                    data: datos,
                }
            ]
        },
        options: {
            responsive: true
        }
    });

}