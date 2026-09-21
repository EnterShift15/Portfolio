# Puesta en marcha del panel de administración

El portfolio ahora tiene un panel en **/admin** para cargar y editar proyectos, experiencias, skills, servicios, tecnologías, académicos, "sobre mí" y contacto. Los datos se guardan en **MongoDB Atlas** y las imágenes en **Vercel Blob**. Todo corre en Vercel (sin VPS).

Seguí estos pasos una sola vez.

## 1) Subir el código a GitHub
El repo `EnterShift15/Portfolio` ya está conectado a Vercel. Falta subir este proyecto. En la carpeta `portfolio-react`:

```bash
git init
git add .
git commit -m "Panel de administración + contenido dinámico"
git branch -M main
git remote add origin https://github.com/EnterShift15/Portfolio.git
git push -u origin main
```
Si el repo ya tenía algo y te rechaza el push, usá `git push -u origin main --force` (reemplaza el contenido).

> En Vercel, si el proyecto no buildea, revisá en **Settings → General → Root Directory** que apunte a donde está `package.json` (si subiste solo el contenido de `portfolio-react`, dejalo vacío).

## 2) MongoDB Atlas
1. En tu cluster, **Database Access** → creá un usuario con contraseña (anotala).
2. **Network Access** → **Add IP Address** → **Allow access from anywhere** (`0.0.0.0/0`). Vercel necesita esto para conectarse.
3. Armá tu connection string real reemplazando usuario y contraseña:
   `mongodb+srv://TU_USUARIO:TU_PASSWORD@n8n.rn73m93.mongodb.net/?appName=N8N`

## 3) Vercel Blob (imágenes)
En tu proyecto de Vercel → **Storage** → **Create Database** → **Blob** → conectalo al proyecto. Esto crea sola la variable `BLOB_READ_WRITE_TOKEN`.

## 4) Variables de entorno en Vercel
Project → **Settings → Environment Variables**. Agregá (para Production y Preview):

| Nombre | Valor |
|---|---|
| `MONGODB_URI` | tu connection string real del paso 2 |
| `MONGODB_DB` | `Portfolio` |
| `JWT_SECRET` | una clave random larga (ej. generá una en https://generate-secret.vercel.app/32) |
| `ADMIN_PASSWORD` | la contraseña con la que vas a entrar al panel |

`BLOB_READ_WRITE_TOKEN` ya la puso Vercel sola en el paso 3.

## 5) Deploy y carga inicial
1. Volvé a deployar (Vercel lo hace solo al pushear, o **Redeploy** desde el dashboard).
2. Entrá a `https://TU-DOMINIO.vercel.app/admin`, poné tu `ADMIN_PASSWORD`.
3. Tocá **"Cargar contenido inicial"** una vez: copia todo el contenido actual del portfolio a la base para que puedas editarlo.
4. Editá lo que quieras y guardá. Los cambios aparecen en el portfolio al recargar.

## Cómo funciona
- El portfolio lee el contenido de `/api/content`. Si la base está vacía o la API falla, usa el contenido por defecto que ya viene en el código (nunca se rompe).
- Las imágenes que subís desde el panel van a Vercel Blob y quedan con una URL pública.
- El panel está protegido: solo entra quien sabe la `ADMIN_PASSWORD`.

## Seguridad
- Nunca subas tus contraseñas al repo: viven solo como variables de entorno en Vercel.
- Si querés cambiar la contraseña del panel, cambiá `ADMIN_PASSWORD` en Vercel y redeployá.
