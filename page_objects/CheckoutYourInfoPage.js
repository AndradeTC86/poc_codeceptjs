const assert = require('node:assert')
const basePage = require('./BasePage')

module.exports = {
    ...basePage,

    lblTitle: '[data-test="title"]',
    btnCancel: '[data-test="cancel"]',
    btnContinue: '[data-test="continue"]',
    txtFirstName: '[data-test="firstName"]',
    txtLastName: '[data-test="lastName"]',
    txtZipCode: '[data-test="postalCode"]',
    msgError: '.error-message-container',

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Checkout: Your Information')
    },

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/checkout-step-one.html')
    },

    async clickBtnCancel(){
        await this.click(this.btnCancel)
    },

    async clickBtnContinue(){
        await this.click(this.btnContinue)
    },

    async validateTxtFirstNameEmpty(){
        assert.strictEqual(await this.getValue(this.txtFirstName), '')
    },

    async validateTxtLastNameEmpty(){
        assert.strictEqual(await this.getValue(this.txtLastName), '')
    },

    async validateTxtZipCodeEmpty(){
        assert.strictEqual(await this.getValue(this.txtZipCode), '')
    },

    async fillTextFields(firstName, lastName, zipCode){
        await this.type(this.txtFirstName, firstName)
        await this.type(this.txtLastName, lastName)
        await this.type(this.txtZipCode, zipCode)
        assert.strictEqual(await this.getValue(this.txtFirstName), firstName)
        assert.strictEqual(await this.getValue(this.txtLastName), lastName)
        assert.strictEqual(await this.getValue(this.txtZipCode), zipCode)
    },

    async fillTxtFirstName(firstName){
        await this.type(this.txtFirstName, firstName)
    },

    async fillTxtLastName(lastName){
        await this.type(this.txtLastName, lastName)
    },

    async validateFirstNameRequiredMessage(){
        await this.expectText(this.msgError, 'Error: First Name is required')
    },

    async validateLastNameRequiredMessage(){
        await this.expectText(this.msgError, 'Error: Last Name is required')
    },

    async validateZipCodeRequiredMessage(){
        await this.expectText(this.msgError, 'Error: Postal Code is required')
    },
}
