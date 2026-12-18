Feature('Testar feature Checkout Complete')

Before(async ({ I, checkoutCompletePage }) => {
    await I.setCheckoutComplete()
    await checkoutCompletePage.validatePageTitle()
    await checkoutCompletePage.validatePageUrl()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Clicar no botão voltar para home deve voltar a página de produtos', async ({ checkoutCompletePage, productsPage }) => {
    await checkoutCompletePage.clickBtnBackToHome()
    await productsPage.validatePageTitle()
    await productsPage.validatePageUrl()
})
