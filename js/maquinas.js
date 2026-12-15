// Carga el CSV de máquinas y crea una tarjeta por cada máquina.

const contenedorMaquinas = document.getElementById("tarjetas-maquinas");
const estadoMaquinas = document.getElementById("estado-maquinas");

function mostrarErrorMaquinas(mensaje) {
  estadoMaquinas.textContent = mensaje;
  estadoMaquinas.className = "mt-6 text-red-700 font-semibold";
}

function crearLinea(label, valor) {
  const linea = document.createElement("p");
  linea.className = "mt-2 text-slate-600";

  const etiqueta = document.createElement("span");
  etiqueta.className = "font-semibold text-slate-800";
  etiqueta.textContent = label + ": ";

  linea.append(etiqueta, document.createTextNode(valor));
  return linea;
}

function crearTarjetaMaquina(maquina) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "bg-slate-50 p-5 rounded-lg border border-slate-200 shadow-sm";

  const codigo = document.createElement("p");
  codigo.className = "text-sm font-bold text-amber-700";
  codigo.textContent = maquina.codigo;

  const nombre = document.createElement("h3");
  nombre.className = "mt-2 text-xl font-bold text-slate-900";
  nombre.textContent = maquina.nombre;

  const coste = Number(maquina.coste_hora_eur);
  const costeTexto = Number.isFinite(coste)
    ? new Intl.NumberFormat("es-ES", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0
      }).format(coste) + "/h"
    : "No disponible";

  tarjeta.append(
    codigo,
    nombre,
    crearLinea("Tipo", maquina.tipo),
    crearLinea("Año", maquina.anio_adquisicion),
    crearLinea("Turnos", maquina.turnos),
    crearLinea("Sección", maquina.seccion),
    crearLinea("Coste", costeTexto)
  );

  return tarjeta;
}

function mostrarMaquinas(datos) {
  contenedorMaquinas.replaceChildren();

  datos.forEach((maquina) => {
    contenedorMaquinas.append(crearTarjetaMaquina(maquina));
  });

  estadoMaquinas.textContent = datos.length + " máquinas cargadas.";
}

function cargarMaquinas() {
  if (typeof Papa === "undefined") {
    mostrarErrorMaquinas("No se ha podido cargar la librería para leer el CSV.");
    return;
  }

  fetch("datos/maquinas.csv")
    .then((respuesta) => {
      if (!respuesta.ok) {
        throw new Error("No se pudo abrir el archivo de máquinas.");
      }
      return respuesta.text();
    })
    .then((textoCsv) => {
      Papa.parse(textoCsv, {
        header: true,
        skipEmptyLines: true,
        complete: (resultado) => {
          if (resultado.errors.length > 0) {
            mostrarErrorMaquinas("El archivo de máquinas tiene errores.");
            return;
          }

          mostrarMaquinas(resultado.data);
        },
        error: () => {
          mostrarErrorMaquinas("No se ha podido leer el archivo de máquinas.");
        }
      });
    })
    .catch((error) => {
      mostrarErrorMaquinas(error.message);
    });
}

cargarMaquinas();
