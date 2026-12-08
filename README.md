# Katherine Jorquera

Sitio Astro con servidor Node. Instala con `npm install` y ejecuta `npm run dev`. Para producción, ejecuta `npm run build` y luego `node ./dist/server/entry.mjs` en un alojamiento compatible con Node.js.

## Correo de contacto

El formulario envía consultas desde el servidor a `ps.katherinejorquera@gmail.com` mediante SMTP de Gmail. Copia `.env.example` a `.env` y configura `SMTP_USER` y `SMTP_PASSWORD` con la cuenta emisora y su contraseña de aplicación de Google; en producción, configura esas variables como secretos en el alojamiento. No guardes credenciales en Git. La contraseña de aplicación requiere configuración en la cuenta de Google. Comprueba el envío y la recepción antes de publicar. El servidor necesita protección contra abuso y limitación de solicitudes en el alojamiento antes de recibir tráfico público.
