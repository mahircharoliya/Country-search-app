import { Link } from "react-router-dom";

const CountryCard = ({ country }) => {
  const displayName =
    country.translations?.eng?.common || country.name?.common || country.name;

  return (
    <div className="card horizontal">
      <img className="card__img" src={country.flags.png} alt={displayName} />
      <div className="card__body">
        <h3 className="card__title">{displayName}</h3>
        <p className="card__meta">
          Code: <strong>{country.cca3}</strong> • Region:{" "}
          <strong>{country.region}</strong>
        </p>
        <p className="card__borders">
          Borders: {country.borders?.join(", ") || "None"}
        </p>
        <Link className="card__link" to={`/country/${country.cca3}`}>
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CountryCard;
