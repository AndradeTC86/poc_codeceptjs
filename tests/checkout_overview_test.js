Feature('Testar feature Checkout Overview')

Before(async ({ I, checkoutOverviewPage }) => {
    await I.setCheckoutOverview()
    await checkoutOverviewPage.validatePageTitle()
    await checkoutOverviewPage.validatePageUrl()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Botão cancelar deve voltar para a página de produtos', async ({ checkoutOverviewPage, productsPage }) => {
    await checkoutOverviewPage.clickBtnCancel()
    await productsPage.validatePageTitle()
    await productsPage.validatePageUrl()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Botão continuar deve finalizar o pedido', async ({ checkoutOverviewPage, checkoutCompletePage }) => {
    await checkoutOverviewPage.clickBtnContinue()
    await checkoutCompletePage.validatePageTitle()
    await checkoutCompletePage.validatePageUrl()
    await checkoutCompletePage.validateHeaderMessage()
    await checkoutCompletePage.validateOrderMessage()
})
