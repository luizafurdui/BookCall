"use server";

import { Resend } from "resend";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
};

const TO_ADDRESS = "furduiluiza@gmail.com";
const FROM_ADDRESS = "Portfolio <onboarding@resend.dev>";
const ALLOWED_SCOPES = ["Landing page", "Full website"] as const;
const ALLOWED_SERVICES = [
  "Design",
  "Design + development",
  "Design + development + motion",
] as const;

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const projectScope = String(formData.get("projectScope") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  if (!name || !company || !email) {
    return {
      status: "error",
      message: "Please add your name, company, and email before sending.",
    };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "That email address doesn't look right." };
  }
  if (
    projectScope &&
    !ALLOWED_SCOPES.includes(projectScope as (typeof ALLOWED_SCOPES)[number])
  ) {
    return { status: "error", message: "Pick a valid project type." };
  }
  if (
    service &&
    !ALLOWED_SERVICES.includes(service as (typeof ALLOWED_SERVICES)[number])
  ) {
    return { status: "error", message: "Pick a valid service option." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      status: "error",
      message: "Email isn't configured yet. Set RESEND_API_KEY in .env.local.",
    };
  }

  const resend = new Resend(apiKey);
  let projectLine = "";
  if (projectScope && service) {
    projectLine = ` I'm looking for a ${projectScope} with ${service}.`;
  } else if (projectScope) {
    projectLine = ` I'm looking for a ${projectScope}.`;
  } else if (service) {
    projectLine = ` I'm looking for help with ${service}.`;
  }
  const sentence = `My name is ${name} from ${company}.${projectLine} You can reach me at ${email}.`;

  try {
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: TO_ADDRESS,
      replyTo: email,
      subject: `New enquiry from ${name} (${company})`,
      text: sentence,
      html: `<p style="font-size:16px;line-height:1.6;color:#18181b;">${sentence}</p>`,
    });
    if (error) {
      return { status: "error", message: error.message || "Could not send. Try again?" };
    }
  } catch {
    return { status: "error", message: "Could not send. Try again?" };
  }

  return {
    status: "success",
    message: "Thank you for reaching out. I'll get back to you shortly.",
  };
}
