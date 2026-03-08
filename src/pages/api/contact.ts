import type { APIRoute } from "astro";
import { sendResendEmail } from "src/lib/resend";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData();
  const name = String(form.get("name") ?? "");
  const email = String(form.get("email") ?? "");
  const phone = String(form.get("phone") ?? "");
  const message = String(form.get("message") ?? "");

  const text = [
    "New contact request",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    "Message:",
    message,
  ].join("\n");

  const result = await sendResendEmail({
    subject: `Contact request from ${name || "website"}`,
    text,
  });

  return new Response(
    JSON.stringify({ ok: result.ok, message: result.message }),
    {
      status: result.status,
      headers: { "Content-Type": "application/json" },
    },
  );
};
