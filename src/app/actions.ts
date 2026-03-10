"use server";

export async function submitContactForm(formData: FormData) {
  // Extract data
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  // Basic validation
  if (!name || !email || !message) {
    return { success: false, error: "All fields are required." };
  }

  // Next.js Server Action logging (avoiding client loops)
  console.log("=== NEW CONTACT SUBMISSION ===");
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Message: ${message}`);
  console.log("==============================");

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true, message: "Thanks for reaching out! I'll get back to you soon." };
}
