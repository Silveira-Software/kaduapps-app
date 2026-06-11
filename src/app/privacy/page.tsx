export const metadata = { title: 'Privacy Policy — Silveira Stack' };

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 prose prose-invert">
      <h1>Privacy Policy</h1>
      <p><em>Last updated: May 27, 2026</em></p>

      <h2>1. Who we are</h2>
      <p>
        Silveira Stack (operated by Silveira Software, based in Brazil) is a
        SaaS platform that helps creators manage their Instagram Business and
        TikTok accounts.
      </p>

      <h2>2. Data we collect</h2>
      <ul>
        <li>Account info you provide: name, email, password (hashed).</li>
        <li>
          When you connect Instagram/TikTok via OAuth: profile data (username,
          display name, avatar), access tokens (encrypted at rest with AES-256),
          permission scopes you granted.
        </li>
        <li>Content you publish through our platform: captions, media URLs, scheduling info.</li>
        <li>
          Comments and messages from your followers (only when you enable automations).
        </li>
        <li>Usage metrics: which features you use, how often.</li>
      </ul>

      <h2>3. How we use it</h2>
      <ul>
        <li>To provide the service (publishing, scheduling, AI generation).</li>
        <li>To send service emails (account verification, billing if applicable).</li>
        <li>To improve the product (aggregate analytics).</li>
      </ul>

      <h2>4. Data we DO NOT do</h2>
      <ul>
        <li>We do not sell your data to anyone.</li>
        <li>We do not share your tokens with third parties (only Meta and TikTok APIs, which is the purpose).</li>
        <li>We do not train AI models on your private content.</li>
      </ul>

      <h2>5. Third-party services we use</h2>
      <ul>
        <li>Anthropic (Claude AI) — for content generation. Your prompts may be processed by them under their privacy policy.</li>
        <li>Railway/Vercel — hosting providers.</li>
        <li>DigitalOcean — media storage.</li>
        <li>Meta (Facebook/Instagram) — official Graph API.</li>
        <li>TikTok — official Content Posting API.</li>
      </ul>

      <h2>6. Data retention</h2>
      <p>
        We keep your data while your account is active. If you delete your account, we delete all your data within 30 days.
      </p>

      <h2>7. Your rights (LGPD/GDPR)</h2>
      <ul>
        <li>Right to access your data</li>
        <li>Right to correct your data</li>
        <li>Right to delete your data</li>
        <li>Right to export your data</li>
        <li>Right to revoke authorization at any time</li>
      </ul>
      <p>
        To exercise any of these rights, email <a href="mailto:privacy@silveirastack.com.br">privacy@silveirastack.com.br</a>.
      </p>

      <h2>8. Data deletion</h2>
      <p>
        Request full deletion at <a href="/data-deletion">silveirastack.com.br/data-deletion</a>. Processed within 30 days.
      </p>

      <h2>9. Children</h2>
      <p>Our service is not intended for users under 18. We don't knowingly collect data from minors.</p>

      <h2>10. Contact</h2>
      <p>
        Questions? Email <a href="mailto:privacy@silveirastack.com.br">privacy@silveirastack.com.br</a>.
      </p>
    </div>
  );
}
