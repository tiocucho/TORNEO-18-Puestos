TIO CUCHO - SISTEMA NUEVO INDEPENDIENTE

Proyecto Firebase: torneo-tio-cucho-nuevo
Base de datos: https://torneo-tio-cucho-nuevo-default-rtdb.firebaseio.com
Rama de trabajo: sistema-nuevo-independiente

IMPORTANTE
- No modificar ni desplegar el sistema anterior.
- No publicar estas reglas hasta probarlas con cuentas de prueba.
- El método Email/Password está habilitado en Firebase Authentication.
- No existe registro público en la aplicación.
- Las cuentas se crean manualmente desde Firebase Console > Authentication > Users > Add user.
- Después de crear una cuenta, el organizador autoriza su UID en /authorizedUsers/{uid} con enabled:true.
- Para bloquearla, el organizador cambia enabled:false.
- Las reglas permiten reservar solamente a usuarios autenticados y autorizados.
- El correo administrador configurado en esta primera propuesta es joalalir@gmail.com; verificar que sea la cuenta correcta antes de publicar reglas.

Esta carpeta es una primera base de trabajo; todavía no está desplegada ni conectada a la página pública.
