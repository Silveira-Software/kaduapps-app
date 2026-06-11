export const metadata = { title: 'Terms of Service — Silveira Stack' };

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 prose prose-invert">
      <h1>Terms of Service</h1>
      <p><em>Last updated: May 27, 2026</em></p>

      <h2>1. Acceptance</h2>
      <p>By creating an account, you agree to these terms.</p>

      <h2>2. The service</h2>
      <p>
        Silveira Stack provides tools to publish content on Instagram and TikTok via their official APIs, with AI assistance for generating scripts, captions, and DM replies.
      </p>

      <h2>3. Your account</h2>
      <ul>
        <li>You must be 18+ to use the service.</li>
        <li>You're responsible for keeping your password secure.</li>
        <li>You're responsible for all activity in your account.</li>
        <li>One account per person/legal entity.</li>
      </ul>

      <h2>4. Acceptable use</h2>
      <p>You agree NOT to:</p>
      <ul>
        <li>Publish content that violates Instagram or TikTok community guidelines.</li>
        <li>Spam, harass, or abuse other users.</li>
        <li>Attempt to circumvent rate limits or platform restrictions.</li>
        <li>Reverse engineer or attempt to extract our source code.</li>
        <li>Resell access to your account.</li>
      </ul>

      <h2>5. Content ownership</h2>
      <p>
        You own all content you upload and publish. You grant us a limited license to store and process that content solely to provide the service.
      </p>

      <h2>6. Platform compliance</h2>
      <p>
        Silveira Stack uses official APIs from Meta and TikTok. Both platforms can revoke access to your linked accounts at any time. We're not liable for such revocations.
      </p>

      <h2>7. Termination</h2>
      <p>
        You can cancel anytime. We can suspend accounts that violate these terms, with notice when possible.
      </p>

      <h2>8. Liability</h2>
      <p>
        The service is provided "as is". We're not liable for indirect damages, lost profits, or content moderation decisions by Instagram or TikTok.
      </p>

      <h2>9. Governing law</h2>
      <p>These terms are governed by the laws of Brazil. Disputes resolved in São Paulo, SP.</p>

      <h2>10. Contact</h2>
      <p>
        Questions? Email <a href="mailto:legal@silveirastack.com.br">legal@silveirastack.com.br</a>.
      </p>
    </div>
  );
}
