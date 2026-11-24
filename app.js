
function validarUtilizador(nome) {
    const nomeLimpo = nome.trim();

    if (nomeLimpo.length >= 3) {
        return "Válido";
    } else {
        return "Inválido";
    }
}

console.log("=== Testes de validação ===");

console.log("Ana:", validarUtilizador("Ana"));
console.log("Al:", validarUtilizador("Al"));
console.log("Carlos:", validarUtilizador("Carlos"));

module.exports = { validarUtilizador };