Feature('Testar feature Your Cart')

Before(async ({ I, yourCartPage }) => {
    await I.setCart()
    await yourCartPage.validatePageTitle()
    await yourCartPage.validatePageUrl()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Validar botão continuar comprando', async ({ yourCartPage, productsPage }) => {
    await yourCartPage.clickBtnContinueShopping()
    await productsPage.validatePageTitle()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Validar botão remover produto', async ({ yourCartPage }) => {
    await yourCartPage.clickBtnRemoveFromCart()
    await yourCartPage.validateProductNameNotVisible()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Validar botão checkout', async ({ yourCartPage, checkoutYourInfoPage }) => {
    await yourCartPage.clickBtnCheckout()
    await checkoutYourInfoPage.validatePageTitle()
})
