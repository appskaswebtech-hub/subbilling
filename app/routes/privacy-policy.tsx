// app/routes/privacy-policy.tsx
//
// Public privacy policy, served at /privacy-policy. This is the URL given in the
// Shopify App Store listing.
//
// Anyone can open it: there is no loader and no authenticate call. It sits
// outside the /app layout, like $.tsx, so Polaris and App Bridge aren't
// available. All styling is in the CSS string below, which keeps the page in
// one file.
//
// Keep the text in step with what the code does. In particular, don't promise
// automatic deletion beyond what webhooks.app.uninstalled.tsx actually deletes.

import type { MetaFunction } from "@remix-run/node";

// ─── Editable details ─────────────────────────────────────────
const APP_NAME      = "Smart Subscriptions";
const COMPANY       = "Kaswebtech Solutions";
const CONTACT_EMAIL = "apps@kaswebtechsolutions.com";
const LAST_UPDATED  = "December 22, 2026";

export const meta: MetaFunction = () => [
  { title: `Privacy Policy | ${APP_NAME}` },
  {
    name: "description",
    content: `How ${COMPANY} collects, uses and protects information in the ${APP_NAME} Shopify app.`,
  },
];

// Class names carry a pp- prefix so they can't clash with other styles.
const CSS = `
  .pp-page {
    min-height: 100vh;
    margin: 0;
    padding: 48px 20px;
    background: #f6f6f7;
    color: #202223;
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .pp-card {
    max-width: 760px;
    margin: 0 auto;
    padding: 48px;
    background: #ffffff;
    border: 1px solid #e3e3e3;
    border-radius: 12px;
  }
  .pp-eyebrow {
    margin: 0 0 8px;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #6d7175;
  }
  .pp-card h1 {
    margin: 0;
    font-size: 30px;
    line-height: 1.2;
    font-weight: 700;
  }
  .pp-updated {
    margin: 8px 0 32px;
    font-size: 13px;
    color: #6d7175;
  }
  .pp-card h2 {
    margin: 36px 0 12px;
    font-size: 19px;
    line-height: 1.3;
    font-weight: 650;
  }
  .pp-card h3 {
    margin: 20px 0 8px;
    font-size: 15px;
    font-weight: 600;
  }
  .pp-card p,
  .pp-card li {
    font-size: 15px;
    line-height: 1.65;
  }
  .pp-card p { margin: 0 0 12px; }
  .pp-card ul { margin: 0 0 12px; padding-left: 22px; }
  .pp-card li { margin-bottom: 6px; }
  .pp-card a { color: #2c6ecb; text-decoration: underline; }
  .pp-card a:hover { color: #1f5199; }
  .pp-contact {
    margin-top: 12px;
    padding: 16px 20px;
    background: #f6f6f7;
    border-radius: 8px;
  }
  .pp-contact p { margin: 0; }
  .pp-footer {
    margin-top: 40px;
    padding-top: 20px;
    border-top: 1px solid #e3e3e3;
    font-size: 13px;
    color: #6d7175;
  }
  @media (max-width: 600px) {
    .pp-page { padding: 16px 12px; }
    .pp-card { padding: 28px 20px; }
    .pp-card h1 { font-size: 24px; }
    .pp-card h2 { font-size: 17px; margin-top: 28px; }
  }
`;

export default function PrivacyPolicy() {
  const mailto = `mailto:${CONTACT_EMAIL}`;

  return (
    <div className="pp-page">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <main className="pp-card">
        <p className="pp-eyebrow">{APP_NAME}</p>
        <h1>Privacy Policy</h1>
        <p className="pp-updated">Last updated: {LAST_UPDATED}</p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            {APP_NAME} (“the App”) is a Shopify app run by {COMPANY} (“we”, “us”,
            “our”). It lets Shopify merchants sell subscriptions, prepaid plans and
            product bundles.
          </p>
          <p>
            This policy explains what information the App collects, how we use it,
            and the choices you have. It covers merchants who install the App and
            the merchants’ customers whose subscriptions the App manages. We process
            customer information on the merchant’s behalf and under the merchant’s
            instructions.
          </p>
        </section>

        <section>
          <h2>2. Information we collect</h2>

          <h3>From merchants</h3>
          <ul>
            <li>Your shop domain and basic store details provided by Shopify.</li>
            <li>
              The name and email address of the store owner or staff member who
              signs in to the App, as provided by Shopify.
            </li>
            <li>The access token Shopify issues so the App can work with your store.</li>
            <li>
              Your App settings, including a notification email address and, if you
              choose to connect one, your own email (SMTP) server details. We store
              the SMTP password encrypted.
            </li>
            <li>
              Your App plan and billing status. Charges for the App are handled
              through Shopify Billing.
            </li>
          </ul>

          <h3>About merchants’ customers</h3>
          <p>
            The App receives this information through Shopify’s APIs and webhooks:
          </p>
          <ul>
            <li>Shopify customer ID and email address.</li>
            <li>
              Subscription details, such as products, price, billing frequency,
              next billing date and status.
            </li>
            <li>Billing attempts and their outcomes.</li>
            <li>
              The details needed to set up and invoice prepaid subscriptions, such
              as the order and delivery information Shopify needs to create them.
            </li>
          </ul>
          <p>
            Shopify processes all card payments. The App never receives or stores
            full card numbers.
          </p>

          <h3>From customer account pages</h3>
          <p>
            When a customer views or manages a subscription in the store’s customer
            account pages, the App’s extension sends requests to our server to show
            the subscription and carry out the action, such as pausing, resuming or
            cancelling.
          </p>
        </section>

        <section>
          <h2>3. How we use information</h2>
          <ul>
            <li>To create, manage, renew and bill subscriptions.</li>
            <li>
              To send payment requests for prepaid subscriptions, either as a
              Shopify invoice or through the merchant’s own email server.
            </li>
            <li>To send merchants notifications they have turned on.</li>
            <li>To show merchants analytics and activity inside the App.</li>
            <li>To provide support and fix problems.</li>
            <li>To bill merchants for their App plan.</li>
          </ul>
          <p>We don’t use this information for advertising.</p>
        </section>

        <section>
          <h2>4. How we share information</h2>
          <p>We share information only as needed to run the App:</p>
          <ul>
            <li>
              <strong>Shopify</strong>, which hosts the store and processes orders
              and payments.
            </li>
            <li>
              <strong>The merchant’s email server</strong>, only if the merchant
              connects one to send payment emails.
            </li>
            <li>
              <strong>Hosting and infrastructure providers</strong> that run our
              servers and database for us.
            </li>
            <li>
              <strong>Authorities</strong>, where the law requires it or to protect
              our rights and users.
            </li>
          </ul>
          <p>We don’t sell personal information.</p>
        </section>

        <section>
          <h2>5. How long we keep information</h2>
          <p>
            We keep information while the App is installed on a store. When a
            merchant uninstalls the App, we delete that store’s sign-in data,
            settings and subscription records from our database. A merchant can
            email us to have any remaining records deleted.
          </p>
        </section>

        <section>
          <h2>6. Security</h2>
          <p>
            All traffic to the App uses HTTPS. We encrypt stored email server
            passwords and limit access to our systems to people who need it to run
            the App. No system is completely secure, but we work to protect the
            information we hold.
          </p>
        </section>

        <section>
          <h2>7. Your rights</h2>
          <p>
            Depending on where you live, laws such as the GDPR and the CCPA may give
            you the right to access, correct or delete your personal information,
            or to object to how it is used.
          </p>
          <ul>
            <li>
              <strong>Customers:</strong> please contact the store you bought from
              first. The store controls your information, and we act on its
              instructions.
            </li>
            <li>
              <strong>Merchants and customers:</strong> you can also email us at{" "}
              <a href={mailto}>{CONTACT_EMAIL}</a> and we will respond to your
              request.
            </li>
          </ul>
        </section>

        <section>
          <h2>8. Cookies</h2>
          <p>
            The App doesn’t use advertising or tracking cookies. It uses only what
            Shopify needs to sign merchants in to the App.
          </p>
        </section>

        <section>
          <h2>9. Children</h2>
          <p>
            The App is meant for businesses and is not directed at children. We
            don’t knowingly collect information from children.
          </p>
        </section>

        <section>
          <h2>10. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. When we do, we change the
            “Last updated” date at the top of this page.
          </p>
        </section>

        <section>
          <h2>11. Contact us</h2>
          <p>Questions about this policy or your information? Get in touch:</p>
          <div className="pp-contact">
            <p>
              <strong>{COMPANY}</strong>
            </p>
            <p>
              <a href={mailto}>{CONTACT_EMAIL}</a>
            </p>
          </div>
        </section>

        <p className="pp-footer">
          © {LAST_UPDATED.slice(-4)} {COMPANY}. {APP_NAME} is a Shopify app.
        </p>
      </main>
    </div>
  );
}
