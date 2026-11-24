
class ProductPage {
    constructor(page) {
        this.page = page;

        this.addToCartButton = page.getByRole("button", {
            name: "Add to cart"
        });

        this.cartBadge = page.locator(".shopping_cart_badge");
    }

    async adicionarPrimeiroProduto() {
        await this.addToCartButton.first().click();
    }

    async verificarQuantidadeCarrinho(quantidade) {
        await this.page.waitForFunction(
            (valor) => {
                const badge = document.querySelector(".shopping_cart_badge");
                return badge && badge.textContent === String(valor);
            },
            quantidade
        );
    }
}

module.exports = { ProductPage };
