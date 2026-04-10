import nodemailer from 'nodemailer';

export interface OrderData {
  name: string;
  phone: string;
  pickupTime: string;
  order: string;
  notes?: string;
}

function createTransporter() {
  return nodemailer.createTransport({
    host: import.meta.env.SMTP_HOST,
    port: Number(import.meta.env.SMTP_PORT) || 587,
    secure: import.meta.env.SMTP_SECURE === 'true',
    auth: {
      user: import.meta.env.SMTP_USER,
      pass: import.meta.env.SMTP_PASS,
    },
  });
}

export async function sendOrderEmail(data: OrderData): Promise<void> {
  const transporter = createTransporter();

  const html = `
    <!DOCTYPE html>
    <html lang="de">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
        .card { background: #fff; border-radius: 8px; max-width: 560px; margin: 0 auto; overflow: hidden; }
        .header { background: #FF4500; padding: 24px 32px; }
        .header h1 { color: #fff; margin: 0; font-size: 22px; letter-spacing: 1px; }
        .body { padding: 32px; }
        .field { margin-bottom: 20px; }
        .label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #888; margin-bottom: 4px; }
        .value { font-size: 16px; color: #111; font-weight: 500; }
        .order-box { background: #f9f9f9; border-left: 3px solid #FF4500; padding: 12px 16px; border-radius: 4px; }
        .footer { padding: 16px 32px; background: #f9f9f9; font-size: 12px; color: #aaa; text-align: center; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <h1>NEUE VORBESTELLUNG</h1>
        </div>
        <div class="body">
          <div class="field">
            <div class="label">Name</div>
            <div class="value">${escapeHtml(data.name)}</div>
          </div>
          <div class="field">
            <div class="label">Telefon</div>
            <div class="value">${escapeHtml(data.phone)}</div>
          </div>
          <div class="field">
            <div class="label">Abholzeit</div>
            <div class="value">${escapeHtml(data.pickupTime)}</div>
          </div>
          <div class="field">
            <div class="label">Bestellung</div>
            <div class="value order-box">${escapeHtml(data.order).replace(/\n/g, '<br>')}</div>
          </div>
          ${data.notes ? `
          <div class="field">
            <div class="label">Anmerkungen</div>
            <div class="value">${escapeHtml(data.notes)}</div>
          </div>` : ''}
        </div>
        <div class="footer">PACO Schwarma – Automatisch generiert</div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: import.meta.env.SMTP_FROM,
    to: import.meta.env.SMTP_TO,
    subject: `Neue Vorbestellung von ${data.name} um ${data.pickupTime}`,
    html,
    replyTo: undefined,
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
