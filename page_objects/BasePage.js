const assert = require('node:assert')
const { tryTo } = require('codeceptjs/effects')
const { I } = inject()

// Tempo máximo de espera por elementos, textos e URLs (segundos no CodeceptJS = 10000 ms)
const DEFAULT_TIMEOUT = 10

module.exports = {

    async navigate(path = '/') {
        await I.amOnPage(path)
    },

    async getCurrentUrl(){
        return await I.grabCurrentUrl()
    },

    async waitForSelector(selector) {
        await I.waitForVisible(selector, DEFAULT_TIMEOUT)
    },

    async click(selector) {
        await this.waitForSelector(selector)
        await I.click(selector)
    },

    async type(selector, text) {
        await this.waitForSelector(selector)
        await I.fillField(selector, text)
    },

    async getText(selector) {
        await this.waitForSelector(selector)
        return await I.executeScript(sel => document.querySelector(sel).textContent, selector)
    },

    async getValue(selector) {
        await this.waitForSelector(selector)
        return await I.grabValueFrom(selector)
    },

    // Aguarda o texto do elemento ficar igual ao esperado (útil quando o mesmo
    // seletor existe em várias páginas, como o título) e então faz a asserção.
    async expectText(selector, expected) {
        // tryTo: se a espera estourar o tempo, segue para a asserção, que mostra o valor recebido
        await tryTo(() => I.waitForFunction(
            (sel, exp) => document.querySelector(sel)?.textContent === exp,
            [selector, expected],
            DEFAULT_TIMEOUT
        ))
        assert.strictEqual(await this.getText(selector), expected)
    },

    async expectUrl(expected) {
        // tryTo: se a espera estourar o tempo, segue para a asserção, que mostra o valor recebido
        await tryTo(() => I.waitForFunction(
            url => window.location.href === url,
            [expected],
            DEFAULT_TIMEOUT
        ))
        assert.strictEqual(await this.getCurrentUrl(), expected)
    },

    async expectVisible(selector) {
        const visible = await tryTo(() => I.waitForVisible(selector, DEFAULT_TIMEOUT))
        assert.ok(visible)
    },

    async expectNotVisible(selector) {
        const hidden = await tryTo(() => I.waitForInvisible(selector, DEFAULT_TIMEOUT))
        assert.ok(hidden)
    },
}
