/**
 * Seals and payment marks that sit directly under every form's submit button
 * (owner, 2026-11-05). Each line is a fact stated elsewhere on the site: the
 * site and order form run over HTTPS with payment on PayPal's own checkout,
 * every order gets a free digital proof, and UK delivery is free (owner, 2026-11-05).
 */
const CARDS: [string, string][] = [
  ["visa", "Visa"],
  ["mastercard", "Mastercard"],
  ["amex", "American Express"],
  ["discover", "Discover"],
  ["apple-pay", "Apple Pay"],
  ["google-pay", "Google Pay"],
];

const SEALS = [
  {
    label: "SSL Secure Checkout",
    path: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  },
  { label: "Free Digital Proof", path: "M9 12l2 2 4-4M7 3h7l5 5v13H7z" },
  { label: "Free UK Delivery", path: "M3 7h11v9H3zM14 10h4l3 3v3h-7zM6 19a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z" },
];

export default function FormSeals({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`form-seals ${compact ? "form-seals--compact" : ""}`.trim()}>
      <ul className="form-seals__list" aria-label="Ordering with The Wax Papers">
        {SEALS.map((seal) => (
          <li key={seal.label}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={seal.path} />
            </svg>
            <span>{seal.label}</span>
          </li>
        ))}
      </ul>
      <div className="form-seals__pay">
        <span className="form-seals__pp">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/badges/paypal.svg" alt="" width={20} height={20} loading="lazy" decoding="async" />
          We accept <b>PayPal</b>
        </span>
        <span className="form-seals__cards">
          <span className="form-seals__logos">
            {CARDS.map(([file, name]) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={file} src={`/badges/${file}.svg`} alt={name} width={40} height={25} loading="lazy" decoding="async" />
            ))}
          </span>
          Pay by card through PayPal
        </span>
      </div>
    </div>
  );
}
