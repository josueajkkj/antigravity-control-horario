function restarPausa(minutosTrabajados, minutosPausa) {
    return minutosTrabajados - minutosPausa;
}

console.log("Minutos netos trabajados:", restarPausa(480, 30));