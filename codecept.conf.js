const { setHeadlessWhen, setCommonPlugins } = require('@codeceptjs/configure');
const config = require('./utils/config');
// turn on headless mode when running with HEADLESS=true environment variable
// export HEADLESS=true && npx codeceptjs run
setHeadlessWhen(process.env.HEADLESS);

// enable all common plugins https://github.com/codeceptjs/configure#setcommonplugins
setCommonPlugins();

/** @type {CodeceptJS.MainConfig} */
exports.config = {
  tests: './tests/*_test.js',
  output: 'output',
  // timeout padrão de cada teste em segundos (equivalente ao testTimeout: 60000 do jest)
  timeout: 60,
  helpers: {
    Puppeteer: {
      url: config.baseURL,
      show: true,
      windowSize: '1200x900',
      // navegador novo a cada teste (equivalente ao setup/teardown do BaseTest)
      restart: true,
      keepBrowserState: false,
      keepCookies: false,
      // tempo máximo de espera padrão (ms)
      waitForTimeout: 10000,
      chrome: {
        args: [
          '--disable-features=PasswordLeakDetection,PasswordManagerOnboarding',
          '--password-store=basic',
        ],
      },
    }
  },
  include: {
    I: './steps_file.js',
    loginPage: './page_objects/LoginPage.js',
    productsPage: './page_objects/ProductsPage.js',
    yourCartPage: './page_objects/YourCartPage.js',
    checkoutYourInfoPage: './page_objects/CheckoutYourInfoPage.js',
    checkoutOverviewPage: './page_objects/CheckoutOverviewPage.js',
    checkoutCompletePage: './page_objects/CheckoutCompletePage.js'
  },
  plugins: {
    // desligado para comparação justa: o original (jest) não repete passos que falham
    retryFailedStep: {
      enabled: false
    }
  },
  name: 'poc_codeceptjs'
}
