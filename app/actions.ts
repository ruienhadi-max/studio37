"use server";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!name || !email || !message) {
    return { status: "error", message: "Bitte füllen Sie alle Pflichtfelder aus." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Bitte geben Sie eine gültige E-Mail-Adresse ein." };
  }

  // TODO: An E-Mail-Versand anbinden (z. B. Resend) sobald API-Zugang vorliegt.
  console.log("Neue Kontaktanfrage studiø37:", { name, email, message });

  return { status: "success", message: "Vielen Dank! Wir melden uns zeitnah bei Ihnen." };
}
