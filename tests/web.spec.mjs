import { test, expect } from "@playwright/test";
import { readFileSync, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const html = readFileSync(resolve(ROOT, "index.html"), "utf8");
const SECTIONS = ["servicios", "consultar", "metodos", "sentidos", "lecturas", "rita", "trayectoria", "gemca", "proximo", "contacto"];

/** Recoge errores de JavaScript y recursos que no cargan. */
function watch(page) {
  const problems = [];
  page.on("pageerror", (e) => problems.push("error: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") problems.push("consola: " + m.text()); });
  page.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
  page.on("requestfailed", (r) => problems.push("fallo: " + r.url()));
  return problems;
}
const isMobile = (page) => page.viewportSize().width < 860;
/** Abre la portada saltándose la intro. */
async function home(page) {
  await page.goto("/");
  await page.locator("#skip").click();
  await expect(page.locator("#stage")).toHaveClass(/done/);
}
/** Abre una sección desde el menú que corresponda al tamaño de pantalla. */
async function openFromMenu(page, id) {
  if (isMobile(page)) {
    await page.locator("#menuBtn").click();
    await page.locator(`#mmenu [data-open="${id}"]`).click();
  } else {
    await page.locator(`.edge [data-open="${id}"]`).click();
  }
  await expect(page.locator(`#p-${id}`)).toHaveClass(/open/);
}

test.describe("archivos", () => {
  test("todos los recursos locales que cita index.html existen y pesan poco", () => {
    const refs = [...html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)].map((m) => m[1]);
    expect(refs.length).toBeGreaterThan(15);
    for (const ref of new Set(refs)) {
      const file = resolve(ROOT, ref);
      expect(existsSync(file), ref).toBe(true);
      expect(statSync(file).size, ref).toBeLessThan(200 * 1024);
    }
  });

  test("no depende de servidores externos para pintarse", () => {
    expect(html).not.toMatch(/<(script|link)[^>]+(src|href)="https?:/);
    const css = readFileSync(resolve(ROOT, "assets/css/styles.css"), "utf8");
    expect(css).not.toMatch(/url\(["']?https?:/);
  });

  test("los enlaces externos son https y se abren aparte de forma segura", () => {
    const links = [...html.matchAll(/<a\b[^>]*href="(http[^"]+)"[^>]*>/g)];
    expect(links.length).toBeGreaterThan(20);
    for (const [tag, url] of links) {
      expect(url, url).toMatch(/^https:\/\//);
      expect(tag, url).toContain('target="_blank"');
      expect(tag, url).toContain('rel="noopener"');
    }
  });

  test("los datos de contacto son los de su web", () => {
    expect(html).toContain("mailto:ritaetologia@gmail.com");
    expect(html).toContain("tel:+34662456737");
    expect(html).toContain("https://wa.me/34662456737");
    expect(html).toContain("https://www.facebook.com/ritaetologia");
    expect(html).toContain("https://ritaetologia.wordpress.com/");
    expect(html).toContain("https://gemca.org");
  });

  test("todas las imágenes tienen texto alternativo y tamaño", () => {
    const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
    expect(imgs.length).toBe(11);
    for (const img of imgs) {
      expect(img).toMatch(/\balt="/);
      expect(img).toMatch(/\bwidth="\d+"/);
      expect(img).toMatch(/\bheight="\d+"/);
    }
  });
});

test.describe("intro", () => {
  test("recorre olfato, oído y vista y termina en la portada", async ({ page }) => {
    test.setTimeout(40_000);
    const problems = watch(page);
    await page.goto("/");
    await expect(page.locator("#sW")).toHaveText("Olfato", { timeout: 4000 });
    await expect(page.locator('#lens img[data-k="nariz"]')).toHaveClass(/on/);
    await expect(page.locator("#sW")).toHaveText("Oído", { timeout: 5000 });
    await expect(page.locator("#sW")).toHaveText("Vista", { timeout: 5000 });
    await expect(page.locator("#introTitle")).toHaveClass(/on/, { timeout: 5000 });
    await expect(page.locator("#stage")).toHaveClass(/done/, { timeout: 5000 });
    await expect(page.locator(".headline h1")).toBeVisible();
    expect(problems).toEqual([]);
  });

  test("el texto final queda centrado dentro del círculo", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#introTitle")).toHaveClass(/on/, { timeout: 12_000 });
    const ring = await page.locator("#lensWrap").boundingBox();
    const text = await page.locator("#introTitle p").boundingBox();
    const cx = (b) => b.x + b.width / 2;
    const cy = (b) => b.y + b.height / 2;
    expect(Math.abs(cx(ring) - cx(text))).toBeLessThan(2);
    expect(Math.abs(cy(ring) - cy(text))).toBeLessThan(2);
    expect(text.width).toBeLessThanOrEqual(ring.width);
  });

  test("se puede saltar y repetir", async ({ page }) => {
    await home(page);
    await expect(page.locator(".logo")).toBeVisible();
    if (!isMobile(page)) {
      await page.locator("#replay").click();
      await expect(page.locator("#stage")).not.toHaveClass(/done/);
      await expect(page.locator("#sW")).toHaveText("Olfato", { timeout: 4000 });
    }
  });

  test("solo se reproduce una vez por visita", async ({ page }) => {
    await home(page);
    await page.reload();
    await expect(page.locator("#stage")).toHaveClass(/done/, { timeout: 1500 });
  });

  test("con «reducir movimiento» va directa a la portada", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("#stage")).toHaveClass(/done/, { timeout: 1500 });
  });
});

test.describe("navegación", () => {
  test("cada sección se abre desde el menú, tiene contenido y se cierra", async ({ page }) => {
    test.setTimeout(90_000);
    const problems = watch(page);
    await home(page);
    for (const id of SECTIONS) {
      await openFromMenu(page, id);
      const panel = page.locator(`#p-${id}`);
      await expect(panel.locator("h2")).toBeVisible();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page).toHaveTitle(/· Rita Etología$/);
      expect((await panel.innerText()).length).toBeGreaterThan(300);
      await panel.locator("[data-close]").click();
      await expect(panel).not.toHaveClass(/open/);
      await expect(page).not.toHaveURL(/#/);
    }
    expect(problems).toEqual([]);
  });

  test("ninguna sección se desborda a lo ancho", async ({ page }) => {
    await home(page);
    for (const id of SECTIONS) {
      await page.evaluate((s) => window.RitaApp.openPanel(s), id);
      const overflow = await page.locator(`#p-${id}`).evaluate((p) =>
        [...p.querySelectorAll(".page *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).map((e) => e.className || e.tagName).slice(0, 3));
      expect(overflow, id).toEqual([]);
    }
  });

  test("Anterior y Siguiente recorren todas las secciones en orden", async ({ page }) => {
    await home(page);
    await page.evaluate(() => window.RitaApp.openPanel("servicios"));
    for (const next of [...SECTIONS.slice(1), "servicios"]) {
      await page.locator(".panel.open .pager button").last().click();
      await expect(page.locator(`#p-${next}`)).toHaveClass(/open/);
      await expect(page.locator(".panel.open")).toHaveCount(1, { timeout: 3000 });
    }
  });

  test("un enlace directo abre su sección sin pasar por la intro", async ({ page }) => {
    await page.goto("/#gemca");
    await expect(page.locator("#p-gemca")).toHaveClass(/open/);
    await expect(page.locator("#p-gemca h2")).toBeVisible();
  });

  test("el botón Atrás y la tecla Escape cierran la sección", async ({ page }) => {
    await home(page);
    await openFromMenu(page, "rita");
    await page.goBack();
    await expect(page.locator("#p-rita")).not.toHaveClass(/open/);
    await openFromMenu(page, "contacto");
    await page.keyboard.press("Escape");
    await expect(page.locator("#p-contacto")).not.toHaveClass(/open/);
  });

  test("«Pedir consulta» lleva a Contacto", async ({ page }) => {
    await home(page);
    await page.locator(isMobile(page) ? ".mobilebar .solid" : ".tr .solid").click();
    await expect(page.locator("#p-contacto")).toHaveClass(/open/);
    await expect(page.locator('#p-contacto a[href="mailto:ritaetologia@gmail.com"]')).toBeVisible();
  });
});

test.describe("contenido interactivo", () => {
  test("la guía de motivos cambia la respuesta", async ({ page }) => {
    await page.goto("/#consultar");
    const buttons = page.locator("#qlist button");
    await expect(buttons).toHaveCount(8);
    await expect(page.locator("#answer h3")).toContainText("Petardos");
    await buttons.nth(3).click();
    await expect(buttons.nth(3)).toHaveAttribute("aria-pressed", "true");
    await expect(buttons.nth(0)).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("#answer h3")).toContainText("arenero");
    await page.locator("#answer [data-open='contacto']").click();
    await expect(page.locator("#p-contacto")).toHaveClass(/open/);
  });

  test("el glosario despliega y pliega cada método", async ({ page }) => {
    await page.goto("/#metodos");
    const items = page.locator("#gloss .gi");
    await expect(items).toHaveCount(8);
    const bat = items.filter({ hasText: "Behavior Adjustment Training" });
    await expect(bat).not.toHaveClass(/open/);
    await bat.locator("button").click();
    await expect(bat).toHaveClass(/open/);
    await expect(bat.locator("button")).toHaveAttribute("aria-expanded", "true");
    await expect(bat.getByText("Grisha Stewart, Madrid, 2014")).toBeVisible();
    await bat.locator("button").click();
    await expect(bat).not.toHaveClass(/open/);
  });

  test("el currículum va de 2023 a 2002 y se filtra por tipo", async ({ page }) => {
    await page.goto("/#trayectoria");
    const years = await page.locator("#timeline .yy").allInnerTexts();
    expect(years[0]).toBe("2023");
    expect(years.at(-1)).toBe("2002");
    expect([...years].sort((a, b) => b - a)).toEqual(years);
    const all = await page.locator(".ev").count();
    expect(all).toBe(62);
    const ponente = page.locator('#legend [data-t="pon"]');
    await ponente.click();
    await expect(page.locator(".ev:not(.hide)")).toHaveCount(11);
    expect(await page.locator('.ev:not(.hide):not([data-t="pon"])').count()).toBe(0);
    await expect(page.locator(".yr:not(.empty)").first().locator(".yy")).toHaveText("2023");
    await ponente.click();
    await expect(page.locator(".ev:not(.hide)")).toHaveCount(all);
  });

  test("los datos del currículum son coherentes", async ({ page }) => {
    await page.goto("/");
    const bad = await page.evaluate(() => {
      const { events, types, concerns, glossary } = window.RITA_DATA;
      const out = [];
      for (const e of events) if (e.length !== 4 || !types[e[1]] || e[0] < 2002 || e[0] > 2023 || !e[2] || !e[3]) out.push(e);
      for (const c of concerns) if (!c.k || !c.t || !c.why || c.now.length < 3 || !c.no) out.push(c.k);
      for (const g of glossary) if (g.length !== 5 || g.some((x) => !x)) out.push(g[0]);
      return out;
    });
    expect(bad).toEqual([]);
  });

  test("las imágenes de las secciones cargan", async ({ page }) => {
    await page.goto("/#sentidos");
    const imgs = page.locator("#p-sentidos img");
    await expect(imgs).toHaveCount(3);
    for (const img of await imgs.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((i) => i.complete && i.naturalWidth)).toBeGreaterThan(0);
    }
  });

  test("el formulario prepara un correo para Rita con los datos", async ({ page }) => {
    await page.goto("/#contacto");
    await page.locator('#cf [name="n"]').fill("Ana Pérez");
    await page.locator('#cf [name="t"]').fill("600 000 000");
    await page.locator('#cf [name="e"]').selectOption("Gato");
    await page.locator('#cf [name="a"]').fill("Miso, 3 años");
    await page.locator('#cf [name="m"]').selectOption("Modificación de conducta");
    await page.locator('#cf [name="d"]').fill("Orina fuera del arenero desde la mudanza.");
    await page.locator("#cf").evaluate((f) => f.addEventListener("submit", () => { Object.defineProperty(window, "location", { value: {} }); }, { capture: true }));
    await page.locator('#cf button[type="submit"]').click();
    const url = await page.locator("#cf").getAttribute("data-mailto");
    expect(url.startsWith("mailto:ritaetologia@gmail.com?subject=")).toBe(true);
    const decoded = decodeURIComponent(url);
    for (const s of ["Ana Pérez", "600 000 000", "Gato", "Miso, 3 años", "Modificación de conducta", "Orina fuera del arenero"]) expect(decoded).toContain(s);
  });

  test("el formulario exige el nombre", async ({ page }) => {
    await page.goto("/#contacto");
    await page.locator('#cf button[type="submit"]').click();
    expect(await page.locator("#cf").getAttribute("data-mailto")).toBeNull();
  });
});

test.describe("accesibilidad básica", () => {
  test("con una sección abierta, la portada queda inerte y el foco entra en la sección", async ({ page }) => {
    await home(page);
    await openFromMenu(page, "servicios");
    expect(await page.locator("#stage").evaluate((s) => s.inert)).toBe(true);
    expect(await page.evaluate(() => document.activeElement.id)).toBe("p-servicios");
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !!document.activeElement.closest("#p-servicios"))).toBe(true);
    await page.keyboard.press("Escape");
    expect(await page.locator("#stage").evaluate((s) => s.inert)).toBe(false);
  });

  test("el texto principal contrasta lo suficiente sobre negro", async ({ page }) => {
    await page.goto("/#servicios");
    const ratios = await page.evaluate(() => {
      const lum = (rgb) => { const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      return [...document.querySelectorAll("#p-servicios .lead, #p-servicios .svc p, #p-servicios .m, #p-servicios h2")].map((e) => (lum(getComputedStyle(e).color) + 0.05) / 0.05);
    });
    for (const r of ratios) expect(r).toBeGreaterThan(4.5);
  });
});
