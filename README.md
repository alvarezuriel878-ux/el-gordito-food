# El Gordito Food — Menú Digital

Sitio estático en React + Vite listo para desplegarse en **Cloudflare Pages** o **Cloudflare Workers (Static Assets)**.

## Opciones para subir a Cloudflare

### Opción 1: Cloudflare Pages desde GitHub / GitLab (Recomendada)
1. Sube este proyecto a tu repositorio de GitHub o GitLab.
2. En el panel de **Cloudflare** ve a **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Configura el build:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Haz clic en **Save and Deploy**.

### Opción 2: Subida directa sin Git (Drag & Drop)
1. Instala dependencias y genera la carpeta de producción:
   ```bash
   npm install
   npm run build
   ```
2. En **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Arrastra la carpeta `dist/` generada y publica.

### Opción 3: Despliegue por terminal con Wrangler CLI
```bash
npm install
npm run build
npx wrangler deploy
```
El archivo `wrangler.jsonc` ya está configurado para servir `./dist` como aplicación de una sola página (SPA).
