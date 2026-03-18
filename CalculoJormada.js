function calcularJornadaTotal(horaEntrada, horaSalida, pausaMinutos) {
    let minutosTrabajados = (horaSalida - horaEntrada) * 60;
    let totalNeto = minutosTrabajados - pausaMinutos;
    return totalNeto;
}

console.log("Total trabajado (min):", calcularJornadaTotal(8, 17, 60));