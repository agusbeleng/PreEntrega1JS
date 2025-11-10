
let inversiones = [];

document.addEventListener("DOMContentLoaded", () => {
  const btnAgregar = document.getElementById("btnAgregar");
  const btnVer = document.getElementById("btnVer");
  const btnTotal = document.getElementById("btnTotal");
  const btnBorrar = document.getElementById("btnBorrar");

  if (btnAgregar) btnAgregar.addEventListener("click", agregarInversion);
  if (btnVer) btnVer.addEventListener("click", mostrarInversiones);
  if (btnTotal) btnTotal.addEventListener("click", calcularTotal);
  if (btnBorrar) btnBorrar.addEventListener("click", borrarInversiones);

  dibujarGrafico();
});

// Función: agregar inversión
function agregarInversion() {
  let nombre = prompt("Ingrese el nombre de la inversión:");
  if (!nombre) {
    alert("No ingresaste nombre. Operación cancelada.");
    return;
  }

  let monto = parseFloat(prompt("Ingrese el monto invertido:"));
  if (isNaN(monto) || monto <= 0) {
    alert("Monto inválido. Debe ser un número mayor a 0.");
    return;
  }

  let moneda = prompt("Ingrese la moneda (pesos o dolares):").toLowerCase();
  if (moneda !== "pesos" && moneda !== "dolares") {
    alert("Moneda inválida. Escribe 'pesos' o 'dolares'.");
    return;
  }

  inversiones.push({ nombre, monto, moneda });
  alert("✅ Inversión agregada correctamente.");
  mostrarInversiones();
  dibujarGrafico();
}

// Función: mostrar inversiones
function mostrarInversiones() {
  let lista = document.getElementById("listaInversiones");
  if (!lista) return;

  lista.innerHTML = "";

  if (inversiones.length === 0) {
    lista.innerHTML = "<li>No hay inversiones registradas.</li>";
    return;
  }

  inversiones.forEach((inv, index) => {
    const item = document.createElement("li");
    // texto y formato
    item.innerHTML = `<span>${index + 1}.</span> <strong>${inv.nombre}</strong> — ${inv.monto} ${inv.moneda}`;
    lista.appendChild(item);
  });
}

// Función: calcular total
function calcularTotal() {
  if (inversiones.length === 0) {
    alert("No hay inversiones para calcular.");
    return;
  }

  let totalPesos = 0;
  let totalDolares = 0;

  for (let i = 0; i < inversiones.length; i++) {
    if (inversiones[i].moneda === "pesos") totalPesos += inversiones[i].monto;
    else totalDolares += inversiones[i].monto;
  }

  // Mostrar resultado
  const resultadoDiv = document.getElementById("listaInversiones");
  if (resultadoDiv) {
    resultadoDiv.innerHTML += `<li style="margin-top:8px;"><strong>Total:</strong> ${totalPesos.toFixed(2)} pesos — ${totalDolares.toFixed(2)} dolares</li>`;
  }

  alert(`Total invertido:\n${totalPesos.toFixed(2)} pesos\n${totalDolares.toFixed(2)} dolares`);
}

// Función: borrar todo
function borrarInversiones() {
  if (inversiones.length === 0) {
    alert("No hay inversiones que borrar.");
    return;
  }

  const confirmacion = confirm("¿Seguro que querés borrar todas las inversiones?");
  if (!confirmacion) return;

  inversiones = [];
  const lista = document.getElementById("listaInversiones");
  if (lista) lista.innerHTML = "";
  dibujarGrafico();
  alert("🗑️ Todas las inversiones fueron eliminadas.");
}

// Función: dibujar gráfico de torta básico con Canvas
function dibujarGrafico() {
  const canvas = document.getElementById("grafico");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  // limpiar
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (inversiones.length === 0) {
    ctx.fillStyle = "#f0f0f0";
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, Math.min(canvas.width, canvas.height) / 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#666";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Sin datos", canvas.width / 2, canvas.height / 2 + 5);
    return;
  }

  const total = inversiones.reduce((sum, inv) => sum + inv.monto, 0);
  let anguloInicial = 0;

  for (let i = 0; i < inversiones.length; i++) {
    const inv = inversiones[i];
    const fraccion = inv.monto / total;
    const angulo = fraccion * Math.PI * 2;

    // color HSL distinto por índice
    ctx.fillStyle = `hsl(${(i * 60) % 360}, 70%, 55%)`;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, canvas.height / 2);
    ctx.arc(
      canvas.width / 2,
      canvas.height / 2,
      Math.min(canvas.width, canvas.height) / 2 - 20,
      anguloInicial,
      anguloInicial + angulo
    );
    ctx.closePath();
    ctx.fill();

    // porcentaje
    const medio = anguloInicial + angulo / 2;
    const x = canvas.width / 2 + Math.cos(medio) * (Math.min(canvas.width, canvas.height) / 3);
    const y = canvas.height / 2 + Math.sin(medio) * (Math.min(canvas.width, canvas.height) / 3);
    ctx.fillStyle = "#fff";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.fillText(((fraccion * 100)).toFixed(1) + "%", x, y);

    anguloInicial += angulo;
  }
}
