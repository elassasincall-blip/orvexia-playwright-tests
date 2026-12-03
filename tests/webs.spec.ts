import { test, expect } from '@playwright/test';

// Las 4 webs principales de ORVEXIA
const webs = [
  { nombre: 'Tienda',      url: 'https://orvexia.store' },
  { nombre: 'Corporativa', url: 'https://orvexiatech.com' },
  { nombre: 'Portafolio',  url: 'https://orvexia.dev' },
  { nombre: 'ABA',         url: 'https://bcbazone.com' },
];

for (const web of webs) {
  test(`${web.nombre} carga sin errores`, async ({ page }) => {
    const errores: string[] = [];
    page.on('pageerror', e => errores.push(e.message));                 // errores de JavaScript
    page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });

    const respuesta = await page.goto(web.url);
    expect(respuesta?.status(), 'la web responde').toBeLessThan(400);   // 200 = OK
    await expect(page.locator('body')).toBeVisible();                   // hay contenido
    await page.waitForLoadState('networkidle');

    expect.soft(errores, 'errores en la consola').toEqual([]);          // lista los errores si hay
  });
}
