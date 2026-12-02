# HANDOFF Semana 07: Persistencia local

> Documento autocontenido. Leer junto a `HANDOFF-week-06.md`.

## 1. Contexto

- **Proyecto:** Sala Arcade (React Native, Expo SDK 57, TypeScript). Dominio: machines, tokens, players, maintenance.
- **Repo:** https://github.com/moraescobarceleste/sala-arcade-rn
- **Ramas:** `main` (README), `week-01` a `week-07`, encadenadas (no se fusionan a `main`).
- **Reglas:** paso a paso, pnpm con versiones exactas, conventional commits, un handoff por semana. Alias `@/` apunta a `src/`.
- **Entorno:** Windows, VS Code, la app se ejecuta con **Expo Go** en el celular (sin build nativo).

## 2. Dependencias nuevas (versión exacta)

```
@react-native-async-storage/async-storage 2.2.0
```

## 3. Decisión principal: AsyncStorage en lugar de MMKV

La guía pide MMKV para las preferencias, pero MMKV necesita código nativo y no funciona en Expo Go. Como la app se prueba en Expo Go, las preferencias se guardan con un store de Zustand con `persist` sobre AsyncStorage. El hook `usePreferences` expone la misma interfaz que pediría la versión con MMKV, así que migrar después solo cambia `usePreferencesStore.ts`.

## 4. Cambios de la semana

```
src/store/usePreferencesStore.ts   Zustand + persist (AsyncStorage): sortOrder, compactMode y simulateOffline (este último no se guarda)
src/hooks/usePreferences.ts        hook con sortOrder, compactMode y sus setters
src/screens/SettingsScreen.tsx     selector de orden, switch de modo compacto y switch "Simular sin conexión"; guardan al instante
src/navigation/*                   pestaña Ajustes (RootTabParamList.Settings)
src/data/labels.ts                 SORT_LABEL
src/utils/sort.ts                  sortMachines por nombre, zona o fichas
src/components/ItemCard.tsx        prop compact (imagen pequeña, sin fecha de revisión)
src/screens/HomeScreen.tsx         aplica orden y modo compacto; banner "Mostrando datos sin red"
src/storage/machinesCache.ts       save/load de la lista en AsyncStorage
src/api/machines.ts                fetchMachinesWithCache y fetchMachine con respaldo en caché
src/hooks/useMachines.ts           useMachines devuelve data y fromCache
src/api/client.ts                  el adaptador simulado falla con ERR_NETWORK si simulateOffline está activo
```

## 5. Decisiones

- Con red, la lista se guarda en caché en cada petición; sin red se lee la última copia y Home muestra un banner.
- Crear una máquina exige red: sin conexión muestra el error del formulario.
- La caché guarda la referencia de imagen de cada máquina (funciona con la API simulada; con una API real se guardarían URLs).
- `simulateOffline` no se persiste: la app siempre arranca con red.

## 6. Checklist

- [ ] MMKV (no aplica en Expo Go; sustituido por AsyncStorage)
- [x] Hook `usePreferences` con 2 preferencias persistentes (`sortOrder`, `compactMode`)
- [x] `SettingsScreen` que guarda en tiempo real, sin botón de guardar
- [x] Home aplica `sortOrder` y `compactMode`
- [x] Extra: caché offline de la lista con AsyncStorage
- [x] Extra: banner "Mostrando datos sin red"
- [ ] Extra: SecureStore para un dato sensible
- [ ] Extra: tercera preferencia `itemsPerPage`
- [ ] Verificado en el celular (completar tras probar)

## 7. Siguiente: Semana 08 (autenticación)

```
git checkout -b week-08 week-07
```