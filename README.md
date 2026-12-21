# BJJ App

Base de la nueva aplicación de Brazilian Jiu-Jitsu: acceso y consulta del catálogo de posiciones existente en Supabase.

## Estado

Esta primera entrega es **parcial**. No modifica la base de datos. El editor de catálogo, el modelo ampliado y los combos privados todavía no están implementados. Antes de conectarla a producción es imprescindible revisar el esquema, las políticas RLS, los permisos de Storage y las cuotas de Supabase. Una ruta protegida en el navegador no protege los datos de la API.

La aplicación necesita conexión para iniciar sesión y consultar datos. Su configuración PWA permite instalarla en navegadores compatibles, pero no ofrece un catálogo sin conexión.

## Desarrollo

Requiere Node.js 22.13+ (o versiones compatibles indicadas en `package.json`) y npm. Instalar dependencias con `npm ci`. Copiar `.env.example` a `.env.local` y establecer la URL y la clave **publicable** de un proyecto Supabase autorizado. Nunca añadir una clave secreta o de servicio al frontend, al repositorio ni a un archivo `VITE_*`. Usar preferentemente un proyecto de prueba dentro de la cuota gratuita.

```sh
npm run dev
npm run check
```

La consulta de catálogo espera la tabla existente `positions` con los campos `id`, `name_es`, `name_en`, `name_jp`, `image`, `image_thumb`, `video` y `tips`; su existencia y permisos reales deben verificarse antes de usarla. La búsqueda inicial es por nombre en español.

La URL base de despliegue puede establecerse al compilar con `VITE_BASE_PATH`, por ejemplo `/bjj-app/`. El router usa rutas con `#` para que la recarga funcione en hosts estáticos. El workflow de comprobaciones usa un runner estándar de GitHub en el repositorio público, sin almacenar artefactos ni cachés. No se configura ni ejecuta ningún despliegue automáticamente.

## Próximos pasos

Revisar el esquema y las políticas del Supabase actual; acordar copia y plan de migración no destructivo; implementar el catálogo normalizado, idiomas, administración y combos con permisos y operaciones atómicas en el servidor. No realizar cambios en producción sin aprobación.
