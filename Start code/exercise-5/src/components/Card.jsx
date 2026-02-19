export default function Card({ cardData }) {
  return (
    <div className="card">
      <img
        src={cardData.image}
        alt={cardData.name}
        className="card-image"
      />

      <div className="card-content">
        <h3>{cardData.name}</h3>
        <span className="subtitle">{cardData.subtitle}</span>
        <p>{cardData.description}</p>
      </div>
    </div>
  );
}
