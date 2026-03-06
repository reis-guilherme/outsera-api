const { defineConfig } = require("cypress");
const { allureCypress } = require("allure-cypress/reporter");
const dotenv = require("dotenv");
config.env.API_KEY = process.env.API_KEY

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://reqres.in/api",
    setupNodeEvents(on, config) {
      const envFromFile = dotenv.config().parsed;

      config.env = {
        ...config.env,
        ...envFromFile,
      }

      allureCypress(on, config, { resultsDir: "allure-results" });

      return config;
    },
  },
});