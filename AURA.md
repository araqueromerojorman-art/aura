# AURA — Documento de proyecto y plan de trabajo

## Resumen del proyecto

**AURA** es una plantilla white-label de sitio web para negocios, construida con Astro + CSS plano. Está diseñada para copiarse y revenderse a clientes: solo se edita `src/config/site.js` (nombre, colores, precios, servicios) y queda listo.

### Stack
- **Framework:** Astro (static site generator)
- **CSS:** puro (sin Tailwind ni frameworks CSS)
- **CMS:** Decap CMS (pendiente de añadir)
- **Fuentes:** Inter + Plus Jakarta Sans (Google Fonts)
- **Colores:** cyan primario `#0891B2`, naranja acento `#F97316`

### Estructura actual

```
src/
├── config/
│   └── site.js                  ← Único archivo de configuración
├── layouts/
│   └── BaseLayout.astro         ← Layout global (SEO, Header, Footer)
├── components/
│   ├── Header.astro             ← Nav con menú hamburguesa responsive
│   ├── Footer.astro             ← Footer oscuro
├── styles/
│   └── global.css               ← Tokens de diseño, botones, cards
├── pages/
│   ├── index.astro              ← Hero + servicios + proceso + CTA
│   ├── servicios.astro          ← Detalle de cada plan (includes, idealFor)
│   ├── cotizador.astro          ← Cotizador multi-paso (ver plan abajo)
│   ├── portafolio.astro         ← Placeholder (pendiente CMS)
│   ├── nosotros.astro
│   └── contacto.astro
public/
└── logo.svg
AURA.md                          ← Este documento
```

### Planes en site.js

| ID      | Plan              | Precio base | Extras |
|---------|-------------------|-------------|--------|
| web     | Página Web        | $350.000    | logo, contenido, SEO, blog |
| catalog | Catálogo Digital  | $700.000    | logo, carga productos, fotos, SEO |
| system  | Sistema Gestión   | $1.200.000  | capacitación, migración, reportes, facturación |
| app     | App Móvil         | $2.000.000  | Play Store, diseño icono, panel admin |
| social  | Redes Sociales    | $250.000    | +10 diseños, video, anuncios |

Cada plan tiene: `id`, `title`, `icon` (emoji), `basePrice`, `shortDesc`, `includes[]`, `idealFor`, `extras[]`.

---

## Plan de trabajo

### ✅ COMPLETADO

#### Fase 1 — Base del sitio
- [x] Crear proyecto Astro
- [x] Definir `site.js` con branding, SEO, contacto, 5 planes
- [x] Crear `BaseLayout.astro` con SEO y estructura global
- [x] Crear `global.css` con tokens de diseño, botones, cards
- [x] Crear `Header.astro` con menú responsive
- [x] Crear `Footer.astro` con contacto y redes
- [x] Crear `index.astro` (hero, servicios grid, proceso, CTA)
- [x] Crear `servicios.astro` (detalle por plan)
- [x] Crear `portafolio.astro` (placeholder)
- [x] Crear `nosotros.astro`
- [x] Crear `contacto.astro`
- [x] Build genera 6 rutas sin errores

#### Fase 2 — Cotizador (v1)
- [x] 3 pasos: seleccionar plan → extras → resumen + formulario
- [x] Precios ocultos hasta paso 3
- [x] Envío por WhatsApp con desglose
- [x] Preview visual animado (emojis) en paso 1
- [x] Eliminar dependencia de `Icon.astro` (reemplazar con emojis)

#### Fase 3 — Bugfixes
- [x] Quitar componente `Icon.astro` (sin usar)
- [x] Arreglar `<script type="application/json">` → usar `define:vars`
- [x] Build sin errores

### 🔄 EN PROGRESO

#### Fase 4 — Preview profesional y persistente
- [ ] Preview visible en los 3 pasos
- [ ] Mockups rediseñados con aspecto profesional (ver detalle abajo)
- [ ] Preview reactivo a extras en paso 2 (actualización en vivo)
- [ ] Badge "💡 Vista previa — solo un ejemplo visual"

### ⏳ PENDIENTE

#### Fase 5 — CMS y contenido dinámico
- [ ] Integrar Decap CMS para blog y portafolio
- [ ] Reemplazar portafolio placeholder con CMS dinámico
- [ ] Añadir páginas de blog individuales

#### Fase 6 — Despliegue y template
- [ ] Deploy a Vercel para testing
- [ ] Crear estructura copiable del template
- [ ] Documentar proceso de white-label (editar site.js → nuevo cliente)

---

## Detalle: Preview profesional por plan

Cada preview es un mockup HTML/CSS que se renderiza dentro del cotizador para darle al cliente una idea visual del resultado.

### Web (🌐) — Landing page
Base: navbar (logo + links), hero (badge + título + descripción + CTA), 3 cards de features, botón WhatsApp flotante

Extras:
- `w-logo` → logo cambia a "MiNegocio" con estilo destacado
- `w-content` → hero se expande con bullets de beneficios
- `w-seo` → snippet de resultado de Google (título + URL + descripción)
- `w-blog` → sección "Últimas del blog" con 2 entradas

### Catálogo (🛍️) — Tienda online
Base: buscador, grilla 2×2 productos (icono + nombre + precio), badge carrito con "3", categorías

Extras:
- `c-logo` → header con marca y logo
- `c-load` → grilla expandida a 6 productos
- `c-photos` → galería de fotos decorativa
- `c-seo` → snippet de Google

### Sistema (⚙️) — Dashboard admin
Base: sidebar "Panel de Control", 3 KPIs (ventas, productos, clientes), tabla inventario con barras de stock

Extras:
- `s-train` → badge "🎓 Capacitación incluida"
- `s-migrate` → banner verde "✅ Datos migrados exitosamente"
- `s-reports` → gráfico de barras extra (ventas semanales)
- `s-invoice` → sección "💰 Facturación electrónica"

### App (📱) — App móvil
Base: marco de teléfono, header app, cards de producto, bottom nav

Extras:
- `a-store` → badge "Disponible en Google Play" + "App Store"
- `a-design` → icono personalizado en el teléfono
- `a-panel` → vista previa de panel administrador

### Redes (📢) — Gestión redes
Base: tarjetas de 3 plataformas (IG, FB, TT) con seguidores, grid 2×2 contenido, badge crecimiento +45%

Extras:
- `so-extra` → grid expandido a 8 posts
- `so-video` → sección "🎬 Reels destacados" con 3 thumbnails
- `so-ads` → panel anuncios con métricas (impresiones, clics, CTR)

---

## Arquitectura del cotizador

### DOM

```html
<div id="q-app">
  <div id="q-step"></div>                    <!-- cambia por paso -->
  <div class="q-prev" id="q-prev">
    <div class="q-prev-badge">💡 Vista previa — solo un ejemplo visual</div>
    <div class="q-prev-inner"></div>         <!-- preview dinámico -->
  </div>
</div>
```

### Flujo JS

```
draw()
  ├─ drawStep()      → renderiza paso actual en #q-step
  └─ updatePreview() → genera preview según plan + extraIds

onChange( checkbox )
  ├─ actualiza extraIds
  ├─ toggle clase "on" en label
  └─ llama updatePreview()
```

### Datos
Los planes se pasan desde site.js al JS mediante `define:vars` en el `<script>`:

```astro
<script define:vars={{ plans: SITE.plans, waNum: SITE.contact.whatsapp }} is:inline>
```

---

## Notas técnicas

- El CSS del cotizador usa `is:global` para que los estilos apliquen al HTML generado por JS
- Los precios se formatean con `Intl.NumberFormat("es-CO", {style:"currency", currency:"COP"})`
- El envío de WhatsApp abre `https://wa.me/{número}?text={mensaje}` en nueva pestaña
- Para un nuevo cliente: copiar carpeta → editar `site.js` → cambiar `public/logo.svg` → deploy
