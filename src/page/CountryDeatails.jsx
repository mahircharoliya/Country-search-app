import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllCountries } from "../service/CountryApi";

const CountryDetails = () => {
  const { countryName } = useParams();
  const [country, setCountry] = useState(null);
  const [allCountries, setAllCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getAllCountries().then((data) => {
      setAllCountries(data);
      const found = data.find(
        (c) =>
          c.name.common.toLowerCase() === countryName.toLowerCase() ||
          (c.cca3 && c.cca3.toLowerCase() === countryName.toLowerCase()),
      );
      setCountry(found || null);
      setLoading(false);
    });
  }, [countryName]);

  if (loading) return <p>Loading...</p>;
  if (!country) return <p>Country not found.</p>;

  return (
    <div>
      <img src={country.flags.png} alt={country.name.common} />
      <h2>{country.name.common}</h2>
      <p>Code: {country.cca3}</p>
      <p>Region: {country.region}</p>

      <h4>Borders:</h4>
      {country.borders?.length ? (
        <ul>
          {country.borders.map((b) => {
            const borderCountry = allCountries.find((c) => c.cca3 === b);
            const borderName =
              borderCountry?.translations?.eng?.common ||
              borderCountry?.name?.common ||
              b;
            return (
              <li key={b}>
                <Link to={`/country/${b}`}>{borderName}</Link>
              </li>
            );
          })}
        </ul>
      ) : (
        "None"
      )}
    </div>
  );
};

export default CountryDetails;
