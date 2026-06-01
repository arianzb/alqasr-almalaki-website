import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(40).optional().default(""),
  eventType: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(1).max(4000),
  locale: z.string().optional(),
});

export async function POST(req: Request) {
  let data: z.infer<typeof schema>;
  try {
    data = schema.parse(await req.json());
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "AlQasr AlMalaki Events <onboarding@resend.dev>";

  // Not configured yet: tell the client so it can offer the mailto fallback.
  if (!apiKey || !to) {
    return NextResponse.json({ ok: false, error: "unconfigured" }, { status: 503 });
  }

  const resend = new Resend(apiKey);

  const text = [
    `New event enquiry from the website`,
    ``,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "-"}`,
    `Event type: ${data.eventType || "-"}`,
    `Language: ${data.locale || "-"}`,
    ``,
    data.message,
  ].join("\n");

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `Event enquiry from ${data.name}`,
      text,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}
