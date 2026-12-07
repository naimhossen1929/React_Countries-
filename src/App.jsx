import { Suspense } from "react";
import "./App.css";
import Countries from "./components/Countries/Countries";

const fetchCountries = async () => {
  const res = await fetch("https://openapi.programming-hero.com/api/all");
  return res.json();
};

function App() {
  const countriesPromise = fetchCountries();
  return (
    <>
      <h1 style={{ textAlign: "center", color: "#90B800" }}>
        Word Tour with React
      </h1>
      <Suspense fallback={<p>Countries loading...</p>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
