import { NextResponse } from "next/server";
import { contactContent } from "@/data/contact";

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, message: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, message: "Name must be between 2 and 100 characters." },
      { status: 400 },
    );
  }

  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, message: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  if (subject.length > 160) {
    return NextResponse.json(
      { ok: false, message: "Subject must be 160 characters or fewer." },
      { status: 400 },
    );
  }

  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { ok: false, message: "Message must be between 10 and 5000 characters." },
      { status: 400 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: contactContent.statusReadyMessage,
  });
}
