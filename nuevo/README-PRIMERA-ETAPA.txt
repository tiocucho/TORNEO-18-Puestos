TORNEO TÍO CUCHO — COPIA INDEPENDIENTE
Proyecto Firebase: torneo-tio-cucho-nuevo
Rama: sistema-nuevo-independiente

IMPORTANTE
Esta copia usa un proyecto Firebase separado. No modificar ni conectar con la base de datos de producción.
El selector y el panel todavía requieren publicación y pruebas en Firebase Hosting / GitHub Pages antes de entregar el enlace público.

ARCHIVOS
- nuevo/index.html: selector de puestos con inicio de sesión obligatorio.
- nuevo/organizador.html: panel del administrador.
- nuevo/firebase-config.js: configuración del proyecto Firebase nuevo.
- nuevo/database.rules.json: reglas para el Realtime Database nuevo.

ADMINISTRADOR
Correo: joalalir@gmail.com
Debe existir en Firebase Authentication del proyecto nuevo y usar su propia contraseña.
El panel solo permite el acceso a ese correo.

ALTA DE JUGADORES
1. En Firebase Console > Authentication > Users, el administrador crea cada usuario con correo y contraseña.
2. Copia el UID del usuario.
3. En el panel organizador, ingresa UID, nombre real y apodo público y pulsa VINCULAR CUENTA.
4. El panel agrega la autorización en authorizedUsers. También permite bloquear o habilitar una cuenta.
No se crea usuarios de Authentication desde el navegador: eso requiere un backend seguro con Firebase Admin SDK.

REGLAS
Antes de publicar, copiar el contenido de nuevo/database.rules.json en Realtime Database > Rules del proyecto torneo-tio-cucho-nuevo y publicar.
Estas reglas permiten leer puestos, ranking y configuración pública; solo un usuario autenticado y autorizado puede crear una reserva libre mientras el torneo no esté en curso; solo el administrador puede cambiar pagos, puntos, configuración y cuentas.
No pegar estas reglas en el proyecto Firebase de producción.

CONFIGURACIÓN
- 18 puestos iniciales; el organizador puede crear puestos extra.
- Montos configurables: 110.000, 220.000 y 330.000 Gs.
- Solo/Familiar; los puntos se calculan según el monto.
- La confirmación del pago desde el panel suma los puntos una sola vez.
- El panel incluye ranking, correcciones manuales, puntos por eventos, liberación de puestos y reinicio.

PENDIENTE ANTES DE USAR
- Publicar las reglas en el proyecto Firebase NUEVO.
- Publicar ambos HTML desde esta rama en un hosting independiente.
- Probar con: administrador, jugador autorizado y jugador sin autorización.
- Confirmar reserva, bloqueo de cuenta, pago, suma de puntos, liberación y reinicio.
