import "./country.css";
const Country = ({ country }) => {
  console.log(country);
  const handleVisited = () => {
    console.log("btn clicked");
  };
  return (
    <div className="country">
      <img src={country?.flags?.flags?.png} alt={country?.flags?.flags?.alt} />
      <h2 style={{ marginTop: "5px" }}>Name: {country?.name?.common} </h2>
      <p>Capital: {country?.capital?.capital} </p>
      <p>Population: {country?.population?.population} </p>
      <small className="big-small">
        Area: {country?.area?.area}{" "}
        {country.area.area > 300000 ? "Big County" : "Small Country"}{" "}
      </small>
      <br />
      <button className="btn" onClick={handleVisited}>
        Not Visited
      </button>
      <br />
    </div>
  );
};

export default Country;
