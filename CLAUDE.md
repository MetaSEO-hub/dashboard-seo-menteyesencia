# Dashboard SEO — Mente y Esencia

## Estado actual
Proyecto Astro creado y configurado. Falta dar permisos en GSC y GA4 al Service Account para que las APIs funcionen.

## Stack
- **Astro** (SSR, output: server)
- **Adaptador:** @astrojs/vercel
- **Charts:** Chart.js 4 (CDN, Vanilla JS)
- **APIs:** Google Search Console API + Google Analytics Data API
- **Auth:** Service Account (JSON en .env)

## Estructura del proyecto
```
src/
  pages/
    index.astro          ← Dashboard completo (UI + Chart.js)
    api/
      gsc.ts             ← Endpoint: clicks, impresiones, CTR, posición, queries, páginas
      ga4.ts             ← Endpoint: sesiones, usuarios, conversiones, canales
      comparison.ts      ← Endpoint: comparativa periodo actual vs anterior
  lib/
    gsc.ts               ← Cliente Google Search Console API
    ga4.ts               ← Cliente GA4 Data API
    dates.ts             ← Utilidades de fechas y rangos
  env.d.ts               ← Tipos TypeScript de variables de entorno
.env                     ← Variables de entorno (NO subir a git, ya está en .gitignore)
.env.example             ← Plantilla de referencia
```

## Variables de entorno (.env) — YA CONFIGURADO
```
GOOGLE_SERVICE_ACCOUNT_JSON={"type":"service_account",...}   ← ya relleno
GSC_SITE_URL=https://menteyesencia.com/                      ← ya relleno
GA4_PROPERTY_ID=494858238                                    ← ya relleno
```

## Credenciales del Service Account
- **Email:** `dashboard-seo@menteyesencia.iam.gserviceaccount.com`
- **Project:** `menteyesencia`
- **Key ID:** `4d8f2ddb03ceb546048b87de986518fb7234452b`
- El JSON completo ya está en el `.env` local

## Métricas incluidas en el dashboard
- KPI cards: Clicks, Impresiones, CTR, Posición media, Sesiones, Usuarios, Conversiones
- Gráfica: Clicks e Impresiones por fecha (GSC)
- Gráfica: CTR y Posición media por fecha (GSC)
- Gráfica: Sesiones y Usuarios por fecha (GA4)
- Gráfica: Sesiones por canal (GA4, barras horizontales)
- Tabla: Top 10 Queries por clicks
- Tabla: Top 10 Páginas por clicks
- Comparativa: periodo actual vs periodo anterior (todas las métricas)
- Selector de fechas manual + presets 7d / 28d / 90d

---

## PASOS PENDIENTES PARA RETOMAR

### Paso 1 — Dar permisos en Google Search Console ⬅️ PENDIENTE
1. Ve a https://search.google.com/search-console
2. Selecciona la propiedad `https://menteyesencia.com/`
3. Menú izquierdo → **Configuración** → **Usuarios y permisos**
4. Pulsa **Añadir usuario**
5. Email: `dashboard-seo@menteyesencia.iam.gserviceaccount.com`
6. Permiso: **Propietario** (o Propietario restringido)
7. Guardar

### Paso 2 — Dar permisos en Google Analytics 4 ⬅️ PENDIENTE
1. Ve a https://analytics.google.com
2. Abajo izquierda → rueda dentada **Admin**
3. Columna del medio → **Property Access Management**
4. Pulsa **+** → **Add users**
5. Email: `dashboard-seo@menteyesencia.iam.gserviceaccount.com`
6. Role: **Viewer**
7. Add

### Paso 3 — Probar en local
```bash
cd "C:/Users/Sergio/Desktop/Repos/dashboard-seo-menteyesencia"
npm run dev
```
Abrir http://localhost:4321

### Paso 4 — Deploy en Vercel (cuando funcione en local)
```bash
npx vercel
```
Después en Vercel Dashboard → Settings → Environment Variables, añadir:
- `GOOGLE_SERVICE_ACCOUNT_JSON` → el JSON completo (lo tienes en el .env local)
- `GSC_SITE_URL` → `https://menteyesencia.com/`
- `GA4_PROPERTY_ID` → `153293282`

---

## Posibles errores al arrancar

| Error | Causa | Solución |
|---|---|---|
| `403 Forbidden` en /api/gsc | Sin permisos en GSC | Completar Paso 1 |
| `403 Forbidden` en /api/ga4 | Sin permisos en GA4 | Completar Paso 2 |
| `Error: Could not load the default credentials` | .env mal formado | Verificar que el JSON en .env es válido y está en una sola línea |
| `Cannot find module '@google-analytics/data'` | Dependencias no instaladas | `npm install` |

## Comandos útiles
```bash
npm run dev      # servidor local (http://localhost:4321)
npm run build    # build de producción
npx vercel       # deploy a Vercel
```

## Nota de seguridad
La clave del Service Account fue compartida en un chat. Cuando el proyecto esté en producción y funcionando, es recomendable rotarla:
1. Google Cloud Console → APIs & Services → Credentials
2. Pulsar sobre el Service Account → Keys → borrar la clave actual
3. Add Key → Create new key → JSON → descargar
4. Actualizar el .env local y las variables de entorno en Vercel
