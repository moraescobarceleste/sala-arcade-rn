# HANDOFF Semana 08: Autenticación con JWT

> Documento autocontenido. Leer junto a `HANDOFF-week-07.md`.

## 1. Contexto

- **Proyecto:** Sala Arcade (React Native, Expo SDK 57, TypeScript). Dominio: machines, tokens, players, maintenance.
- **Repo:** https://github.com/moraescobarceleste/sala-arcade-rn
- **Ramas:** `main` (README), `week-01` a `week-08`, encadenadas (no se fusionan a `main`).
- **Reglas:** paso a paso, pnpm con versiones exactas, conventional commits, un handoff por semana. Alias `@/` apunta a `src/`.
- **Entorno:** Windows, VS Code, la app se ejecuta con **Expo Go** en el celular. Esta semana funciona sin build nativo, porque SecureStore no lo necesita.

## 2. Dependencias nuevas (versión exacta)

```
expo-secure-store 57.0.4
```

También se agregó el plugin `expo-secure-store` en `app.json`.

## 3. Cambios de la semana

```
src/storage/tokenStorage.ts        saveTokens, getTokens y clearTokens sobre SecureStore (claves auth.accessToken y auth.refreshToken)
src/api/authClient.ts              cliente Axios aparte con baseURL https://dummyjson.com (la API simulada de máquinas no cambia)
src/api/auth.ts                    loginRequest, refreshRequest, fetchMe y getAuthErrorMessage; constante ACCESS_TOKEN_MINUTES = 60
src/api/authInterceptors.ts        interceptor de petición (agrega el Bearer) y de respuesta (401 -> refresh -> reintento)
src/store/useAuthStore.ts          Zustand: user, isAuthenticated, isRestoring, login, logout y restoreSession
src/schemas/authSchema.ts          loginSchema con Zod (usuario mínimo 3, contraseña mínimo 6)
src/screens/LoginScreen.tsx        formulario con React Hook Form + Zod, spinner y mensaje de error
src/screens/ProfileScreen.tsx      datos del usuario, saldo y favoritas del dominio, botón Cerrar sesión
src/navigation/types.ts            AuthStackParamList y pestaña Profile
src/navigation/RootNavigator.tsx   Login si no hay sesión, pestañas si la hay; spinner mientras se restaura la sesión
```

## 4. Decisiones

- Backend de prueba: `dummyjson.com/auth` con el usuario `emilys` y la contraseña `emilyspass`.
- Los tokens viven solo en SecureStore, nunca en AsyncStorage.
- No se persiste el usuario con `persist`: al abrir la app, `restoreSession` lee los tokens y pide `/auth/me`. Si el servidor rechaza los tokens se borran; si no hay red se conservan.
- El refresh es de un solo vuelo: varias peticiones con 401 a la vez comparten un único refresh. Si el refresh falla, se borran los tokens y se cierra la sesión.
- El interceptor se registra al importar `authInterceptors.ts`, que importa el store; el store le pasa el manejador de sesión expirada para evitar una dependencia circular.
- Para probar el refresh, `ACCESS_TOKEN_MINUTES` se baja temporalmente a 1; el valor final es 60.
- La navegación cambia sola al cambiar `isAuthenticated`, sin navegar a mano entre login y app.

## 5. Checklist

- [x] Tokens en SecureStore
- [x] `loginRequest` con `POST /auth/login`
- [x] LoginScreen con RHF + Zod y errores visibles
- [x] `useAuthStore` con `login`, `logout` y `restoreSession`
- [x] Navegación condicional Auth / App
- [x] ProfileScreen con datos del usuario y botón de logout
- [x] HomeScreen adaptado al dominio (máquinas)
- [x] Extra: refresh de tokens y interceptor 401
- [x] Extra: perfil con datos del dominio (saldo y favoritas)
- [ ] Extra: RegisterScreen y registro
- [ ] Extra: logout desde cualquier pantalla
- [ ] Ejercicio 02 OAuth PKCE (requiere build nativo)
- [ ] Verificado en el celular (completar tras probar)

## 6. Siguiente: Semana 09 (animaciones básicas)

```
git checkout -b week-09 week-08
```
