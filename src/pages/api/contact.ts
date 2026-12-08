import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

const reply = (message: string, status: number) => new Response(JSON.stringify({ message }), {
  status,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});

export const POST: APIRoute = async ({ request }) => {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply('Solicitud no autorizada.', 403);
  if (Number(request.headers.get('content-length') || 0) > 16000) return reply('El mensaje es demasiado largo.', 413);
  let form: FormData;
  try { form = await request.formData(); } catch { return reply('No se pudo leer el formulario.', 400); }
  const name = String(form.get('nombre') || '').trim();
  const email = String(form.get('email') || '').trim();
  const service = String(form.get('servicio') || '').trim();
  const message = String(form.get('mensaje') || '').trim();
  const allowed = ['Psicoterapia', 'Mediación familiar', 'Peritajes psicosociales'];
  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !allowed.includes(service) || !message || message.length > 5000 || /[\r\n]/.test(name + email)) {
    return reply('Revisa los campos del formulario.', 400);
  }
  const user = import.meta.env.SMTP_USER;
  const pass = import.meta.env.SMTP_PASSWORD;
  if (!user || !pass) return reply('El servicio de correo aún no está configurado.', 503);
  try {
    const transport = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
    await transport.sendMail({ from: user, to: 'ps.katherinejorquera@gmail.com', replyTo: email, subject: `Consulta web: ${service}`, text: `Nombre: ${name}\nCorreo: ${email}\nServicio: ${service}\n\nMensaje:\n${message}` });
    return reply('Mensaje enviado.', 200);
  } catch {
    return reply('No se pudo enviar el mensaje. Inténtalo nuevamente.', 502);
  }
};
