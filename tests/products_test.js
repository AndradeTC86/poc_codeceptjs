Feature('Testar feature lista de produtos')

Before(async ({ I, productsPage }) => {
    await I.autoLogin()
    await productsPage.validatePageTitle()
    await productsPage.validatePageUrl()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Inserir produto no carrinho e validar que foi gravado corretamente no carrinho', async ({ productsPage, yourCartPage }) => {
    await productsPage.clickBtnAddToCart()
    await productsPage.validateBdgShoppingCartNumber('1')
    await productsPage.clickBtnGoToCart()
    await yourCartPage.validateProductName()
})

//Esse teste está passando na maior parte das vezes, mas é importante entender o que faz ele retornar erro
Scenario('Remover produto do carrinho pela página de produtos', async ({ productsPage }) => {
    await productsPage.clickBtnAddToCart()
    await productsPage.validateBdgShoppingCartNumber('1')
    await productsPage.validateBtnRemoveFromCartVisible()
    await productsPage.clickBtnRemoveFromCart()
    await productsPage.validateBdgShoppingCartNotVisible()
    await productsPage.validateBtnAddToCartVisible()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Adicionar produto no carrinho pela página do produto e verificar que gravou corretamente no carrinho', async ({ productsPage, yourCartPage }) => {
    await productsPage.clickImgProduct()
    await productsPage.clickBtnAddToCartFromProductPage()
    await productsPage.validateBdgShoppingCartNumber('1')
    await productsPage.clickBtnGoToCart()
    await yourCartPage.validateProductName()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Remover produto do carrinho pela página do produto e voltar a página de produtos', async ({ productsPage }) => {
    await productsPage.clickBtnAddToCart()
    await productsPage.validateBdgShoppingCartNumber('1')
    await productsPage.clickImgProduct()
    await productsPage.validateBtnRemoveFromCartFromProductPageVisible()
    await productsPage.clickBtnRemoveFromCartFromProductPage()
    await productsPage.validateBdgShoppingCartNotVisible()
    await productsPage.validateBtnAddToCartFromProductPageVisible()
    await productsPage.clickLinkBackToProducts()
    await productsPage.validatePageTitle()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Validar adicionar e remover todos os produtos no carrinho', async ({ productsPage }) => {
    await productsPage.clickBtnAddToCartAllProducts()
    await productsPage.validateBdgShoppingCartNumber('6')
    await productsPage.clickBtnRemoveFromCartAllProducts()
    await productsPage.validateBdgShoppingCartNotVisible()
})

Scenario('Validar ordenação padrão em ordem alfabética crescente', async ({ productsPage }) => {
    await productsPage.validateSortedProductsAtoZ()
})

Scenario('Ordenar produtos em ordem alfabética decrescente', async ({ productsPage }) => {
    await productsPage.orderByNameZtoA()
    await productsPage.validateSortedProductsZtoA()
})

Scenario('Ordenar produtos em preço do menor para o maior', async ({ productsPage }) => {
    await productsPage.orderByPriceLowToHigh()
    await productsPage.validateSortedProductsLowToHigh()
})

Scenario('Ordenar produtos em preço do maior para o menor', async ({ productsPage }) => {
    await productsPage.orderByPriceHighToLow()
    await productsPage.validateSortedProductsHighToLow()
})
