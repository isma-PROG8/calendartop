# CalendarTop

Demo de una aplicación con un calendario personal, creada para aprender autenticación en Next.js. El calendario solo se puede ver después de identificarse, con GitHub o con email y contraseña. Una vez dentro, se elige un día y se añaden notas.

**Aplicación:** https://calendartop.vercel.app

## Funcionalidades

- Página de inicio pública.
- Inicio de sesión con GitHub (OAuth).
- Registro e inicio de sesión con email y contraseña (Firebase Authentication).
- Dashboard privado, protegido en el servidor.
- Nombre, email y avatar del usuario, y botón para cerrar sesión.
- Calendario con notas por día.

Las notas son una demostración: no se guardan, así que se borran al recargar la página o cerrar sesión.

## Tecnologías

- Next.js 16 y TypeScript
- NextAuth v4
- Firebase Authentication
- Tailwind CSS y Shadcn UI
- Vercel

## Decisiones técnicas

- **Next.js 16 en lugar de la 15.** Es la versión actual, la que se usaría en un proyecto nuevo. Por eso el middleware se llama `proxy.ts` en vez de `middleware.ts`, aunque funciona igual, y la parte del dashboard que lee la sesión va dentro de `<Suspense>`.
- **NextAuth v4.** Es la versión estable y es compatible con Next.js 16. La v5 sigue en beta.
- **`authOptions` en `src/lib/auth.ts`.** Next.js no permite exportar la configuración desde `route.ts`, así que está en un archivo aparte, que usan la ruta de la API y el dashboard.

## Estructura

```text
src/
├── app/
│   ├── api/auth/[...nextauth]/   Endpoints de NextAuth
│   ├── dashboard/                Zona privada
│   ├── login/                    Inicio de sesión
│   ├── register/                 Registro
│   └── page.tsx                  Página de inicio
├── components/                   Formularios, barra y calendario
├── lib/
│   ├── auth.ts                   Configuración de NextAuth
│   └── firebase.ts               Conexión con Firebase
└── proxy.ts                      Protección de /dashboard
```

## Instalación

1. Clonar el repositorio e instalar las dependencias:

```bash
git clone https://github.com/isma-PROG8/calendartop.git
cd calendartop
npm install
```

2. Copiar `.env.example` como `.env.local` y rellenar los valores:

| Variable | De dónde sale |
|---|---|
| `GITHUB_ID` y `GITHUB_SECRET` | OAuth App de GitHub |
| `NEXTAUTH_SECRET` | Texto aleatorio generado en la terminal |
| `NEXTAUTH_URL` | `http://localhost:3000` en local |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Configuración del proyecto de Firebase |

3. Arrancar la aplicación:

```bash
npm run dev
```

## Documentación de seguridad

- [Flujo OAuth 2.0](docs/seguridad/oauth.md)
- [Protección de rutas](docs/seguridad/middleware.md)
- [Contraseñas y credenciales](docs/seguridad/credenciales.md)