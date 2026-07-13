import { NextResponse } from "next/server";
import { z } from "zod";
import { EmailConfigError, EmailSendError, sendContactEmail } from "@/lib/email";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(255),
  company: z.string().max(200).optional(),
  phone: z.string().max(20).optional(),
  subject: z.string().min(3).max(200),
  message: z.string().min(10).max(5000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = contactSchema.parse(body);

    await sendContactEmail(data);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: error.errors },
        { status: 400 }
      );
    }

    if (error instanceof EmailConfigError) {
      console.error("Contact email config error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (error instanceof EmailSendError) {
      console.error("Contact email send error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.error("Contact email error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
