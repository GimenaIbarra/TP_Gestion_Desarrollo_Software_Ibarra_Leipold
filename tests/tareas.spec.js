// @ts-check
const { test, expect } = require('@playwright/test');

// Helper: agrega una tarea usando la interfaz, como lo haría un usuario
async function agregarTarea(page, texto) {
  await page.getByLabel('Nueva tarea').fill(texto);
  await page.getByRole('button', { name: 'Agregar' }).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('muestra el título de la aplicación', async ({ page }) => {
  await expect(page).toHaveTitle('Gestor de Tareas');
  await expect(page.getByRole('heading', { name: 'Gestor de Tareas' })).toBeVisible();
});

test('permite agregar una tarea', async ({ page }) => {
  await agregarTarea(page, 'Estudiar GitHub Actions');
  await expect(page.getByTestId('tarea')).toHaveCount(1);
  await expect(page.getByTestId('tarea')).toContainText('Estudiar GitHub Actions');
});

test('no permite agregar una tarea vacía', async ({ page }) => {
  await agregarTarea(page, '   ');
  await expect(page.getByRole('alert')).toHaveText('La tarea no puede estar vacía');
  await expect(page.getByTestId('tarea')).toHaveCount(0);
});

test('el contador muestra solo las tareas pendientes', async ({ page }) => {
  await agregarTarea(page, 'Tarea A');
  await agregarTarea(page, 'Tarea B');
  await agregarTarea(page, 'Tarea C');
  await expect(page.getByTestId('contador')).toHaveText('3 tareas pendientes');

  await page.getByLabel('Completar Tarea A').check();
  await expect(page.getByTestId('contador')).toHaveText('2 tareas pendientes');
});

test('usa singular cuando queda una sola tarea pendiente', async ({ page }) => {
  await agregarTarea(page, 'Única tarea');
  await expect(page.getByTestId('contador')).toHaveText('1 tarea pendiente');
});

test('el filtro "Completadas" muestra solo las tareas completadas', async ({ page }) => {
  await agregarTarea(page, 'Hecha');
  await agregarTarea(page, 'Por hacer');
  await page.getByLabel('Completar Hecha').check();

  await page.getByRole('button', { name: 'Completadas' }).click();
  await expect(page.getByTestId('tarea')).toHaveCount(1);
  await expect(page.getByTestId('tarea')).toContainText('Hecha');
});

test('permite eliminar una tarea', async ({ page }) => {
  await agregarTarea(page, 'Tarea a eliminar');
  await page.getByLabel('Eliminar Tarea a eliminar').click();
  await expect(page.getByTestId('tarea')).toHaveCount(0);
  await expect(page.getByTestId('contador')).toHaveText('0 tareas pendientes');
});
