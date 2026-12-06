"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 36 36" fill="none">
        <rect x="2" y="2" width="32" height="32" rx="11" fill="currentColor" />
        <path
          d="M11 23.5V12.5h6.2a4.1 4.1 0 0 1 0 8.2H11m10.5-2.6 3.2 5.4"
          stroke="#17182D"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2.5 16 5v4.4c0 3.8-2.6 6.5-6 8.1-3.4-1.6-6-4.3-6-8.1V5l6-2.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m7.5 9.8 1.7 1.7 3.4-3.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M2.5 10s2.7-5 7.5-5 7.5 5 7.5 5-2.7 5-7.5 5-7.5-5-7.5-5Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 3 17 17M8.2 5.3A7.3 7.3 0 0 1 10 5c4.8 0 7.5 5 7.5 5a12 12 0 0 1-2.2 2.7M5.5 5.8C3.5 7.1 2.5 10 2.5 10s2.7 5 7.5 5c.8 0 1.5-.2 2.2-.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LoginForm() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      "L’authentification sera disponible une fois le service de connexion raccordé.",
    );
  }

  return (
    <main className="auth-shell">
      <div className="auth-frame">
        <section className="brand-panel" aria-label="Présentation de PayPilot">
          <div className="brand-panel-glow" aria-hidden="true" />
          <Link className="brand-lockup" href="/" aria-label="PayPilot, accueil">
            <BrandMark />
            <span>paypilot</span>
          </Link>

          <div className="brand-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              LA PAIE, EN PLUS SIMPLE
            </p>
            <h1>
              Vos équipes
              <br />
              méritent mieux
              <br />
              qu’un <span>tableur.</span>
            </h1>
            <p className="brand-description">
              La gestion de la paie pensée pour vous faire gagner du temps et
              garder l’esprit tranquille.
            </p>
          </div>

          <div className="payroll-card" aria-label="Aperçu de votre tableau de bord">
            <div className="payroll-card-top">
              <div>
                <p className="card-overline">VOTRE PROCHAINE PAIE</p>
                <p className="payroll-month">Mai 2026</p>
              </div>
              <span className="status-pill">
                <span />
                En préparation
              </span>
            </div>
            <div className="payroll-card-bottom">
              <div>
                <p className="card-overline">COLLABORATEURS</p>
                <div className="avatar-stack" aria-label="Équipe de 24 personnes">
                  <span className="avatar avatar-one">AM</span>
                  <span className="avatar avatar-two">JL</span>
                  <span className="avatar avatar-three">SK</span>
                  <span className="avatar avatar-more">+21</span>
                </div>
              </div>
              <div className="chart" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>

          <div className="brand-footnote">
            <ShieldIcon />
            <span>Vos données de paie restent confidentielles.</span>
          </div>
          <span className="panel-orbit panel-orbit-one" aria-hidden="true" />
          <span className="panel-orbit panel-orbit-two" aria-hidden="true" />
        </section>

        <section className="form-panel" aria-labelledby="login-title">
          <div className="form-topline">
            <span className="mobile-brand">
              <BrandMark />
              <span>paypilot</span>
            </span>
            <span className="secure-label">
              <ShieldIcon />
              CONNEXION SÉCURISÉE
            </span>
          </div>

          <div className="form-content">
            <div className="welcome-icon" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d="M7 23.5V10.8c0-1 .8-1.8 1.8-1.8h14.4c1 0 1.8.8 1.8 1.8v12.7"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M5 23.5h22M11 14h10m-10 4h6"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="m21.5 21.5 1.6 1.6 3.4-3.6"
                  stroke="#68764E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="form-kicker">VOTRE ESPACE DE TRAVAIL</p>
            <h2 id="login-title">Ravi de vous revoir.</h2>
            <p className="form-intro">
              Connectez-vous pour retrouver votre espace de gestion de la paie.
            </p>

            <form className="login-form" onSubmit={handleSubmit}>
              <label className="field-label" htmlFor="email">
                Adresse e-mail
              </label>
              <input
                className="form-input"
                id="email"
                name="email"
                type="email"
                placeholder="vous@entreprise.fr"
                autoComplete="email"
                required
              />

              <div className="password-label-row">
                <label className="field-label" htmlFor="password">
                  Mot de passe
                </label>
                <a className="text-link" href="mailto:support@paypilot.fr">
                  Besoin d’aide ?
                </a>
              </div>
              <div className="password-input-wrap">
                <input
                  className="form-input"
                  id="password"
                  name="password"
                  type={passwordVisible ? "text" : "password"}
                  placeholder="Saisissez votre mot de passe"
                  autoComplete="current-password"
                  required
                />
                <button
                  className="password-toggle"
                  type="button"
                  onClick={() => setPasswordVisible((visible) => !visible)}
                  aria-label={
                    passwordVisible
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  aria-pressed={passwordVisible}
                >
                  <EyeIcon visible={passwordVisible} />
                </button>
              </div>

              <label className="remember-option">
                <input type="checkbox" name="remember" />
                <span className="custom-checkbox" aria-hidden="true">
                  <svg viewBox="0 0 12 12" fill="none">
                    <path
                      d="m2 6 2.5 2.5L10 3"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>Rester connecté</span>
              </label>

              <button className="submit-button" type="submit">
                <span>Se connecter</span>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4 10h12m-5-5 5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <p className="form-notice" role="status" aria-live="polite">
                {notice}
              </p>
            </form>

            <div className="form-divider">
              <span />
              <span>UNE QUESTION ?</span>
              <span />
            </div>
            <p className="signup-note">
              L’accès à PayPilot est géré par votre entreprise.
              <br />
              <span>Contactez votre administrateur pour obtenir un compte.</span>
            </p>
          </div>

          <footer className="form-footer">
            <span>© 2026 PayPilot</span>
            <span className="footer-dot" />
            <span>La paie, l’esprit léger.</span>
          </footer>
        </section>
      </div>
    </main>
  );
}
