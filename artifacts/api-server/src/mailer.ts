import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export interface QuoteData {
  id: number;
  name: string;
  company: string | null;
  email: string;
  country: string;
  service: string;
  quantity: string | null;
  message: string | null;
  createdAt: string;
}

export async function sendQuoteNotification(quote: QuoteData): Promise<void> {
  const to = process.env.NOTIFY_EMAIL || "raghuraj2515@gmail.com";
  const from = process.env.GMAIL_USER || "yashwanthr1508@gmail.com";

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0d0d0d; color: #fff; border-radius: 8px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #1a1a1a, #111); padding: 30px; border-bottom: 3px solid #d4a017;">
        <h1 style="margin: 0; color: #d4a017; font-size: 24px;">New Quote Request</h1>
        <p style="margin: 5px 0 0; color: #999; font-size: 14px;">Ayra Manufacturing — Quote #${quote.id}</p>
      </div>
      <div style="padding: 30px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #999; width: 40%; font-size: 14px;">Full Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #fff; font-size: 14px; font-weight: bold;">${quote.name}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #999; font-size: 14px;">Company</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #fff; font-size: 14px;">${quote.company || "—"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #999; font-size: 14px;">Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; font-size: 14px;"><a href="mailto:${quote.email}" style="color: #d4a017;">${quote.email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #999; font-size: 14px;">Country</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #fff; font-size: 14px;">${quote.country}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #999; font-size: 14px;">Service Required</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #d4a017; font-size: 14px; font-weight: bold;">${quote.service}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #999; font-size: 14px;">Quantity</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #222; color: #fff; font-size: 14px;">${quote.quantity || "—"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #999; font-size: 14px; vertical-align: top;">Message</td>
            <td style="padding: 10px 0; color: #fff; font-size: 14px;">${quote.message || "—"}</td>
          </tr>
        </table>
        <div style="margin-top: 24px; padding: 16px; background: #1a1a1a; border-radius: 6px; border-left: 3px solid #d4a017;">
          <p style="margin: 0; color: #999; font-size: 12px;">Submitted on ${new Date(quote.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</p>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Ayra Manufacturing" <${from}>`,
    to,
    subject: `New Quote Request #${quote.id} — ${quote.name} (${quote.service})`,
    html,
  });
}
