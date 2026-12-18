const basePage = require('./BasePage')

module.exports = {
    ...basePage,

    txtUserName: '#user-name',
    txtPassword: '#password',
    btnLogin: '#login-button',
    msgLockedUser: '[data-test="error"]',

    async login(username, password) {
        await this.type(this.txtUserName, username)
        await this.type(this.txtPassword, password)
        await this.click(this.btnLogin)
    },

    async validateLockedUserMessage(){
        await this.expectText(this.msgLockedUser, 'Epic sadface: Sorry, this user has been locked out.')
    },
}
