import { Link } from "react-router-dom";

export const AuthLayout = ({
  title,
  subtitle,
  alternateText,
  alternateLink,
  alternateLabel,
  children,
}) => (
  <main className="auth-page">
    <section className="auth-card">
      <p className="badge">To-Do List Harian</p>
      <h1>{title}</h1>
      <p className="auth-subtitle">{subtitle}</p>

      {children}

      <p className="auth-alt">
        {alternateText} <Link to={alternateLink}>{alternateLabel}</Link>
      </p>
    </section>
  </main>
);
