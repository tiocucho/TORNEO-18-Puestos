TIO CUCHO — SISTEMA NUEVO INDEPENDIENTE
Proyecto Firebase: torneo-tio-cucho-nuevo
Rama de desarrollo: sistema-nuevo-independiente

ADMINISTRADOR CONFIRMADO
Correo administrador: joalalir@gmail.com
Este correo debe existir como usuario de Firebase Authentication en el proyecto nuevo, con contraseña, antes de ingresar al panel.

ARCHIVOS
- index.html: selector de jugadores, acceso con correo/contraseña y 15 puestos visibles.
- organizador.html: panel de administración, cuentas autorizadas, pagos y puntos manuales.
- firebase-config.js: configuración web de Firebase.
- database.rules.json: propuesta de reglas, NO publicar todavía.

ALTA DE JUGADORES — PROCEDIMIENTO TEMPORAL SEGURO
1. El administrador crea manualmente cada cuenta desde Firebase Console > Authentication > Users > Add user.
2. Copia el UID generado.
3. Entra al panel organizador y registra el UID, alias, nombre público y teléfono para habilitar la cuenta.
4. No hay formulario público de registro. Una cuenta sin autorización no puede reservar.
Nota: la creación de cuentas desde el panel web requiere un backend seguro con Firebase Admin SDK; no se debe implementar usando credenciales privadas dentro del navegador. Por ahora el alta de Authentication se realiza desde Firebase Console.

SEGURIDAD
- La propuesta exige cuenta no anónima, UID autorizado y torneo abierto para reservar.
- Solo joalalir@gmail.com puede autorizar/bloquear usuarios, cambiar configuración, pagos, puntos o liberar puestos.
- Los jugadores pueden leer el estado de puestos; no pueden modificar reservas existentes.
- La regla de validación debe probarse en el simulador de Firebase antes de publicarse.
- Nunca publicar estas reglas hasta probar con una cuenta autorizada, una no autorizada y el administrador.

ALCANCE DE ESTA PRIMERA VERSIÓN
- 15 puestos visibles.
- Precio configurable desde el organizador (100.000, 220.000 o 330.000 Gs.).
- Modalidad Solo/Familiar.
- Confirmación de pago y liberación de puestos desde el organizador.
- Puntos manuales en el ranking.
- No incluye todavía los bonos especiales ni el cálculo automático histórico del torneo anterior.

IMPORTANTE
El sistema anterior y sus datos no fueron modificados. Esta versión está en una rama de desarrollo y todavía no está publicada en Firebase Hosting ni GitHub Pages.
