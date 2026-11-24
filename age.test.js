const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

function validarIdade(idade) {
    if (
        typeof idade !== "number" ||
        !Number.isInteger(idade) ||
        idade < 18 ||
        idade > 65
    ) {
        return "Não permitido";
    }

    return "Permitido";
}
describe("Validação dos limites de idade", () => {
    it("rejeita idade abaixo do mínimo", () => {
        assert.equal(validarIdade(17), "Não permitido");
    });

    it("aceita a idade mínima", () => {
        assert.equal(validarIdade(18), "Permitido");
    });

    it("aceita a idade máxima", () => {
        assert.equal(validarIdade(65), "Permitido");
    });

    it("rejeita idade acima do máximo", () => {
        assert.equal(validarIdade(66), "Não permitido");
    });
});

describe("Validação de entradas inválidas", () => {
    it("rejeita texto em vez de número", () => {
        assert.equal(validarIdade("vinte"), "Não permitido");
    });

    it("rejeita uma idade decimal", () => {
        assert.equal(validarIdade(18.5), "Não permitido");
    });

    it("rejeita uma entrada vazia", () => {
        assert.equal(validarIdade(""), "Não permitido");
    });

    it("rejeita um valor nulo", () => {
        assert.equal(validarIdade(null), "Não permitido");
    });
});