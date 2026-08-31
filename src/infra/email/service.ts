// Email notification service
// In production, replace with Resend, SendGrid, or Nodemailer

type EmailOptions = {
  to: string;
  subject: string;
  html: string;
};

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  console.log("[EMAIL]", options.to, options.subject);
  return true;
}

export async function sendMatchNotification(
  recipientEmail: string,
  recipientName: string,
  documentType: string,
  foundCity: string
): Promise<boolean> {
  return sendEmail({
    to: recipientEmail,
    subject: `Un document ${documentType} correspond a votre declaration !`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #16a34a;">Bonjour ${recipientName},</h2>
        <p>Une correspondance a ete trouvee pour votre declaration de document perdu.</p>
        <div style="background: #f5f5f4; padding: 16px; border-radius: 12px; margin: 16px 0;">
          <p><strong>Type :</strong> ${documentType}</p>
          <p><strong>Ville :</strong> ${foundCity}</p>
        </div>
        <p>Connectez-vous a RetrouveMoi Benin pour voir les details et contacter la personne.</p>
        <a href="https://retrouvemoi-benin.com" style="display: inline-block; background: #dc2626; color: white; padding: 12px 24px; border-radius: 999px; text-decoration: none; font-weight: bold;">
          Voir la correspondance
        </a>
        <p style="margin-top: 24px; font-size: 12px; color: #78716c;">
          RetrouveMoi Benin - Plateforme citoyenne
        </p>
      </div>
    `,
  });
}
