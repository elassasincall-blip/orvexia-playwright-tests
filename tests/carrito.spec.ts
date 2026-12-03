import { test, expect } from '@playwright/test';

// La tienda cambia de idioma según el navegador: forzamos español
test.use({ locale: 'es-ES' });

test('un cliente puede añadir un producto al carrito', async ({ page }) => {
  // 1. Abrir la tienda
  await page.goto('https://orvexia.store/');

  // 2. Aceptar el aviso de analítica (si aparece)
  const aviso = page.getByRole('button', { name: 'Aceptar analítica' });
  if (await aviso.isVisible()) await aviso.click();

  // 3. Entrar en la categoría Electrónica (sin el número, que cambia)
  await page.getByRole('link', { name: /Electrónica/ }).first().click();

  // 4. Abrir el producto
  await page.getByRole('link', { name: /Wireless Bluetooth 5\.0/ }).first().click();
  await expect(page.getByRole('button', { name: /Añadir al carrito/ })).toBeVisible();

  // 5. Añadirlo al carrito
  await page.getByRole('button', { name: /Añadir al carrito/ }).click();
});
