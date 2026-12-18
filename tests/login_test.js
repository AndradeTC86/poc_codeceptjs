const login = require('../fixtures/login.json')

Feature('Testar feature login')

Before(async ({ loginPage }) => {
    await loginPage.navigate('/')
})

Scenario('Realizar login com usuário standard', async ({ loginPage, productsPage }) => {
    await loginPage.login(login.standard, login.password)
    await productsPage.validatePageTitle()
    await productsPage.validatePageUrl()
})

Scenario('Realizar login com usuário bloqueado', async ({ loginPage }) => {
    await loginPage.login(login.locked, login.password)
    await loginPage.validateLockedUserMessage()
})

Scenario('Realizar login com usuário com problema', async ({ loginPage, productsPage }) => {
    await loginPage.login(login.problem, login.password)
    await productsPage.validateWrongImage()
})

Scenario('Realizar login com usuário com erros de performance', { timeout: 10 }, async ({ loginPage, productsPage }) => {
    await loginPage.login(login.performance, login.password)
    await productsPage.validateResponseTime()
})

Scenario('Realizar login com usuário com erro de layout', async ({ loginPage, productsPage }) => {
    await loginPage.login(login.visual, login.password)
    await productsPage.validateLargeImage()
})
