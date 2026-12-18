const cliente = require('../fixtures/clientes.json')

Feature('Testar feature Checkout Your Information')

Before(async ({ I, checkoutYourInfoPage }) => {
    await I.setCheckout()
    await checkoutYourInfoPage.validatePageTitle()
    await checkoutYourInfoPage.validatePageUrl()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Clicar botão cancelar deve retornar ao carrinho e não salva as informações', async ({ checkoutYourInfoPage, yourCartPage }) => {
    await checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
    await checkoutYourInfoPage.clickBtnCancel()
    await yourCartPage.validatePageTitle()
    await yourCartPage.validatePageUrl()
    await yourCartPage.clickBtnCheckout()
    await checkoutYourInfoPage.validateTxtFirstNameEmpty()
    await checkoutYourInfoPage.validateTxtLastNameEmpty()
    await checkoutYourInfoPage.validateTxtZipCodeEmpty()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Validar preencher os campos de texto e clicar em continuar', async ({ checkoutYourInfoPage, checkoutOverviewPage }) => {
    await checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
    await checkoutYourInfoPage.clickBtnContinue()
    await checkoutOverviewPage.validatePageTitle()
    await checkoutOverviewPage.validatePageUrl()
})

//Estudar o motivo desse teste apresentar erro na execução
Scenario('Validar obrigatoriedade dos campos de texto', async ({ checkoutYourInfoPage }) => {
    await checkoutYourInfoPage.clickBtnContinue()
    await checkoutYourInfoPage.validateFirstNameRequiredMessage()
    await checkoutYourInfoPage.fillTxtFirstName(cliente.firstName)
    await checkoutYourInfoPage.clickBtnContinue()
    await checkoutYourInfoPage.validateLastNameRequiredMessage()
    await checkoutYourInfoPage.fillTxtLastName(cliente.lastName)
    await checkoutYourInfoPage.clickBtnContinue()
    await checkoutYourInfoPage.validateZipCodeRequiredMessage()
})
