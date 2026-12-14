# Frontend de PetHealth

Aplicación web en Angular para hacer seguimiento de la salud y el cuidado de las
mascotas. El frontend permite gestionar mascotas, registrar peso y comidas,
consultar el diario alimentario y acceder al perfil de cada animal.

Versiones disponibles: [English](README.md) | [Portugués](README.pt.md)

## Funcionalidades

- Registro e inicio de sesión con Google Authentication/Firebase
- Configuración inicial de la mascota
- Cambio entre varias mascotas
- Panel con resumen de peso y consumo diario
- Historial de peso
- Registro de comidas y datos de salud
- Catálogo de alimentos y plan alimentario diario
- Perfil de la mascota, personalización y preferencias de tema
- Interfaz en portugués, inglés y español
- Persistencia local en el navegador con `localStorage`

## Tecnologías

- Angular 22
- TypeScript 6
- RxJS 7
- Firebase Authentication
- Angular Router
- `@ngx-translate/core`
- SCSS
- Vitest

## Requisitos

- Node.js y npm
- Proyecto configurado en Firebase Authentication
- API de PetHealth disponible en `http://localhost:3000`

## Instalación

```bash
npm install
```

Copie el archivo de ejemplo y complete los datos de la aplicación web de Firebase:

**Símbolo del sistema de Windows**

```bash
copy .env.example .env
```

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

Complete `.env`:

```dotenv
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
```

La configuración de Firebase se incluye públicamente en el bundle del frontend.
Restrinja el uso de la clave en Google Cloud Console y habilite el proveedor de
Google en Firebase Authentication. Nunca agregue credenciales de administrador
ni archivos de cuentas de servicio.

Antes de `npm start`, `npm run build`, `npm run watch` y `npm test`, el script
`scripts/generate-firebase-config.mjs` genera
`src/app/core/services/firebase-config.generated.ts` a partir de `.env`.

## Ejecución local

Con la API ejecutándose en el puerto `3000`, inicie el frontend:

```bash
npm start
```

Abra `http://localhost:4200/`.

El proxy de Angular CLI configurado en `proxy.conf.json` reenvía las solicitudes
`/api/*` a `http://localhost:3000`.

## Scripts

```bash
npm start        # Genera la configuración de Firebase e inicia el servidor
npm run build    # Genera la configuración y crea el build de producción
npm run watch    # Genera la configuración y inicia el build en modo watch
npm test         # Genera la configuración y ejecuta las pruebas unitarias
npm run ng -- <comando>
                 # Ejecuta comandos de Angular CLI
```

## Rutas

| Ruta | Página |
| --- | --- |
| `/` | Panel principal |
| `/welcome` | Pantalla de bienvenida |
| `/login` | Inicio de sesión |
| `/register` | Registro |
| `/setup` | Configuración de la primera mascota |
| `/pets/new` | Agregar otra mascota |
| `/weight` | Seguimiento de peso |
| `/records/new` | Nuevo registro |
| `/food-diary` | Diario alimentario |
| `/foods` | Alimentos |
| `/profile` | Perfil |
| `/profile/customization` | Personalización de la mascota |

## Estructura del proyecto

```text
src/
  app/
    core/
      components/   # Componentes compartidos
      models/       # Tipos y modelos de datos
      services/     # API, autenticación, estado y tema
      utils/        # Utilidades compartidas
    features/
      auth/         # Bienvenida, inicio de sesión y registro
      dashboard/    # Resumen principal
      food-diary/   # Historial de alimentación
      foods/        # Catálogo de alimentos
      pet-customization/ # Configuración de la mascota
      profile/      # Perfil y preferencias
      records/      # Formularios de registros
      weight/       # Seguimiento del peso
  public/
    i18n/           # Archivos de traducción
    images/         # Imágenes públicas
```

## API y autenticación

Los métodos del frontend usan `HttpClient` con rutas relativas `/api`. El
`firebaseAuthInterceptor` agrega el token de Firebase en el header
`Authorization: Bearer <token>` de las solicitudes.

1. El usuario inicia sesión con Google a través de Firebase.
2. El frontend obtiene el ID token de la sesión actual.
3. El interceptor envía el token en las solicitudes a `/api/*`.
4. El proxy reenvía las solicitudes a la API en el puerto `3000`.

## Pruebas

```bash
npm test
```

Las pruebas usan Vitest a través de Angular CLI.

## Build de producción

```bash
npm run build
```

Los artefactos optimizados se generan en `dist/pet-health/browser/`.
