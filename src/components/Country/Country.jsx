import { useState } from "react";
import "./country.css";
const Country = ({ country, handleVisitedCountries }) => {
  const [visited, setVisited] = useState(false);
  // console.log(country);
  const handleVisited = () => {
    /* if (visited) {
      setVisited(false);
    } else {
      setVisited(true);
    } */
    // setVisited(visited ? false : true);
    setVisited(!visited);
    handleVisitedCountries(country);
  };
  return (
    <div className={`country ${visited && "country-visited"}`}>
      <img src={country?.flags?.flags?.png} alt={country?.flags?.flags?.alt} />
      <h2 style={{ marginTop: "5px" }}>Name: {country?.name?.common} </h2>
      <p>Capital: {country?.capital?.capital} </p>
      <p>Population: {country?.population?.population} </p>
      <small className="big-small">
        Area: {country?.area?.area} <span></span>
        {country.area.area > 300000 ? "Big County" : "Small Country"}
      </small>
      <br />
      <button className="btn" onClick={handleVisited}>
        {visited ? "Visited" : "Not Visited"}
      </button>
      <br />
    </div>
  );
};

export default Country;
