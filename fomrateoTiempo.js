function convertirMinutosAHHMM(totalMinutos) {
    let horas = Math.floor(totalMinutos / 60);
    let minutos = totalMinutos % 60;

    let horasFormateadas = String(horas).padStart(2, "0");
    let minutosFormateados = String(minutos).padStart(2, "0");

    return `${horasFormateadas}:${minutosFormateados}`;
}

console.log("Tiempo formateado:", convertirMinutosAHHMM(135));