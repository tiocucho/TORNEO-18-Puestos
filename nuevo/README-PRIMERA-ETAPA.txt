TIO CUCHO — SISTEMA NUEVO INDEPENDIENTE
Proyecto Firebase: torneo-tio-cucho-nuevo
Rama de desarrollo: sistema-nuevo-independiente

ARCHIVOS
- index.html: selector de jugadores, acceso con correo/contraseña y 15 puestos visibles.
- organizador.html: panel de administración, cuentas autorizadas, pagos y puntos manuales.
- firebase-config.js: configuración web de Firebase.
- database.rules.json: propuesta de reglas, NO publicar todavía.

ALTA DE JUGADORES
En esta primera versión, las cuentas de acceso se crean manualmente en Firebase Console:
Authentication > Users > Add user.
Luego, desde el panel organizador, se registra el UID, alias, nombre público y teléfono para habilitar la cuenta.
No hay formulario público de registro. Una cuenta sin autorización no puede reservar.

ADMINISTRADOR
El borrador usa joalalir@gmail.com como correo administrador, según la configuración previa del panel antiguo. Confirmar que ese correo es el que usarás para iniciar sesión en el proyecto nuevo.
La cuenta administradora también debe existir en Authentication con proveedor correo/contraseña.

SEGURIDAD
- La propuesta exige cuenta no anónima, UID autorizado y torneo abierto para reservar.
- Solo el administrador puede autorizar/bloquear usuarios, cambiar configuración, pagos, puntos o liberar puestos.
- Los jugadores pueden leer el estado de puestos; no pueden modificar reservas existentes.
- La regla de validación debe probarse en el simulador de Firebase antes de publicarse.
- Nunca publicar estas reglas hasta confirmar el correo administrador y ejecutar pruebas con una cuenta autorizada y otra no autorizada.

ALCANCE DE ESTA PRIMERA VERSIÓN
- 15 puestos visibles.
- Precio configurable desde el organizador (100.000, 220.000 o 330.000 Gs.).
- Modalidad Solo/Familiar.
- Confirmación de pago y liberación de puestos desde el organizador.
- Puntos manuales en el ranking.
- No incluye todavía los bonos especiales ni el cálculo automático histórico del torneo anterior.

IMPORTANTE
El sistema anterior y sus datos no fueron modificados. Esta versión está en una rama de desarrollo y todavía no está publicada en Firebase Hosting ni GitHub Pages.
