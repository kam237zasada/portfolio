import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export async function sendContactEmail({ name, email, message }: ContactMessage): Promise<void> {
  await resend.emails.send({
    from: `Portfolio Contact <${process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`,
    to: process.env.CONTACT_EMAIL || "kamil.zasada237@gmail.com",
    replyTo: email,
    subject: `Portfolio Contact: ${name}`,
    html: `
      <h2>New message from your portfolio</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <hr />
      <p>${message.replace(/\n/g, "<br>")}</p>
    `,
  });
}
