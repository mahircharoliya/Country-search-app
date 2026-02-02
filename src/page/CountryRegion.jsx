import { Link } from "react-router-dom";

const regions = ["Africa", "Americas", "Asia", "Europe", "Oceania"];

const CountryRegion = () => {
  return (
    <div>
      <h2>Select a Region</h2>
      {regions.map((region) => (
        <Link key={region} to={`/region/${region}`}>
          <p>{region}</p>
        </Link>
      ))}
    </div>
  );
};

export default CountryRegion;
