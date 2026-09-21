# Portfolio — Juan Narvaez

Portfolio personal en **React + Vite + TypeScript + Tailwind**, con soporte **ES/EN**, carruseles de proyectos, animaciones on-scroll y CV descargable.

## Requisitos
- Node.js 18+ y npm

## Desarrollo
```bash
npm install
npm run dev
```
Abre el sitio en `http://localhost:5173`.

## Build de producción
```bash
npm run build
```
Genera la carpeta `dist/` lista para subir a cualquier hosting estático.

## Preview del build
```bash
npm run preview
```

## Deploy
- **Vercel / Netlify:** conectá el repo o subí la carpeta. Framework preset: *Vite*. Build command: `npm run build`. Output: `dist`.
- **VPS (Hostinger / EasyPanel):** serví el contenido de `dist/` con Nginx o cualquier servidor estático.

> Ya se incluye una carpeta `dist/` compilada por si querés subirla directo sin compilar.

## Estructura
```
public/assets/        Imágenes de proyectos, mobile, hero y CV (PDF)
src/content.ts        Todo el contenido bilingüe (ES/EN) y datos de proyectos
src/App.tsx           Componentes y secciones
src/index.css         Sistema de diseño (tema oscuro)
```

## Editar contenido
Todo el texto y los datos viven en `src/content.ts`, con campos `{ es, en }`. Para agregar un proyecto, sumá un objeto a `projects` y poné sus imágenes en `public/assets/`.
