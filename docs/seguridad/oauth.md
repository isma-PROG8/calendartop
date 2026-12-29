# Flujo OAuth 2.0 en CalendarTop

## Qué es OAuth

OAuth 2.0 es un estándar que permite entrar en una aplicación usando la cuenta que ya tienes en otra, como GitHub o Google. En CalendarTop he usado GitHub.

Ventajas para el usuario:

- No tiene que crear otra cuenta, inventar otra contraseña ni verificar su email.
- CalendarTop nunca ve ni guarda su contraseña de GitHub.
- Aprovecha la seguridad de GitHub al identificarse, por ejemplo la verificación en dos pasos.

En realidad, OAuth se creó para dar permisos ("dejo que esta aplicación lea mi nombre y mi email"), y el inicio de sesión se apoya en eso. En el proyecto, NextAuth se encarga de seguir todo el proceso.

## Qué pasa al pulsar "Iniciar sesión con GitHub"

1. **CalendarTop manda al usuario a GitHub.** En la dirección va el Client ID, que le dice a GitHub qué aplicación lo pide.
2. **El usuario se identifica en GitHub y autoriza la aplicación.** Escribe su contraseña en la web de GitHub, no en la nuestra. Si ya tenía la sesión abierta, no se la pide.
3. **GitHub lo devuelve a CalendarTop con un código temporal.** Llega a la callback URL: `/api/auth/callback/github`. El código caduca en unos minutos y solo sirve una vez.
4. **El servidor cambia el código por un token de acceso.** Envía a GitHub el código, el Client ID y el Client Secret, sin pasar por el navegador.
5. **El servidor pide los datos del usuario.** Con el token, NextAuth obtiene su nombre, email y avatar.
6. **NextAuth crea la sesión.** Guarda esos datos en un token JWT cifrado, dentro de una cookie. El navegador la envía en cada petición y el usuario ya no tiene que volver a entrar en cada página.

## Por qué GitHub devuelve un código y no el token

La vuelta a CalendarTop pasa por el navegador, y la URL queda a la vista, por ejemplo en el historial. Si el token viajara ahí, alguien podría copiarlo y usarlo. El código solo no sirve: para canjearlo hace falta el Client Secret, que solo tiene el servidor.

## Cómo se protegen las claves y la sesión

- **Client Secret (`GITHUB_SECRET`):** solo está en el servidor. En el navegador cualquiera podría verlo y hacerse pasar por CalendarTop ante GitHub.
- **`NEXTAUTH_SECRET`:** es la clave que cifra la sesión. Sin ella no se puede leer ni falsificar.
- **Cookie `HttpOnly`:** el JavaScript de la página no puede leerla, así que un script malicioso no puede copiar la sesión.
- **Variables de entorno:** las claves están en `.env.local`, que no se sube a GitHub. En el repositorio solo está `.env.example`, sin valores.