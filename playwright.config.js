// @ts-check
const { defineConfig, devices } = require('@playwright/test');

// process.env.CI vale "true" automáticamente dentro de GitHub Actions
const enCI = !!process.env.CI;

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: enCI,            // en CI falla si alguien dejó un test.only olvidado
  retries: enCI ? 1 : 0,       // un reintento en CI para absorber fallas intermitentes
  workers: enCI ? 1 : undefined,
  // Reporte HTML (el que se publica como artifact) + salida en consola para el log del job
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',   // guarda la traza si un test se reintenta
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Playwright levanta la SPA antes de correr los tests y la apaga al terminar
  webServer: {
    command: 'node server.js',
    url: 'http://localhost:3000',
    reuseExistingServer: !enCI,
    timeout: 30_000,
  },
});
