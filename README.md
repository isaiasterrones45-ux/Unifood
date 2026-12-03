# UniFood (Expo SDK 58)

Instalación, en la terminal dentro de esta carpeta, uno por uno:

```
npm install
npx expo install react react-native expo-router react-native-screens react-native-safe-area-context expo-linking expo-constants expo-status-bar expo-document-picker @expo/vector-icons
npx expo start -c
```

No se agregó ninguna dependencia nueva en esta versión.

## Cómo probar el flujo completo
1. Entra como **Alumnos**, agrega productos al carrito y paga.
2. Regresa al inicio y entra a **Cafetería** (PIN de prueba: `1234`).
3. En **Pedidos** acepta, marca como listo y entrega. El alumno ve el cambio en "Mis pedidos".
4. En **Productos** marca algo como agotado o en promoción y míralo reflejado en la app del alumno.

Todo vive en memoria (`data/store.tsx`): sirve en el mismo dispositivo/sesión.
Para que alumno y cafetería funcionen en teléfonos distintos se necesita un backend (Firebase / Supabase).
