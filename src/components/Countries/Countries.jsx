import { use } from "react";
import Country from "../Country/Country";
import "./countries.css";

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);
  // console.log(countries);
  return (
    <div className="countries">
      {countries.map((country) => (
        <Country key={country.ccn3.ccn3} country={country}></Country>
      ))}
    </div>
  );
};

export default Countries;
