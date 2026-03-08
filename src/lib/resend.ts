export const getResendConfig = () => {
  const apiKey = import.meta.env.RESEND_API_KEY as string | undefined;
  const from = (import.meta.env.RESEND_FROM as string | undefined) ??
    "onboarding@resend.dev";
  const to = (import.meta.env.RESEND_TO as string | undefined) ??
    "hello@example.com";
  const replyTo = import.meta.env.RESEND_REPLY_TO as string | undefined;

  return { apiKey, from, to, replyTo };
};

export const sendResendEmail = async ({
  subject,
  text,
}: {
  subject: string;
  text: string;
}) => {
  const { apiKey, from, to, replyTo } = getResendConfig();

  if (!apiKey) {
    return {
      ok: false,
      status: 501,
      message: "Resend is not configured. Set RESEND_API_KEY to enable email sending.",
    };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from,
      to,
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      text,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    return {
      ok: false,
      status: response.status,
      message: errorText || "Resend request failed.",
    };
  }

  return { ok: true, status: 200 };
};
