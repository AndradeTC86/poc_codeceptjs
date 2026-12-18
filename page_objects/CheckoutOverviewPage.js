const basePage = require('./BasePage')

module.exports = {
    ...basePage,

    lblTitle: '[data-test="title"]',
    btnCancel: '[data-test="cancel"]',
    btnContinue: '[data-test="finish"]',

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Checkout: Overview')
    },

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/checkout-step-two.html')
    },

    async clickBtnCancel(){
        await this.click(this.btnCancel)
    },

    async clickBtnContinue(){
        await this.click(this.btnContinue)
    },
}
