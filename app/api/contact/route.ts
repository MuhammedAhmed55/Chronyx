import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const { name, email, message } = await req.json()

  if (!name || !email || !message) {
    return new Response("Missing fields", { status: 400 })
  }

  const contactEmail = process.env.CONTACT_EMAIL
  if (!contactEmail) {
    console.error("CONTACT_EMAIL not configured")
    return new Response("Contact email not configured", { status: 500 })
  }

  try {
    await resend.emails.send({
      from: "Website <onboarding@resend.dev>",    
      to: contactEmail,
      subject: "New Contact Form Submission",
      html: `
        <h2>New Message</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b></p>
        <p>${message}</p>
      `,
    })

    return Response.json({ success: true })
  } catch (err) {
    console.error(err)
    return new Response("Failed to send email", { status: 500 })
  }
}
