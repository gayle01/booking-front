module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    res.status(500).json({ error: "RESEND_API_KEY is not configured." });
    return;
  }

  const companyEmail = "info@myskydevelopers.com";
  const fromEmail = process.env.BOOKING_FROM_EMAIL || "Sky Developers <onboarding@resend.dev>";
  const payload = req.body || {};
  const clientQueries = payload.clientQueries || payload.selectedChecklist || payload.clientChecklist || "-";
  const notes = payload.notes || payload.meetingNotes || "-";

  const subject = `New Booking: ${payload.clientName || "Client"} - ${payload.serviceType || "Service"}`;
  const text = [
    "New booking summary",
    "",
    `Client: ${payload.clientName || "-"}`,
    `Email: ${payload.clientEmail || "-"}`,
    `Phone: ${payload.clientPhone || "-"}`,
    `Service Type: ${payload.serviceType || "-"}`,
    `Date: ${payload.bookingDate || "-"}`,
    `Time: ${payload.bookingTime || "-"}`,
    `Meeting Type: ${payload.meetingType || "-"}`,
    `Client Queries: ${clientQueries}`,
    `Notes: ${notes}`,
    `Fee: ${payload.fee || "-"}`,
    `Currency: ${payload.currency || "-"}`
  ].join("\n");
  const html = `
    <div style="font-family: Arial, sans-serif; color: #111827;">
      <pre style="font-family: Arial, sans-serif; font-size: 14px; white-space: pre-wrap; margin: 0;">
${text}
      </pre>
    </div>
  `.trim();

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [companyEmail],
        subject,
        text,
        html
      })
    });

    if (!emailResponse.ok) {
      const errorBody = await emailResponse.text();
      res.status(502).json({ error: `Email provider error: ${errorBody}` });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: error?.message || "Failed to send email." });
  }
};
