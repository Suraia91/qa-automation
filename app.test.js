
const assert = require("node:assert/strict");
const { validarUtilizador } = require("./app");

assert.equal(validarUtilizador("Ana"), "Válido");
assert.equal(validarUtilizador("Al"), "Inválido");
assert.equal(validarUtilizador("Carlos"), "Válido");

console.log("Todos os testes passaram!");
