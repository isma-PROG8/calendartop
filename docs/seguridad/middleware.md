# Proteger rutas: middleware frente a useEffect

En CalendarTop, `/dashboard` es privado: solo se puede ver con la sesión iniciada. La protección está en `src/proxy.ts`, que es el nombre que tiene el middleware desde Next.js 16.

## Protección en el middleware (servidor)

El middleware se ejecuta en el servidor, antes de cargar la página:

1. Alguien pide `/dashboard`.
2. El middleware comprueba si tiene una sesión válida.
3. Si no la tiene, responde con una redirección a `/login?callbackUrl=/dashboard`. La página privada ni se genera ni se envía.
4. Si la tiene, le deja pasar.

`callbackUrl` guarda la página que quería ver el usuario, para llevarlo allí después de iniciar sesión.

## Protección en un useEffect (cliente)

Un `useEffect` se ejecuta en el navegador, después de pintar la página:

1. Alguien pide `/dashboard`.
2. El servidor le envía la página sin comprobar nada.
3. El navegador la muestra.
4. Entonces se ejecuta el `useEffect`, ve que no hay sesión y lo manda al login.

## Comparación

| | Middleware | useEffect |
|---|---|---|
| Dónde se ejecuta | En el servidor | En el navegador |
| Cuándo comprueba la sesión | Antes de enviar la página | Después de mostrarla |
| Qué recibe quien no tiene sesión | Solo la redirección | La página y su código |
| Se puede saltar desde el navegador | No | Sí |

## Riesgos de proteger solo en el cliente

- **La página ya se ha enviado.** Aunque se vea un instante, su contenido y su código se pueden consultar con las herramientas del navegador (F12).
- **La comprobación se puede saltar.** El navegador lo controla el visitante: puede desactivar JavaScript, y entonces el `useEffect` no se ejecuta, o modificar el código.
- **Parpadeo.** El usuario ve la página privada un momento antes de que lo manden al login.

Comprobar la sesión en el cliente sirve para mejorar la experiencia, por ejemplo mostrando un botón u otro, pero no es una medida de seguridad.

## Conclusión

La seguridad tiene que estar en el servidor. En CalendarTop, el middleware es la primera barrera. Además, el servidor debe comprobar la sesión cada vez que lea o guarde datos privados, para no depender de una sola protección.