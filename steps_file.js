// in this file you can append custom step methods to 'I' object
// Comandos (pré-condições) encadeados, equivalentes ao commands/commands.js do poc_puppeteer

const login = require('./fixtures/login.json')
const cliente = require('./fixtures/clientes.json')

module.exports = function() {
  return actor({

    async autoLogin(){
      const { loginPage } = inject()
      await loginPage.navigate('/')
      await loginPage.login(login.standard, login.password)
    },

    async setCart(){
      await this.autoLogin()
      const { productsPage } = inject()
      await productsPage.clickBtnAddToCart()
      await productsPage.clickBtnGoToCart()
    },

    async setCheckout(){
      await this.setCart()
      const { yourCartPage } = inject()
      await yourCartPage.clickBtnCheckout()
    },

    async setCheckoutOverview(){
      await this.setCheckout()
      const { checkoutYourInfoPage } = inject()
      await checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
      await checkoutYourInfoPage.clickBtnContinue()
    },

    async setCheckoutComplete(){
      await this.setCheckoutOverview()
      const { checkoutOverviewPage } = inject()
      await checkoutOverviewPage.clickBtnContinue()
    },

  });
}
