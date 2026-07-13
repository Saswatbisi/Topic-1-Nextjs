export default function FeatureCard({ title, desc, tag }) {
  return (
    <div className="featureCard">
      <div className="cardHeader">
        <span className="badge">{tag}</span>
      </div>
      <h3 className="cardTitle">{title}</h3>
      <p className="cardDesc">{desc}</p>
    </div>
  );
}
