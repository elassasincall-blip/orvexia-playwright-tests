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
    page.on('console', m => {
      if (m.type() !== 'error') return;
      const texto = m.text();
      // Ruido que no es un fallo de la web: Firefox avisa de cookies de Cloudflare (__cf_bm)
      if (/Cookie .* has been rejected/i.test(texto)) return;
      errores.push(texto);
    });

    const respuesta = await page.goto(web.url);
    expect(respuesta?.status(), 'la web responde').toBeLessThan(400);   // 200 = OK
    await expect(page.locator('body')).toBeVisible();                   // hay contenido
    // 'networkidle' no sirve en webs que siempre hacen peticiones (la tienda nunca se queda quieta).
    // Esperamos a que cargue y damos 3 segundos para que salgan los errores.
    await page.waitForLoadState('load');
    await page.waitForTimeout(3000);

    expect.soft(errores, 'errores en la consola').toEqual([]);          // lista los errores si hay
  });
}
