import type { APIRoute } from 'astro';
import { sendOrderEmail } from '@/lib/mailer';

export const POST: APIRoute = async ({ request }) => {
  const headers = { 'Content-Type': 'application/json' };

  let body: Record<string, string>;
  try {
    body = await request.json() as Record<string, string>;
  } catch {
    return new Response(JSON.stringify({ success: false, message: 'Ungültige Anfrage.' }), { status: 400, headers });
  }

  const { name, phone, pickupTime, order, notes, type, email, message } = body;

  // Kontaktformular
  if (type === 'contact') {
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return new Response(
        JSON.stringify({ success: false, message: 'Bitte fülle alle Pflichtfelder aus.' }),
        { status: 400, headers },
      );
    }
    try {
      await sendOrderEmail({
        name,
        phone: email,
        pickupTime: 'Kontaktanfrage',
        order: message,
        notes: undefined,
      });
      return new Response(
        JSON.stringify({ success: true, message: 'Nachricht erhalten! Wir melden uns bald.' }),
        { status: 200, headers },
      );
    } catch (err) {
      console.error('[contact] Mail error:', err);
      return new Response(
        JSON.stringify({ success: false, message: 'Fehler beim Senden. Bitte ruf uns direkt an.' }),
        { status: 500, headers },
      );
    }
  }

  // Bestellformular
  if (!name?.trim() || !phone?.trim() || !pickupTime?.trim() || !order?.trim()) {
    return new Response(
      JSON.stringify({ success: false, message: 'Bitte fülle alle Pflichtfelder aus.' }),
      { status: 400, headers },
    );
  }

  try {
    await sendOrderEmail({ name, phone, pickupTime, order, notes });
    return new Response(
      JSON.stringify({
        success: true,
        message: `Danke, ${name}! Deine Bestellung für ${pickupTime} ist eingegangen. Wir melden uns bei Rückfragen.`,
      }),
      { status: 200, headers },
    );
  } catch (err) {
    console.error('[order] Mail error:', err);
    return new Response(
      JSON.stringify({ success: false, message: 'Fehler beim Senden der Bestellung. Bitte ruf uns direkt an.' }),
      { status: 500, headers },
    );
  }
};
