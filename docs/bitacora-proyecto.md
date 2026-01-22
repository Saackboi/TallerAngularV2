# Bitácora del Proyecto TallerAngularV2

## Resumen General
Este proyecto es una aplicación web de comercio electrónico construida con **Angular 21** que permite a los usuarios iniciar sesión, ver un catálogo de productos y agregarlos a un carrito. La aplicación utiliza un sistema centralizado de gestión de estado (**NgRx**) que mantiene la información sincronizada entre diferentes partes de la aplicación.

## Laboratorios Completados
- ✅ **Lab 1:** Catálogo Sincronizado (productos desde API)
- ✅ **Lab 2:** Carrito Global (estado compartido, contador, total)
- ✅ **Lab 3:** Notificaciones Automáticas (alertas que se cierran solas con switchMap)
- 📋 **Lab 4:** En desarrollo...

---

## Fase 1: Configuración Inicial y Autenticación

### ¿Qué se hizo?
Se estableció la estructura base del proyecto Angular con autenticación mediante JWT (tokens de seguridad).

### Paso a Paso:

#### 1. **Instalación de Dependencias**
Se instalaron librerías necesarias para la gestión de estado:
- **@ngrx/store**: Almacén centralizado de datos
- **@ngrx/effects**: Manejo de efectos secundarios (llamadas a API)
- **@ngrx/store-devtools**: Herramienta para debugging
- **@ngrx/router-store**: Sincronización de rutas con el estado

#### 2. **Creación del Servicio de Autenticación**
Se diseñó un servicio (`auth.service.ts`) que:
- Recibe correo y contraseña del usuario
- Los envía al API backend (.NET)
- Recibe un token de seguridad si son válidos
- Guarda el token en `localStorage` (almacenamiento del navegador)
- Permite verificar si el usuario está autenticado

#### 3. **Interceptor HTTP**
Se creó un `auth.interceptor.ts` que:
- Actúa como intermediario en todas las peticiones HTTP
- Detecta si existe un token guardado
- Automáticamente agrega el token a cada petición (`Authorization: Bearer TOKEN`)
- Esto asegura que el API sepa quién está pidiendo los datos

#### 4. **Página de Login**
Se construyó una pantalla de acceso que:
- Tiene campos para email y contraseña
- Valida que ambos campos estén llenos
- Muestra un spinner mientras se procesa
- Redirige al catálogo si es exitoso
- Muestra errores si las credenciales son inválidas

### Componentes Creados:
- **Página de Login**: Pantalla donde los usuarios ingresan sus credenciales (correo y contraseña)
- **Servicio de Autenticación**: Sistema para comunicarse con el API backend y validar usuarios
- **Interceptor de HTTP**: Una herramienta que automáticamente agrega el token de seguridad a todas las peticiones

### ¿Por qué?
La autenticación es esencial para proteger la información del usuario y asegurar que solo usuarios válidos puedan acceder a los productos.

### Resultado:
✅ Los usuarios pueden iniciar sesión y se les genera un token que se guarda de forma segura
✅ Todas las peticiones incluyen el token automáticamente
✅ El API valida y acepta las peticiones autenticadas

---

## Fase 2: Laboratorio 1 - El Catálogo Sincronizado

### Objetivo
Cargar productos desde una API externa (.NET) y mostrarlos en la pantalla, usando un sistema de estado centralizado.

### Paso a Paso:

#### 1. **Diseño del Modelo de Datos**
Se creó una interfaz `Product` que define qué información tiene cada producto:
```
- id (número identificador)
- nombre (ej: "Laptop")
- precio (ej: 1200.50)
- stock (cuántos disponibles)
- fechaCreacion (cuándo se agregó al catálogo)
```

#### 2. **Creación del Servicio de Productos**
Se diseñó `products.service.ts` que:
- Se conecta al endpoint `/api/Productos` del API .NET
- Recibe datos en formato PascalCase (como envía .NET)
- Los convierte a camelCase (como usa Angular)
- Devuelve un Observable (flujo de datos) que otros componentes pueden usar

#### 3. **Almacén de Estado (Store)**
Se configuró NgRx con:
- **Estado**: Array de productos + booleano "cargando"
- **Acciones**: 
  - `[Products List] Load Products` - Pedir que cargue
  - `[Products List/API] Load Products Success` - Éxito, aquí están los datos
  - `[Products List/API] Load Products Error` - Falló, mostrar error

#### 4. **Reductor (Reducer)**
Se creó la lógica que:
- Escucha la acción "Load Products"
- Activa el estado "cargando: true"
- Cuando llegan datos, guarda los productos y "cargando: false"
- Si hay error, desactiva "cargando" y notifica

#### 5. **Efectos (Effects)**
Se implementó un efecto que:
- Escucha cuando alguien despacha "Load Products"
- Llama automáticamente a `products.service.ts`
- Si funciona, despacha "Load Products Success" con los datos
- Si falla, despacha "Load Products Error" con el mensaje de error

#### 6. **Selectores**
Se crearon funciones que extraen información del almacén:
- `selectProducts`: Devuelve la lista completa de productos
- `selectLoading`: Devuelve si está cargando o no

#### 7. **Componente Lista de Productos**
Se creó `products-list.component.ts` que:
- En el `ngOnInit`, despacha la acción "Load Products"
- Se suscribe a `selectProducts` para obtener la lista
- Se suscribe a `selectLoading` para saber si mostrar spinner
- Usa el async pipe en el template para actualizar automáticamente

#### 8. **Header Global**
Se agregó una barra superior (`header.component.ts`) que:
- Será visible en todas las páginas
- Tiene espacio para el carrito (para la siguiente fase)
- Muestra el título de la aplicación

### ¿Qué es NgRx y por qué se usa?
NgRx es como un banco de datos de la aplicación:
- Solo hay **un único lugar** donde se guardan los productos
- Si 10 componentes necesitan datos, todos consultan el mismo lugar
- Cuando los datos cambian, todos se actualizan automáticamente
- No hay copias desactualizadas en diferentes lugares

### Características Implementadas
✅ Los productos se cargan desde el API .NET  
✅ Se muestra un spinner mientras se cargan los datos  
✅ La información es compartida entre componentes automáticamente  
✅ Si hay error, se notifica al usuario

### Resultado
Los usuarios ven la lista de productos con nombre, precio, stock y fecha de creación.
El spinner gira mientras se cargan desde el servidor.
Si la conexión falla, se muestra un mensaje de error.

---

## Fase 3: Laboratorio 2 - El Carrito Global (Estado Compartido)

### Objetivo
Permitir que los usuarios agreguen productos al carrito desde la lista y ver el contador actualizado instantáneamente en el Header.

### Paso a Paso:

#### 1. **Creación de Segundo Almacén (Carrito)**
Se diseñó un nuevo store separado del de productos:
- **Estado del Carrito**: Un array simple de productos agregados
- Se mantiene separado porque tiene su propio ciclo de vida

#### 2. **Acciones del Carrito**
Se crearon acciones específicas:
- `[Products Card] Add Product To Cart` - Usuario hace clic en "Agregar"
- `[Cart] Remove Product From Cart` - Quitar producto del carrito
- `[Cart] Clear Cart` - Vaciar todo el carrito

#### 3. **Reductor del Carrito**
Se implementó la lógica que:
- Escucha "Add Product To Cart"
- Toma el array actual de productos
- Agrega el nuevo producto **sin modificar el original** (inmutabilidad)
- Usa operador spread `[...estado, nuevoProducto]`
- Esto garantiza que el estado anterior no se corrompe

#### 4. **Selectores Inteligentes**
Se crearon dos selectores especiales:

**a) selectCartCount:**
- Toma la lista de productos del carrito
- Hace `.length` (cuenta cuántos hay)
- Devuelve el número (ej: 3)

**b) selectCartTotal (RETO SENIOR):**
- Toma la lista de productos
- Usa `.reduce()` de JavaScript para sumar todos los precios
- Formula: `total + producto.precio` para cada producto
- Devuelve el total a pagar

#### 5. **Botón Agregar al Carrito**
Se modificó el componente de productos:
- Cada producto ahora tiene un botón "🛒 Agregar al carrito"
- Al hacer clic, llama a `addToCart(product)`
- Esta función despacha la acción `addProductToCart`

#### 6. **Actualización del Header**
Se mejoró la barra superior para mostrar:
- **Icono 🛒**: Para identificar la sección del carrito
- **Contador**: Usa `selectCartCount` con async pipe
  - Si hay 0 productos: "0 productos"
  - Si hay 3: "3 productos"
- **Total**: Usa `selectCartTotal` con async pipe y pipe de moneda
  - Formatea automáticamente a dólares
  - Ej: "$125.50"

#### 7. **Cómo Funciona la Sincronización**
El flujo es casi mágico:
1. Usuario en lista hace clic → dispatches acción
2. Carrito reducer recibe → actualiza su array
3. Selectores recalculan → cuentan y suman
4. Header observa selectores → async pipe detecta cambio
5. Template se re-renderiza → nuevo contador y total
6. Todo en **milisegundos** sin recargar la página

### ¿Qué es Inmutabilidad?
En lugar de modificar un array:
```
❌ Mal: productos.push(nuevo) - Modifica el original
✅ Bien: [...productos, nuevo] - Crea uno nuevo con lo anterior + el nuevo
```
Esto es importante para que NgRx pueda detectar cambios correctamente.

### Características Implementadas
✅ Al hacer clic en un producto, se agrega al carrito  
✅ El contador en el Header se actualiza automáticamente  
✅ El total del carrito se calcula en tiempo real  
✅ Múltiples usuarios pueden agregar el mismo producto varias veces
✅ El cálculo total usa la función `.reduce()` de JavaScript

### Resultado
El carrito funciona como un almacén global - cualquier componente puede leer el carrito y actualizarse automáticamente cuando cambia.
El usuario ve el carrito como si fuera mágico - cambia sin recargar la página.

---

## Fase 4: Organización de Carpetas (Escalabilidad)

### ¿Por qué Reorganizar?
Cuando los proyectos crecen, puede haber:
- Múltiples tipos de productos (básico, deluxe, etc.)
- Diferentes vistas (lista, grid, tabla)
- Varios estados (carrito, favoritos, historial)

Sin organización clara, esto se convierte en caos.

### Paso a Paso de la Reorganización:

#### 1. **Estructura Antes**
Todo estaba un poco mezclado:
```
state/
  - products.actions.ts
  - products.reducer.ts
  - products.selectors.ts
  - products.effects.ts
  - cart.actions.ts
  - cart.reducer.ts
  - cart.selectors.ts
```

#### 2. **Problema Identificado**
- ¿Dónde va el estado de "favoritos"?
- ¿Dónde va otra vista de productos?
- Los nombres de carpetas `products` podrían confundirse

#### 3. **Estructura Después**
Se reorganizó en carpetas lógicas:
```
📁 state/
├── 📁 products-list/           (Estado de la vista lista)
│   ├── products.actions.ts
│   ├── products.reducer.ts
│   ├── products.selectors.ts
│   └── products.effects.ts
│
└── 📁 cart/                    (Estado del carrito)
    ├── cart.actions.ts
    ├── cart.reducer.ts
    └── cart.selectors.ts
```

#### 4. **Separación por Niveles**
Además se organizó todo el proyecto:
```
📁 core/                       (Compartido en toda la app)
├── auth/                      (Login, seguridad)
├── components/                (Header, Footer - globales)
└── models/                    (Interfaces compartidas)

📁 features/                   (Funcionalidades específicas)
└── products/
    ├── components/            (ProductsList)
    ├── state/                 (Gestión de estado)
    ├── services/              (Conexión con API)
    └── models/                (Interfaces de productos)
```

#### 5. **Ventajas de Esta Estructura**

| Antes | Después |
|-------|---------|
| Todo mezclado | Cada cosa en su lugar |
| Difícil de escalar | Fácil agregar features |
| Nombres confusos | Nombres descriptivos |
| Imports complicados | Rutas claras |

### Cambios de Carpetas Realizados:

1. **Productos en su Carpeta**
   - Antes: `state/products.actions.ts`
   - Ahora: `state/products-list/products.actions.ts`
   - Razón: Permite agregar luego `state/products-detail/` sin confusión

2. **Carrito en su Carpeta**
   - Antes: `state/cart.actions.ts`
   - Ahora: `state/cart/cart.actions.ts`
   - Razón: Carrito es un estado independiente

3. **Componentes en Carpetas**
   - `components/products-list/` con:
     - `products-list.component.ts`
     - `products-list.component.html`
     - `products-list.component.css`

4. **Auth Organizado**
   - `core/auth/` contiene login y servicios
   - Se puede agregar `core/auth/register/` sin problema

### Cambios de Imports Actualizados
Se corrigieron todas las rutas después de mover archivos:
- `app.config.ts`: Importaciones de reducers
- `products-list.component.ts`: Importaciones de acciones y selectores
- `header.component.ts`: Importaciones de selectores

### Resultado
✅ Estructura clara y escalable
✅ Fácil de navegar para nuevos desarrolladores
✅ Preparada para crecer sin volverse caótica
✅ Cada feature es independiente pero conectada

### Cambios Realizados
Para facilitar que el proyecto crezca en el futuro, se reorganizó la estructura:

```
📁 src/app/
├── 📁 core/                 (Funcionalidad central)
│   ├── 📁 components/
│   │   └── 📁 header/
│   ├── 📁 auth/
│   │   ├── 📁 login/
│   │   └── auth.service.ts
│   └── 📁 models/
│       └── api-response.model.ts
│
├── 📁 features/             (Características principales)
│   └── 📁 products/
│       ├── 📁 components/
│       │   └── 📁 products-list/
│       ├── 📁 state/        (Gestión de estado)
│       │   ├── 📁 products-list/
│       │   └── 📁 cart/
│       ├── 📁 models/
│       ├── 📁 services/
│       └── 📁 models/
```

### ¿Por qué esta organización?
- **Cada componente en su carpeta**: .ts (lógica), .html (diseño), .css (estilos)
- **Estados separados**: Productos y Carrito tienen sus propias carpetas
- **Core vs Features**: Core es lo compartido, Features son funcionalidades específicas
- **Fácil de expandir**: Si agregamos más features (categorías, órdenes, etc.), la estructura lo permite

---

## Fase 5: Laboratorio 3 - Notificaciones y Efectos Secundarios

### Objetivo
Implementar un sistema de alertas que se muestran automáticamente y desaparecen después de 5 segundos, demostrando cómo los Effects manejan lógica asíncrona.

### Paso a Paso:

#### 1. **Tercer Almacén de Estado (Alertas)**
Se creó un nuevo store específico para alertas:
- **Estado**: Solo guarda un mensaje de texto (o null si no hay alerta)
- **Razón**: Las alertas son independientes del carrito y los productos

#### 2. **Acciones de Alertas**
Se crearon dos acciones simples:
- `showAlert({ message })` - Recibe un mensaje y lo guarda
- `clearAlert()` - Borra el mensaje (lo pone en null)

#### 3. **Reductor de Alertas**
Se implementó la lógica:
- Cuando llega `showAlert`: Guarda el mensaje en el estado
- Cuando llega `clearAlert`: Limpia el estado (message = null)
- Es muy simple porque no hay lógica compleja

#### 4. **Selectores de Alertas**
Se creó un selector:
- `selectAlertMessage`: Extrae el mensaje del estado
- Devuelve el texto o null si no hay alerta

#### 5. **Effect Pro: Auto-Limpieza con Delay** ⭐ (Reto Senior)
Se implementó la "magia" del sistema:
```
Cuando se despacha showAlert:
1. El effect lo escucha con ofType(showAlert)
2. Espera 5 segundos con delay(5000)
3. Automáticamente despacha clearAlert()
4. La alerta desaparece sin que el usuario haga nada
```

**Lo más importante: switchMap**
- Si el usuario despacha una nueva alerta antes de los 5 segundos
- El `switchMap` cancela el efecto anterior
- Comienza uno nuevo con los 5 segundos reiniciados
- Evita acumular alertas o comportamientos extraños

#### 6. **Componente de Alerta**
Se creó `alert.component.ts` que:
- Se suscribe a `selectAlertMessage`
- Solo se muestra si el mensaje no es null (usando `*ngIf`)
- Muestra el mensaje con un diseño bonito
- Tiene un botón ✕ para cerrar manualmente
- Se anima entrando desde la derecha (slideIn)

#### 7. **Integración Global**
Se agregó el componente en:
- **app.ts**: Importado en la lista de componentes
- **app.html**: Colocado globalmente debajo del header
- **app.config.ts**: Registrado el reducer y el effect

### Características Implementadas
✅ Las alertas se muestran en la esquina superior derecha  
✅ Desaparecen automáticamente después de 5 segundos  
✅ Si aparece una nueva antes de 5 segundos, se reinicia el contador  
✅ El usuario puede cerrar manualmente haciendo clic en ✕  
✅ Animación suave de entrada/salida  
✅ Compatible con dispositivos móviles

### Integración: Alerta al Agregar al Carrito
Se actualizó `products-list.component.ts` para mostrar una alerta automáticamente cuando el usuario agrega un producto:
```typescript
addToCart(product: Product): void {
  this.store.dispatch(addProductToCart({ product }));
  this.store.dispatch(showAlert({ message: `✓ "${product.nombre}" agregado al carrito` }));
}
```

Ahora cuando el usuario hace clic en "Agregar al carrito":
1. El producto se agrega inmediatamente (acción: addProductToCart)
2. Una alerta verde-azul aparece mostrando "✓ [Producto] agregado al carrito"
3. El contador del carrito en el header se actualiza
4. La alerta desaparece automáticamente en 5 segundos
5. Si el usuario agrega otro producto antes de 5 segundos, el contador reinicia

### Cómo Usarlo en Otros Componentes

Desde cualquier componente, para mostrar una alerta:
```typescript
import { showAlert } from '../../core/state/alerts/alerts.actions';

this.store.dispatch(showAlert({ message: 'Tu mensaje aquí' }));
```

### ¿Qué son los Effects?
Un Effect es como un "asistente" que:
- Escucha acciones específicas
- Realiza tareas asíncronas (esperar, llamar API, etc.)
- Despacha nuevas acciones basadas en el resultado

En este caso:
- Escucha `showAlert`
- Espera 5 segundos
- Despacha `clearAlert` automáticamente

### ¿Qué es switchMap?
Es un operador de RxJS que:
- Si llega un nuevo evento mientras se está procesando otro
- Cancela el anterior y comienza con el nuevo
- Perfecto para búsquedas, carrito temporal, alertas, etc.

### Resultado
Un sistema profesional de notificaciones que:
- Se muestra automáticamente
- Se limpia solo después de 5 segundos
- Es reutilizable desde cualquier parte de la app
- Demuestra el poder de los Effects en NgRx

### APIs Utilizadas
- **Backend**: API .NET en localhost:7189
- **Autenticación**: JWT (JSON Web Tokens)

### Flujo de Datos Completo
```
1. Usuario ingresa credenciales → Login Component
2. Se envía al API → Auth Service
3. API devuelve token → Se guarda en localStorage
4. Token se agrega automáticamente a peticiones → Auth Interceptor
5. Usuario ve productos → Products Service trae datos del API
6. Datos se guardan en Store (NgRx) → Todos acceden a ellos
7. Usuario agrega producto → Action "Agregar al Carrito"
8. Carrito se actualiza → Header muestra cambios automáticamente
```

---

## Logros Alcanzados

| Requisito | Estado | Ubicación |
|-----------|--------|-----------|
| Sistema de login | ✅ Completo | `core/auth/login/` |
| Carga de productos desde API | ✅ Completo | `features/products/state/products-list/` |
| Spinner de carga | ✅ Completo | `features/products/components/products-list/` |
| Carrito global | ✅ Completo | `core/state/cart/` |
| Contador de carrito | ✅ Completo | `core/components/header/` |
| Total del carrito | ✅ Completo | `core/state/cart/cart.selectors.ts` |
| Estructura escalable | ✅ Completo | Todas las carpetas organizadas |

---

## Próximos Pasos Sugeridos

1. **Página de Carrito Detallada**: Mostrar todos los productos con opción de remover
2. **Proceso de Checkout**: Formulario para confirmar la compra
3. **Historial de Órdenes**: Ver compras anteriores del usuario
4. **Filtros y Búsqueda**: Encontrar productos por categoría
5. **Notificaciones**: Mostrar mensajes cuando se agrega al carrito

---

## Decisiones Técnicas Importantes

### 1. **NgRx para Estado Centralizado**
En lugar de que cada componente maneje su propia información, usamos un almacén central. Esto garantiza que todos vean lo mismo y es más fácil de mantener.

### 2. **Autenticación con JWT**
Los tokens JWT son seguros y permiten que el servidor valide al usuario sin guardar sesiones.

### 3. **Interceptores HTTP**
En lugar de agregar el token a cada petición manualmente, los interceptores lo hacen automáticamente.

### 4. **Componentes Standalone**
Cada componente es independiente - no necesita módulos, lo que simplifica el código.

### 5. **Separación de Carpetas**
Cada feature tiene su propia carpeta con componentes, servicios y estado. Esto evita confusiones cuando el proyecto crece.

---

## Conclusión

Se ha construido una aplicación funcional de comercio electrónico con:
- ✅ Sistema de autenticación seguro
- ✅ Catálogo de productos dinámico
- ✅ Carrito global y compartido
- ✅ Estructura de código escalable y mantenible
- ✅ Comunicación eficiente con API backend

La arquitectura permite que el proyecto crezca sin que el código se vuelva caótico, y el uso de NgRx garantiza que el estado siempre sea consistente.
