export const StatCard = ({ label, value, tone = "neutral" }) => (
  <article className={`stat-card ${tone}`}>
    <p>{label}</p>
    <h3>{value}</h3>
  </article>
);
