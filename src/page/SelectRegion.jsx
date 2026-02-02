import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllCountries } from "../service/CountryApi";
import CountryCard from "../componantes/CountryCard";

const SelectedRegion = ({ search, filter, sort }) => {
  const { regionName } = useParams();
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    getAllCountries().then((data) => {
      setCountries(data.filter((c) => c.region === regionName));
    });
  }, [regionName]);

  const filtered = countries
    .filter((c) => {
      const term = (search || "").toLowerCase();
      const matchSearch =
        !term ||
        c.name.common.toLowerCase().includes(term) ||
        (c.cca3 || "").toLowerCase().includes(term);

      const matchFilter =
        filter === "all" ||
        (filter === "independent" && c.independent) ||
        (filter === "dependent" && !c.independent);

      return matchSearch && matchFilter;
    })
    .sort((a, b) => {
      if (sort === "name-desc")
        return b.name.common.localeCompare(a.name.common);
      if (sort === "code-asc")
        return (a.cca3 || "").localeCompare(b.cca3 || "");
      if (sort === "code-desc")
        return (b.cca3 || "").localeCompare(a.cca3 || "");
      return a.name.common.localeCompare(b.name.common);
    });

  return (
    <div>
      {filtered.length === 0 ? (
        <p>No countries found for region: {regionName}</p>
      ) : (
        <div className="grid">
          {filtered.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SelectedRegion;
