export const metadata = { title: 'Data Deletion — Silveira Stack' };

export default function DataDeletionPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 prose prose-invert">
      <h1>Data deletion request</h1>

      <p>
        You can request full deletion of your Silveira Stack data at any time. We
        process all requests within 30 days as required by LGPD (Brazil) and GDPR
        (EU).
      </p>

      <h2>How to request</h2>

      <h3>Option 1: From within the app (instant)</h3>
      <ol>
        <li>Log in to your dashboard</li>
        <li>Go to <strong>Settings → Account</strong></li>
        <li>Click <strong>Delete my account</strong></li>
        <li>Confirm by typing your email</li>
      </ol>
      <p>Your data is purged from our systems immediately, with backups removed within 30 days.</p>

      <h3>Option 2: By email</h3>
      <p>
        Send an email to <a href="mailto:privacy@silveirastack.com.br">privacy@silveirastack.com.br</a> with:
      </p>
      <ul>
        <li>Subject: "Data Deletion Request"</li>
        <li>Email associated with your account</li>
        <li>Confirmation that you want all data permanently deleted</li>
      </ul>

      <h2>What gets deleted</h2>
      <ul>
        <li>User profile (name, email, password hash)</li>
        <li>Workspace data (settings, configurations)</li>
        <li>Connected social account tokens (immediately revoked)</li>
        <li>Posts, automations, AI generation history</li>
        <li>API tokens (immediately revoked)</li>
        <li>Media files in our S3 storage</li>
        <li>Backups (within 30 days)</li>
      </ul>

      <h2>What we may keep</h2>
      <p>
        Per legal obligations, we may retain anonymized aggregate metrics and any
        billing records required by Brazilian tax law (kept for 5 years per Receita Federal).
      </p>

      <h2>Revoking Instagram/TikTok permissions</h2>
      <p>
        Even after deleting your Silveira Stack account, you can also revoke our app's
        permissions directly on those platforms:
      </p>
      <ul>
        <li>
          <a href="https://www.facebook.com/settings?tab=business_tools" target="_blank" rel="noopener">
            Meta Business Tools
          </a>
        </li>
        <li>
          <a href="https://www.tiktok.com/setting?tab=connected_apps" target="_blank" rel="noopener">
            TikTok Connected Apps
          </a>
        </li>
      </ul>
    </div>
  );
}
