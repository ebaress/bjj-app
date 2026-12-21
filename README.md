# BJJ App

Base de la nueva aplicación de Brazilian Jiu-Jitsu: acceso y consulta del catálogo de posiciones existente en Supabase.

## Estado

Esta primera entrega es **parcial**. No modifica la base de datos. El editor de catálogo, el modelo ampliado y los combos privados todavía no están implementados. Antes de conectarla a producción es imprescindible revisar el esquema, las políticas RLS, los permisos de Storage y las cuotas de Supabase. Una ruta protegida en el navegador no protege los datos de la API.

La aplicación necesita conexión para iniciar sesión y consultar datos. Su configuración PWA permite instalarla en navegadores compatibles, pero no ofrece un catálogo sin conexión.

## Demostración local

Para probar la interfaz sin Supabase:

```sh
npm ci
VITE_DEMO_MODE=true npm run dev
```

La demo muestra 12 posiciones ficticias e ilustraciones decorativas locales, no fotografías ni instrucciones técnicas. Es pública y no requiere ni simula inicio de sesión; no contiene datos reales, guardado ni edición. El modo normal sigue requiriendo autenticación y configuración de Supabase.

## Desarrollo

Requiere Node.js 22.13+ (o versiones compatibles indicadas en `package.json`) y npm. Instalar dependencias con `npm ci`. Copiar `.env.example` a `.env.local` y establecer la URL y la clave **publicable** de un proyecto Supabase autorizado. Nunca añadir una clave secreta o de servicio al frontend, al repositorio ni a un archivo `VITE_*`. Usar preferentemente un proyecto de prueba dentro de la cuota gratuita.

```sh
npm run dev
npm run check
```

La consulta de catálogo espera la tabla existente `positions` con los campos `id`, `name_es`, `name_en`, `name_jp`, `image`, `image_thumb`, `video` y `tips`; su existencia y permisos reales deben verificarse antes de usarla. La búsqueda inicial es por nombre en español.

La URL base de despliegue puede establecerse al compilar con `VITE_BASE_PATH`, por ejemplo `/bjj-app/`. El router usa rutas con `#` para que la recarga funcione en hosts estáticos. El workflow de comprobaciones usa un runner estándar de GitHub en el repositorio público, sin almacenar artefactos ni cachés.

### Publicación manual en GitHub Pages

El workflow `Publicar PWA` solo se ejecuta manualmente y permite elegir `demo` (datos locales públicos, sin login) o `real` (Supabase). En **Settings → Pages**, selecciona **GitHub Actions** como fuente. Para `demo` no hacen falta secretos ni configurar Supabase.

Para `real`, crea antes en **Settings → Secrets and variables → Actions** estos secretos del repositorio:

- `VITE_SUPABASE_URL`: URL del proyecto Supabase.
- `VITE_SUPABASE_PUBLISHABLE_KEY`: clave `sb_publishable_...` o clave `anon` pública del cliente.

No uses nunca `service_role`, `sb_secret_...` ni otra clave secreta en el cliente. Estas credenciales públicas se incorporan al JavaScript publicado: la seguridad de los datos debe estar aplicada mediante RLS y políticas de Storage en Supabase. Ejecuta **Actions → Publicar PWA → Run workflow** y selecciona el modo deseado. Cada publicación sustituye la anterior. Si la publicación termina correctamente, la URL será `https://ebaress.github.io/bjj-app/`. Comprueba en Supabase el acceso autorizado antes de publicar la versión real.

## Próximos pasos

Revisar el esquema y las políticas del Supabase actual; acordar copia y plan de migración no destructivo; implementar el catálogo normalizado, idiomas, administración y combos con permisos y operaciones atómicas en el servidor. No realizar cambios en producción sin aprobación.
