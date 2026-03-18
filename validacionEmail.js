function validarEmail(email) {
    return email.includes("@") && email.includes(".");
}

console.log("¿Email válido?:", validarEmail("usuario@correo.com"));
console.log("¿Email válido?:", validarEmail("usuariocorreo.com"));