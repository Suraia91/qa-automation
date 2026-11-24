
const assert = require("node:assert/strict");
const { validarUtilizador } = require("./app");

assert.equal(validarUtilizador("Ana"), "Válido");
assert.equal(validarUtilizador("Al"), "Inválido");
assert.equal(validarUtilizador("Carlos"), "Válido");

assert.equal(validarUtilizador(""), "Inválido");
assert.equal(validarUtilizador("   "), "Inválido");
assert.equal(validarUtilizador(" Ana "), "Válido");

console.log("Todos os testes passaram!");

