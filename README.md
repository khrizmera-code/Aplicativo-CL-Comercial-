# Desvinculación del Servicio Público de Aseo

- `index.html`: módulo de firma (enlace `?c=codigo`).
- `admin.html`: módulo administrador (documentos firmados y generación de enlaces).

## Instalar
1. Cree un proyecto en supabase.com.
2. En `supabase.sql` cambie CORREO_ADMIN por su correo (en minúsculas) y ejecútelo en SQL Editor.
3. Authentication → Users → Add user: ese correo y una contraseña fuerte (marque Auto Confirm).
4. En los ajustes de Authentication desactive el registro de usuarios nuevos (Allow new users to sign up).
5. Copie la URL y la clave anon/publishable en `config.js`. Nunca la service_role/secret.
6. Publique desde un repositorio privado (Cloudflare Pages o Netlify).

## Usar
Entre en `https://SU-USUARIO.github.io/SU-REPOSITORIO/admin.html`, genere el enlace, suba el `.json` a `clientes/` y comparta el enlace.

## Pendiente
- Revisar el texto en `carta.js`: "Ley 142 de 1944" debe ser 1994.
- El envío es abierto: revise que cada firma corresponda al suscriptor. Los datos de `clientes/*.json` son visibles para quien tenga el enlace.
