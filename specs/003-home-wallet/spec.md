# Especificación de Funcionalidad: Pantalla de Inicio (Home) de la Billetera Virtual

**Feature Branch**: `003-home-wallet`  
**Creado**: 2026-06-07  
**Estado**: Borrador  
**Entrada**: "Crea la página de home de la aplicación KynWallet utilizando como diseño el frame de Figma: https://www.figma.com/design/f7uDsv8sh6ZOtK2OitTqtg/Billetera-Virtual---Prototipos?node-id=13-2 En caso de fallar el MCP de Figma usa la imagen `specs/03 · Home — Desktop.png` de referencia."

> **Nota sobre la referencia visual**: La fuente de verdad visual es, **prioritariamente, el MCP de Figma** (frame `13:2`, archivo `f7uDsv8sh6ZOtK2OitTqtg`). Durante la redacción de esta especificación el MCP de Figma **no fue accesible** (mismo límite de cuota/acceso del plan *Starter* / asiento *View* observado en la feature `002-registro-wallet`; UUID de depuración `e2316a92-de48-464d-962f-be0c607bb95b`). Por ello se utilizó como **referencia de respaldo la imagen del diseño adjunta por el usuario** (`specs/03 · Home — Desktop.png`). El conjunto de secciones, textos y elementos descritos en esta especificación se confirmó a partir de dicha imagen. Los tokens exactos (valores hex, espaciados, tipografía) **DEBERÍAN reverificarse contra Figma durante `/speckit-plan`** cuando se restablezca el acceso.

## Clarifications

### Session 2026-06-07

- Q: ¿De dónde provienen los datos mostrados en el Home (saldo, movimientos, tarjeta, resumen)? → A: Mixto — la identidad (nombre y correo del encabezado/saludo y del bloque de perfil) proviene del usuario que inició sesión; las cifras (saldo, ingresos/gastos, contadores), los movimientos, la tarjeta y el resumen del mes son datos simulados fijos (mock) iguales para toda sesión.
- Q: ¿Cómo se comportan los elementos cuyo destino aún no existe (navegación lateral, Acciones rápidas, "ver todo", notificaciones)? → A: Mixto — los apartados de la navegación lateral (Historial, Tarjetas, Pagos, Perfil) enlazan a la pantalla "Página en construcción" (`/construction`); las Acciones rápidas, el enlace "ver todo" y el ícono de notificaciones quedan inertes (solo visuales, sin navegación) en esta versión.
- Q: ¿Cuál es el alcance responsive de esta versión? → A: Solo escritorio — la pantalla se construye fiel al diseño de escritorio; cualquier adaptación a pantallas estrechas (móvil/tablet) queda fuera de alcance en esta versión.

## Escenarios de Usuario y Pruebas *(obligatorio)*

### Historia de Usuario 1 - Visión General de las Finanzas (Prioridad: P1)

Como persona que ya inició sesión en KynWallet, quiero ver en una sola pantalla un resumen claro de mi dinero (saldo disponible, ingresos y gastos del mes, número de movimientos) para entender de un vistazo el estado de mi cuenta al entrar.

**Por qué esta prioridad**: Es el valor central del Home. Tras autenticarse, el usuario espera un panel principal que resuma su situación financiera; sin esta vista de resumen, la pantalla no entrega su propósito.

**Prueba Independiente**: Se puede probar de forma aislada iniciando sesión y observando la pantalla de Inicio; el resultado esperado es ver las tarjetas de resumen (Saldo disponible, Ingresos del mes, Gastos del mes, Movimientos) con datos coherentes y formato monetario. Entrega valor porque el usuario obtiene el panorama de su cuenta de inmediato.

**Escenarios de Aceptación**:

1. **Dado** que el usuario ha iniciado sesión correctamente, **Cuando** accede a la pantalla de Inicio, **Entonces** ve un saludo personalizado ("Bienvenido de nuevo, Diego") y el título "Inicio".
2. **Dado** que el usuario está en la pantalla de Inicio, **Cuando** la carga, **Entonces** visualiza cuatro tarjetas de resumen: **Saldo disponible** ($1,922.90 MXN — cuenta principal), **Ingresos del mes** (+$4,250.00, vs mes anterior ↑12%), **Gastos del mes** (-$1,840.50, vs mes anterior ↑5%) y **Movimientos** (24, Este mes).
3. **Dado** que el usuario observa la tarjeta de Saldo disponible, **Cuando** la visualiza, **Entonces** está resaltada con el color de marca para diferenciarla como información principal.
4. **Dado** que los importes monetarios se muestran, **Cuando** el usuario los lee, **Entonces** los ingresos aparecen en sentido positivo y los gastos en sentido negativo, con formato de moneda consistente.

---

### Historia de Usuario 2 - Consultar Movimientos Recientes (Prioridad: P2)

Como usuario de KynWallet, quiero ver mis movimientos recientes con su contraparte, categoría, fecha e importe, para llevar control de mi actividad financiera reciente sin abandonar el Home.

**Por qué esta prioridad**: La actividad reciente es la segunda información más consultada en una billetera. Complementa el resumen (P1) y aporta detalle accionable, pero el Home ya entrega valor con solo el resumen.

**Prueba Independiente**: Se puede probar observando la sección "Movimientos recientes"; el resultado esperado es una lista de transacciones con nombre, categoría, fecha e importe (con signo y color según ingreso/gasto) y un enlace "ver todo".

**Escenarios de Aceptación**:

1. **Dado** que el usuario está en el Home, **Cuando** observa la sección "Movimientos recientes", **Entonces** ve una lista de transacciones, cada una con nombre/contraparte, categoría, fecha/hora e importe.
2. **Dado** que una transacción es un ingreso, **Cuando** se muestra, **Entonces** su importe aparece con signo positivo y un tratamiento visual de ingreso (p. ej. verde); **y dado** que es un gasto, **Entonces** aparece con signo negativo y tratamiento visual de gasto.
3. **Dado** que el usuario quiere ver el historial completo, **Cuando** observa la sección "Movimientos recientes", **Entonces** dispone de un enlace "ver todo →" para acceder al listado completo.
4. **Dado** que el usuario consulta la lista, **Cuando** la ve, **Entonces** los movimientos están ordenados del más reciente al más antiguo.

---

### Historia de Usuario 3 - Tarjeta, Resumen del Mes y Acciones Rápidas (Prioridad: P3)

Como usuario, quiero ver mi tarjeta KynWallet, un desglose del gasto del mes por categoría y accesos directos a las acciones más comunes (Enviar, Recibir, Recargar, Pagar), para tener a mano mi medio de pago y las operaciones frecuentes.

**Por qué esta prioridad**: Refuerza el sentido de control y agiliza el acceso a operaciones, pero no es indispensable para que el Home cumpla su función de resumen financiero (P1/P2).

**Prueba Independiente**: Inspección visual de las secciones "Mi tarjeta", "Resumen del mes" y "Acciones rápidas"; el resultado esperado es ver la tarjeta enmascarada, el desglose por categorías con barras de progreso y los cuatro accesos rápidos con su etiqueta y descripción.

**Escenarios de Aceptación**:

1. **Dado** que el usuario está en el Home, **Cuando** observa la sección "Mi tarjeta", **Entonces** ve un mockup de "Kyn Card" con el número enmascarado (`5294 •••• •••• 4827`), el titular ("STEVEN LUNA") y el vencimiento ("12/29"), sobre el degradado de marca.
2. **Dado** que el usuario está en el Home, **Cuando** observa la sección "Resumen del mes", **Entonces** ve el gasto agrupado por categorías (Suscripciones $55.80, Transferencias $1,450.00, Recargas $500.00) con una barra de progreso proporcional por categoría.
3. **Dado** que el usuario está en el Home, **Cuando** observa la sección "Acciones rápidas", **Entonces** ve cuatro accesos: **Enviar** (Transferir dinero), **Recibir** (Compartir QR), **Recargar** (Añadir saldo) y **Pagar** (Servicios y más), cada uno con su ícono, título y descripción.
4. **Dado** que el usuario observa la barra de navegación lateral, **Cuando** la ve, **Entonces** identifica los apartados **Inicio** (activo/resaltado), **Historial**, **Tarjetas**, **Pagos** y **Perfil**, además del bloque de su perfil al pie (nombre y correo).

---

### Casos Extremos

- **Acceso no autenticado**: el Home es una ruta protegida; si un usuario sin sesión intenta acceder, el sistema NO DEBE mostrar el contenido y DEBE redirigirlo a la pantalla de Login.
- **Datos fijos (mock)**: dado que las cifras, movimientos, tarjeta y resumen del mes son datos simulados fijos, los estados de "sin movimientos", "saldo en cero o negativo" y "sin mes anterior de referencia" no se producen en runtime en esta versión; se documentan como fuera de alcance hasta que existan datos dinámicos.
- **Nombre de usuario largo o ausente**: ¿cómo se presenta el saludo, el avatar (inicial) y el bloque de perfil si el nombre del usuario logueado es muy largo o no está disponible?
- **Pantallas estrechas**: fuera de alcance en esta versión (solo escritorio); en pantallas menores al ancho de diseño no se garantiza la reorganización del layout.

## Requisitos *(obligatorio)*

### Restricciones de Seguridad y Validación *(obligatorio)*

- **Restricción**: El Home es una **ruta protegida**; DEBE requerir una sesión autenticada antes de conceder acceso, y rechazar/redirigir el acceso no autorizado.
- **Restricción**: Todas las entradas o parámetros que el sistema reciba DEBEN ser validados antes de su procesamiento.
- **Restricción**: El uso de librerías externas para la UI o la lógica está estrictamente prohibido (capacidades nativas o código propio).
- **Restricción**: Se debe usar `PascalCase` para el nombramiento de las estructuras relevantes.
- **Restricción**: El número de tarjeta DEBE mostrarse **enmascarado** (solo los últimos 4 dígitos visibles); no se expone el número completo.

### Requisitos Funcionales

- **FR-001**: El sistema DEBE presentar una pantalla de Inicio (Home) accesible únicamente para usuarios autenticados, como destino principal tras iniciar sesión.
- **FR-002**: La pantalla DEBE incluir una **barra de navegación lateral** con la identidad "KynWallet" y los apartados: **Inicio** (estado activo), **Historial**, **Tarjetas**, **Pagos** y **Perfil**.
- **FR-003**: La barra de navegación lateral DEBE incluir, al pie, un bloque de perfil del usuario con su nombre ("Diego") y su correo ("diego@kynwallet.mx").
- **FR-004**: La pantalla DEBE mostrar un encabezado con el título "Inicio" y un saludo personalizado con el **nombre del usuario que inició sesión** (p. ej. "Bienvenido de nuevo, Diego"), junto con un acceso a notificaciones y el avatar del usuario (inicial derivada de su nombre).
- **FR-004a**: El **nombre y correo** mostrados en el encabezado/saludo y en el bloque de perfil del menú lateral DEBEN provenir del **usuario que inició sesión** (datos de sesión). El resto de la información del Home —cifras de resumen, movimientos, tarjeta y resumen del mes— son **datos simulados fijos (mock)** iguales para toda sesión y no dependen del usuario logueado.
- **FR-005**: El sistema DEBE mostrar una fila de **tarjetas de resumen** con: **Saldo disponible** (importe y etiqueta "MXN — cuenta principal"), **Ingresos del mes** (importe y comparativa "vs mes anterior"), **Gastos del mes** (importe y comparativa "vs mes anterior") y **Movimientos** (cantidad y periodo "Este mes").
- **FR-006**: La tarjeta de **Saldo disponible** DEBE destacarse visualmente respecto a las demás (resaltado con el color de marca) por ser la información principal.
- **FR-007**: El sistema DEBE presentar los importes con formato monetario consistente, distinguiendo ingresos (signo positivo) de gastos (signo negativo) mediante signo y tratamiento visual.
- **FR-008**: La pantalla DEBE incluir una sección de **Acciones rápidas** con cuatro accesos: **Enviar** (Transferir dinero), **Recibir** (Compartir QR), **Recargar** (Añadir saldo) y **Pagar** (Servicios y más), cada uno con ícono, título y descripción.
- **FR-009**: La pantalla DEBE incluir una sección de **Movimientos recientes** que liste transacciones, cada una con nombre/contraparte, categoría, fecha/hora e importe con su signo y tratamiento visual según sea ingreso o gasto.
- **FR-010**: La sección de Movimientos recientes DEBE presentar los movimientos ordenados del más reciente al más antiguo e incluir un enlace **"ver todo"** hacia el listado completo.
- **FR-011**: La pantalla DEBE incluir una sección **"Mi tarjeta"** con un mockup de "Kyn Card" que muestre el número **enmascarado** (`5294 •••• •••• 4827`), el titular ("STEVEN LUNA") y el vencimiento ("12/29"), sobre el degradado de la identidad KynWallet.
- **FR-012**: La pantalla DEBE incluir una sección **"Resumen del mes"** que desglose el gasto por categoría (Suscripciones, Transferencias, Recargas) con su importe y una barra de progreso proporcional por categoría.
- **FR-013**: La pantalla de Inicio DEBE reutilizar los tokens de diseño establecidos para Login/Registro: tipografía **Inter**, color de marca `#ff6b3d`, encabezados `#16182c`, textos secundarios `#8a8ca8`, bordes/contenedores y radios de borde coherentes con el resto de la aplicación.
- **FR-014**: El layout DEBE construirse **fiel al diseño de escritorio**: barra lateral + contenido principal + columna derecha. La adaptación a pantallas estrechas (móvil/tablet) queda **fuera de alcance** en esta versión.
- **FR-015**: Los apartados de la **navegación lateral** aún no construidos (**Historial, Tarjetas, Pagos, Perfil**) DEBEN enlazar a la pantalla "Página en construcción" (`/construction`) ya existente. El apartado **Inicio** permanece en estado activo en el Home.
- **FR-015a**: Las **Acciones rápidas** (Enviar, Recibir, Recargar, Pagar), el enlace **"ver todo"** de movimientos recientes y el ícono de **notificaciones** DEBEN mostrarse de forma consistente con el diseño pero permanecen **inertes** (solo visuales, sin navegación ni acción) en esta versión.

### Entidades Clave

- **AccountSummary** (Resumen de cuenta): Representa el panorama financiero del periodo. Atributos: `AvailableBalance`, `Currency`, `MonthlyIncome`, `MonthlyExpenses`, `IncomeChangeVsPreviousMonth`, `ExpenseChangeVsPreviousMonth`, `TransactionsCount`, `Period`.
- **Transaction** (Movimiento): Representa una transacción reciente. Atributos: `Counterparty`/`Name`, `Category` (p. ej. Transferencia, Suscripción, Depósito), `DateTime`, `Amount`, `Type` (ingreso/gasto).
- **Card** (Tarjeta): Representa la tarjeta del usuario. Atributos: `MaskedNumber` (solo últimos 4 dígitos visibles), `Holder`, `ExpiryDate`, `Brand` ("Kyn Card").
- **MonthlySummaryCategory** (Categoría del resumen del mes): Representa el gasto agrupado por categoría. Atributos: `CategoryName`, `Amount`, `Proportion` (para la barra de progreso).
- **NavigationItem** (Elemento de navegación): Representa cada apartado del menú lateral. Atributos: `Label`, `IsActive`, `Destination`.
- **UIStyles**: Definición de los tokens de diseño (colores, tipografía, espaciados, radios de borde) heredados del sistema de diseño de Login/Registro y confirmados con la referencia visual.

## Criterios de Éxito *(obligatorio)*

### Resultados Medibles

- **SC-001**: Tras iniciar sesión, el usuario llega a la pantalla de Inicio y puede identificar su saldo disponible y el resumen de ingresos/gastos del mes en menos de 5 segundos.
- **SC-002**: El 100% de los accesos al Home por parte de usuarios autenticados muestran las cuatro tarjetas de resumen, las acciones rápidas, los movimientos recientes, la tarjeta y el resumen del mes.
- **SC-003**: El 100% de los intentos de acceso al Home sin sesión autenticada son rechazados y redirigidos a la pantalla de Login, sin exponer información financiera.
- **SC-004**: La interfaz del Home coincide visualmente en al menos un 95% con el diseño de referencia (disposición, colores, tipografía) y es consistente con las pantallas de Login y Registro.
- **SC-005**: El 100% de los importes se muestran con formato monetario correcto y con el signo/tratamiento visual adecuado según sean ingresos o gastos.
- **SC-006**: El número de tarjeta nunca se muestra completo; en el 100% de los casos solo son visibles los últimos 4 dígitos.

## Suposiciones

- El conjunto de secciones, textos y elementos de la pantalla se confirmó con la imagen del diseño adjunta por el usuario (`specs/03 · Home — Desktop.png`, referencia de respaldo del MCP de Figma). Los valores exactos de tokens (hex, espaciados, tipografía) DEBERÍAN reverificarse contra Figma en la planificación cuando se restablezca el acceso al MCP.
- La identidad mostrada (nombre y correo del encabezado/saludo y del bloque de perfil) proviene del **usuario que inició sesión** (datos de sesión simulados ya existentes). El resto de los datos del Home (saldo, ingresos/gastos, movimientos, tarjeta, resumen del mes) se **simulan como mock fijo** (en memoria o equivalente) en esta fase, igual para toda sesión; no hay backend ni datos financieros reales. Esto explica que el diseño muestre "Diego" en el saludo y "STEVEN LUNA" como titular de la tarjeta (dato de muestra).
- El Home reutiliza el sistema de diseño y los componentes visuales ya definidos para Login (`specs/001-login-billetera`) y Registro (`specs/002-registro-wallet`).
- La autenticación se valida contra el mecanismo de sesión simulado ya existente; el Home es una ruta protegida que depende de dicho mecanismo.
- Los apartados de navegación aún no construidos (Historial, Tarjetas, Pagos, Perfil) enlazan a la pantalla "Página en construcción" (`/construction`); las Acciones rápidas, el enlace "ver todo" y el ícono de notificaciones quedan inertes (solo visuales) en esta versión. Su funcionalidad completa queda fuera de alcance.
- El alcance de esta funcionalidad es la pantalla de Inicio (Home); las pantallas de detalle a las que apuntan sus enlaces (historial completo, detalle de tarjeta, etc.) están fuera de alcance.

## Dependencias

- Disponibilidad de lectura del frame de Figma `13:2` (archivo `f7uDsv8sh6ZOtK2OitTqtg`) mediante el MCP de Figma para confirmar el diseño exacto durante `/speckit-plan`. Requiere que se restablezca la cuota mensual del plan Starter o un asiento con permisos de lectura (Dev/Full).
- Reutilización del sistema de diseño, los tokens y los componentes visuales ya definidos para Login (`specs/001-login-billetera`) y Registro (`specs/002-registro-wallet`).
- Dependencia del mecanismo de autenticación/sesión existente para proteger la ruta del Home.
