const assert = require('node:assert')
const basePage = require('./BasePage')
const produto = require('../fixtures/produtos.json')
const { I } = inject()

module.exports = {
    ...basePage,

    lblTitle: '[data-test="title"]',
    imgProduct: '[data-test="inventory-item-sauce-labs-backpack-img"]',
    btnCart: '[data-test="shopping-cart-link"]',
    bdgShoppingCart: '.shopping_cart_badge',
    lnkBackToProducts: '[data-test="back-to-products"]',
    menuOrdenar: '[data-test="product-sort-container"]',
    btnAddToCart: '[data-test="add-to-cart"]',
    btnRemoveFromCart: '[data-test="remove"]',
    lblItemName: '.inventory_item_name',
    lblItemPrice: '.inventory_item_price',

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Products')
    },

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/inventory.html')
    },

    getBtnAddToCart(produto){
        return `[data-test="add-to-cart-${produto}"]`
    },

    getBtnRemoveFromCart(produto){
        return `[data-test="remove-${produto}"]`
    },

    async clickBtnAddToCart(){
        await this.click(this.getBtnAddToCart(produto[0].produto))
    },

    async clickBtnRemoveFromCart(){
        await this.click(this.getBtnRemoveFromCart(produto[0].produto))
    },

    async clickBtnAddToCartFromProductPage(){
        await this.click(this.btnAddToCart)
    },

    async clickBtnRemoveFromCartFromProductPage(){
        await this.click(this.btnRemoveFromCart)
    },

    async clickBtnAddToCartAllProducts(){
        for (const produtos of produto){
            await this.click(this.getBtnAddToCart(produtos.produto))
        }
    },

    async clickBtnRemoveFromCartAllProducts(){
        for (const produtos of produto){
            await this.click(this.getBtnRemoveFromCart(produtos.produto))
        }
    },

    async clickBtnGoToCart(){
        await this.click(this.btnCart)
    },

    async clickLinkBackToProducts(){
        await this.click(this.lnkBackToProducts)
    },

    async clickImgProduct(){
        await this.click(this.imgProduct)
    },

    async orderByNameZtoA() {
        await this.waitForSelector(this.menuOrdenar)
        await I.selectOption(this.menuOrdenar, 'za')
    },

    async orderByPriceLowToHigh() {
        await this.waitForSelector(this.menuOrdenar)
        await I.selectOption(this.menuOrdenar, 'lohi')
    },

    async orderByPriceHighToLow() {
        await this.waitForSelector(this.menuOrdenar)
        await I.selectOption(this.menuOrdenar, 'hilo')
    },

    async validateBdgShoppingCartNumber(number){
        await this.expectText(this.bdgShoppingCart, String(number))
    },

    async validateBdgShoppingCartNotVisible(){
        await this.expectNotVisible(this.bdgShoppingCart)
    },

    async validateBtnAddToCartFromProductPageVisible(){
        await this.expectVisible(this.btnAddToCart)
    },

    async validateBtnRemoveFromCartFromProductPageVisible(){
        await this.expectVisible(this.btnRemoveFromCart)
    },

    async validateBtnAddToCartVisible(){
        await this.expectVisible(this.getBtnAddToCart(produto[0].produto))
    },

    async validateBtnRemoveFromCartVisible(){
        await this.expectVisible(this.getBtnRemoveFromCart(produto[0].produto))
    },

    async validateResponseTime(){
        const startTime = Date.now()
        // executeScript usa page.evaluate do Puppeteer, que aguarda a Promise retornada
        const response = await I.executeScript(async () => {
            const response = await fetch(
                'https://events.backtrace.io/api/unique-events/submit?universe=UNIVERSE&token=TOKEN',
                {
                    method: 'POST',
                }
            )
            return response.status
        })
        const endTime = Date.now()
        const responseDuration = endTime - startTime
        assert.ok(responseDuration > 400, `Esperado tempo de resposta > 400ms, recebido ${responseDuration}ms`)
    },

    async validateWrongImage(){
        await this.waitForSelector(this.imgProduct)
        const imgSrc = await I.grabAttributeFrom(this.imgProduct, 'src')
        // o nome do arquivo tem hash de build, que muda a cada deploy do site
        assert.ok(imgSrc.includes('sl-404'), `Esperado src contendo 'sl-404', recebido '${imgSrc}'`)
    },

    async validateLargeImage(){
        await this.waitForSelector(this.imgProduct)
        const boundingBox = await I.grabElementBoundingRect(this.imgProduct)
        const width = Math.round(boundingBox.width)
        const height = Math.round(boundingBox.height)
        assert.strictEqual(width, 262)
        assert.strictEqual(height, 238)
    },

    async validateSortedProductsAtoZ() {
        await this.waitForSelector(this.lblItemName)
        const items = await I.executeScript(sel => [...document.querySelectorAll(sel)].map(el => el.textContent), this.lblItemName)
        const sortedItems = [...items].sort()
        assert.deepStrictEqual(items, sortedItems)
    },

    async validateSortedProductsZtoA() {
        await this.waitForSelector(this.lblItemName)
        const items = await I.executeScript(sel => [...document.querySelectorAll(sel)].map(el => el.textContent), this.lblItemName)
        const sortedItems = [...items].sort().reverse()
        assert.deepStrictEqual(items, sortedItems)
    },

    async validateSortedProductsLowToHigh() {
        await this.waitForSelector(this.lblItemPrice)
        const items = await I.executeScript(sel => [...document.querySelectorAll(sel)].map(el => parseFloat(el.textContent.replace('$', ''))), this.lblItemPrice)
        const sortedPrices = [...items].sort((a, b) => a - b)
        assert.deepStrictEqual(items, sortedPrices)
    },

    async validateSortedProductsHighToLow() {
        await this.waitForSelector(this.lblItemPrice)
        const items = await I.executeScript(sel => [...document.querySelectorAll(sel)].map(el => parseFloat(el.textContent.replace('$', ''))), this.lblItemPrice)
        const sortedPrices = [...items].sort((a, b) => b - a)
        assert.deepStrictEqual(items, sortedPrices)
    },
}
