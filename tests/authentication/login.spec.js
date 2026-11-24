const { test, expect } = require("../../fixtures/test");
const { ProductPage } = require("../../pages/ProductPage");

test.describe("Autenticação e compras", () => {

    test("Login válido permite aceder aos produtos", async ({ loginPage, page }) => {

        await loginPage.fazerLogin("standard_user", "secret_sauce");

        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.getByText("Products", { exact: true })).toBeVisible();

    });

    test("Adicionar produto ao carrinho atualiza a quantidade", async ({ loginPage, page }) => {

        const productPage = new ProductPage(page);

        await loginPage.fazerLogin("standard_user", "secret_sauce");

        await expect(page).toHaveURL(/inventory.html/);

        await productPage.adicionarPrimeiroProduto();

        await productPage.verificarQuantidadeCarrinho(1);

    });

});