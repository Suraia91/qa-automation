const { test, expect } = require("@playwright/test");

function validarUtilizador(utilizador) {

    expect(utilizador).toEqual(
        expect.objectContaining({
            id: expect.any(Number),
            name: expect.any(String),
            username: expect.any(String),
            email: expect.any(String)
        })
    );

}
test("Consultar utilizadores através da API", async ({ request }) => {

    const inicio = Date.now();
    const resposta = await request.get(
        "https://jsonplaceholder.typicode.com/users"
    );
    const duracao = Date.now() - inicio;

    console.log("Tempo de resposta:", duracao, "ms");

    expect(duracao).toBeLessThan(3000);
    expect(resposta.status()).toBe(200);

    const headers = resposta.headers();

    expect(headers["content-type"]).toContain("application/json");

    const utilizadores = await resposta.json();
    validarUtilizador(utilizadores[0]);     
    expect(utilizadores.length).toBeGreaterThan(0);
    expect(utilizadores[0]).toHaveProperty("id");
    expect(utilizadores[0]).toHaveProperty("name");

    expect(utilizadores[0].username).toBe("Bret");
    expect(utilizadores[0].email).toBe("Sincere@april.biz");

    console.log("Quantidade de utilizadores:", utilizadores.length);

});
test("Consultar utilizador inexistente devolve 404", async ({ request }) => {

    const resposta = await request.get(
        "https://jsonplaceholder.typicode.com/users/999"
    );

    expect(resposta.status()).toBe(404);

});
test("Criar novo utilizador através da API", async ({ request }) => {

    const resposta = await request.post(
        "https://jsonplaceholder.typicode.com/users",
        {
            data: {
                name: "Adilson QA",
                username: "adilsonqa",
                email: "adilson@example.com"
            }
        }
    );

    expect(resposta.status()).toBe(201);

    const utilizador = await resposta.json();

    expect(utilizador.name).toBe("Adilson QA");
    expect(utilizador.username).toBe("adilsonqa");
    expect(utilizador.email).toBe("adilson@example.com");

});
test("Actualizar utilizador através da API", async ({ request }) => {

    const resposta = await request.put(
        "https://jsonplaceholder.typicode.com/users/1",
        {
            data: {
                id: 1,
                name: "Adilson Actualizado",
                username: "adilsonqa",
                email: "adilson@example.com"
            }
        }
    );

    expect(resposta.status()).toBe(200);

    const utilizador = await resposta.json();

    expect(utilizador.name).toBe("Adilson Actualizado");
    expect(utilizador.username).toBe("adilsonqa");
    expect(utilizador.email).toBe("adilson@example.com");

});
test("Actualizar parcialmente um utilizador através da API", async ({ request }) => {

    const resposta = await request.patch(
        "https://jsonplaceholder.typicode.com/users/1",
        {
            data: {
                name: "Adilson QA Especialista"
            }
        }
    );

    expect(resposta.status()).toBe(200);

    const utilizador = await resposta.json();

    expect(utilizador.name).toBe("Adilson QA Especialista");

});
test("Eliminar utilizador através da API", async ({ request }) => {

    const resposta = await request.delete(
        "https://jsonplaceholder.typicode.com/users/1"
    );

    expect(resposta.status()).toBe(200);

});
test("API permite autenticação com credenciais válidas", async ({ request }) => {

    const resposta = await request.post(
        "https://dummyjson.com/auth/login",
        {
            data: {
                username: "emilys",
                password: "emilyspass"
            }
        }
    );

    expect(resposta.status()).toBe(200);

    const dados = await resposta.json();

    expect(dados).toHaveProperty("accessToken");
    expect(dados.accessToken).toBeTruthy();

    console.log("Autenticação realizada com sucesso!");

});
test("API rejeita credenciais inválidas", async ({ request }) => {

    const resposta = await request.post(
        "https://dummyjson.com/auth/login",
        {
            data: {
                username: "utilizador_inexistente",
                password: "senha_incorreta"
            }
        }
    );

    expect(resposta.status()).toBe(400);

    const dados = await resposta.json();

    expect(dados).toHaveProperty("message");

    console.log("Credenciais inválidas rejeitadas correctamente!");

});
test("Token permite aceder a recurso protegido", async ({ request }) => {

    const login = await request.post(
        "https://dummyjson.com/auth/login",
        {
            data: {
                username: "emilys",
                password: "emilyspass"
            }
        }
    );

    expect(login.status()).toBe(200);

    const dadosLogin = await login.json();

    const token = dadosLogin.accessToken;

    const resposta = await request.get(
        "https://dummyjson.com/auth/me",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    expect(resposta.status()).toBe(200);

    const utilizador = await resposta.json();

    expect(utilizador).toHaveProperty("id");
    expect(utilizador.username).toBe("emilys");

});