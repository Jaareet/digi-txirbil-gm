// Lee los sensores y actualiza los gráficos, el semáforo y las tarjetas.

const selectorMaquina = document.getElementById("selector-maquina");
const fechaDesde = document.getElementById("fecha-desde");
const fechaHasta = document.getElementById("fecha-hasta");
const estadoDatos = document.getElementById("estado-datos");

let datosSensores = [];
let graficoVibracion;
let graficoTemperatura;

function mostrarError(mensaje) {
  estadoDatos.textContent = mensaje;
  estadoDatos.className = "mt-4 text-red-700 font-semibold";
}

function formatoFecha(fecha) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(fecha));
}

function formatoNumero(numero, decimales = 1) {
  return new Intl.NumberFormat("es-ES", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales
  }).format(numero);
}

function convertirFecha(fechaHora) {
  return new Date(fechaHora.replace(" ", "T"));
}

function obtenerDatosFiltrados() {
  const desde = fechaDesde.value;
  const hasta = fechaHasta.value;

  return datosSensores.filter((dato) => {
    const fecha = dato.fecha_hora.slice(0, 10);
    return dato.maquina === selectorMaquina.value &&
      (!desde || fecha >= desde) &&
      (!hasta || fecha <= hasta);
  });
}

function agruparPorHora(datos) {
  const horas = new Map();

  datos.forEach((dato) => {
    const clave = dato.fecha_hora.slice(0, 13);
    const fecha = convertirFecha(clave + ":00");

    if (!horas.has(clave)) {
      horas.set(clave, {
        fecha,
        vibracion: [],
        temperatura: []
      });
    }

    const hora = horas.get(clave);
    hora.vibracion.push(Number(dato.vibracion_mm_s));
    hora.temperatura.push(Number(dato.temperatura_husillo_c));
  });

  return Array.from(horas.values())
    .sort((a, b) => a.fecha - b.fecha)
    .map((hora) => ({
      fecha: hora.fecha,
      vibracion: hora.vibracion.reduce((a, b) => a + b, 0) / hora.vibracion.length,
      temperatura: hora.temperatura.reduce((a, b) => a + b, 0) / hora.temperatura.length
    }));
}

function actualizarSemaforo(datos) {
  const semaforo = document.getElementById("semaforo");
  const valor = document.getElementById("valor-semaforo");
  const fecha = document.getElementById("fecha-semaforo");

  if (datos.length === 0) {
    semaforo.className = "mt-5 w-28 h-28 rounded-full bg-slate-300 mx-auto border-8 border-slate-700";
    semaforo.setAttribute("aria-label", "Semáforo sin datos");
    valor.textContent = "—";
    fecha.textContent = "Sin datos";
    return;
  }

  const ultimo = datos[datos.length - 1];
  const vibracion = Number(ultimo.vibracion_mm_s);
  let color = "bg-green-500";
  let texto = "Verde";

  if (vibracion >= 2.8 && vibracion <= 7.1) {
    color = "bg-amber-400";
    texto = "Amarillo";
  } else if (vibracion > 7.1) {
    color = "bg-red-600";
    texto = "Rojo";
  }

  semaforo.className = "mt-5 w-28 h-28 rounded-full mx-auto border-8 border-slate-700 " + color;
  semaforo.setAttribute("aria-label", "Semáforo " + texto);
  valor.textContent = formatoNumero(vibracion) + " mm/s · " + texto;
  fecha.textContent = formatoFecha(convertirFecha(ultimo.fecha_hora));
}

function actualizarTarjetas(datos) {
  const trabajando = datos.filter((dato) => dato.estado === "Trabajando").length * 10 / 60;
  const parada = datos.filter((dato) => dato.estado === "Parada").length * 10 / 60;
  const vibracionMaxima = datos.length
    ? Math.max(...datos.map((dato) => Number(dato.vibracion_mm_s)))
    : 0;
  const piezas = datos.length
    ? Math.max(...datos.map((dato) => Number(dato.contador_piezas))) -
      Math.min(...datos.map((dato) => Number(dato.contador_piezas)))
    : 0;

  document.getElementById("tarjeta-trabajando").textContent =
    datos.length ? formatoNumero(trabajando) + " h" : "—";
  document.getElementById("tarjeta-parada").textContent =
    datos.length ? formatoNumero(parada) + " h" : "—";
  document.getElementById("tarjeta-piezas").textContent =
    datos.length ? formatoNumero(piezas, 0) : "—";
  document.getElementById("tarjeta-vibracion").textContent =
    datos.length ? formatoNumero(vibracionMaxima) + " mm/s" : "—";
}

function crearGrafico(id, etiqueta, datos, color, umbral) {
  const contexto = document.getElementById(id).getContext("2d");
  const etiquetas = datos.map((dato) =>
    new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit"
    }).format(dato.fecha)
  );
  const valores = datos.map((dato) => dato[etiqueta]);
  const datasets = [{
    label: etiqueta === "vibracion" ? "Vibración (mm/s)" : "Temperatura (°C)",
    data: valores,
    borderColor: color,
    backgroundColor: color,
    borderWidth: 2,
    pointRadius: 1,
    tension: 0.25
  }];

  umbral.forEach((linea) => {
    datasets.push({
      label: linea.label,
      data: datos.map(() => linea.valor),
      borderColor: linea.color,
      borderDash: [6, 6],
      borderWidth: 2,
      pointRadius: 0
    });
  });

  return new Chart(contexto, {
    type: "line",
    data: { labels: etiquetas, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { boxWidth: 18 } }
      },
      scales: {
        y: {
          beginAtZero: etiqueta === "vibracion",
          ticks: {
            callback: (valor) => formatoNumero(valor)
          }
        }
      }
    }
  });
}

function actualizarPagina() {
  const datos = obtenerDatosFiltrados();
  const datosHora = agruparPorHora(datos);

  actualizarSemaforo(datos);
  actualizarTarjetas(datos);

  if (graficoVibracion) {
    graficoVibracion.destroy();
  }
  if (graficoTemperatura) {
    graficoTemperatura.destroy();
  }

  graficoVibracion = crearGrafico("grafico-vibracion", "vibracion", datosHora, "#2563eb", [
    { label: "Aviso amarillo · 2,8", valor: 2.8, color: "#eab308" },
    { label: "Parar · 7,1", valor: 7.1, color: "#dc2626" }
  ]);
  graficoTemperatura = crearGrafico("grafico-temperatura", "temperatura", datosHora, "#ea580c", [
    { label: "Aviso · 45 °C", valor: 45, color: "#dc2626" }
  ]);

  estadoDatos.textContent = datos.length
    ? datos.length + " lecturas cargadas."
    : "No hay datos para estos filtros.";
  estadoDatos.className = datos.length
    ? "mt-4 text-slate-600"
    : "mt-4 text-amber-700 font-semibold";
}

function cargarDatos() {
  if (typeof Papa === "undefined" || typeof Chart === "undefined") {
    mostrarError("No se pudieron cargar las librerías de gráficos.");
    return;
  }

  fetch("datos/sensores_maquinas.csv")
    .then((respuesta) => {
      if (!respuesta.ok) {
        throw new Error("No se pudo abrir el archivo de sensores.");
      }
      return respuesta.text();
    })
    .then((textoCsv) => {
      Papa.parse(textoCsv, {
        header: true,
        skipEmptyLines: true,
        complete: (resultado) => {
          if (resultado.errors.length > 0) {
            mostrarError("El archivo de sensores tiene errores.");
            return;
          }

          datosSensores = resultado.data;
          const fechas = datosSensores.map((dato) => dato.fecha_hora.slice(0, 10)).sort();
          fechaDesde.min = fechas[0];
          fechaDesde.max = fechas[fechas.length - 1];
          fechaHasta.min = fechas[0];
          fechaHasta.max = fechas[fechas.length - 1];
          fechaDesde.value = fechas[0];
          fechaHasta.value = fechas[fechas.length - 1];
          actualizarPagina();
        },
        error: () => mostrarError("No se pudo leer el archivo de sensores.")
      });
    })
    .catch((error) => mostrarError(error.message));
}

selectorMaquina.addEventListener("change", actualizarPagina);
fechaDesde.addEventListener("change", actualizarPagina);
fechaHasta.addEventListener("change", actualizarPagina);

cargarDatos();
