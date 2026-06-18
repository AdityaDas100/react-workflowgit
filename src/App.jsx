import React, { useState, lazy, Suspense } from "react";
// import Navbar from "./components/Navbar";

const Search = React.lazy(() => import("./components/Search"));
const Navbar = React.lazy(() => import("./components/Navbar"));

function App() {
  const fetchSuggestions = async (query) => {
    const response = await fetch(`https://dummyjson.com/recipes/search?q=${query}`);
    if (!response.ok) {
      throw new Error("Invalid Network response");
    }
    const result = await response.json();
    return result.recipes;
  };

  function myDebounceSearch(fn, delay) {
    let timerId;
    return function (...args) {
      // Return a promise that the Search component can safely await
      return new Promise((resolve, reject) => {
        clearTimeout(timerId);
        timerId = setTimeout(async () => {
          try {
            const result = await fn.apply(this, args);
            resolve(result); // Pass the API data back to the component
          } catch (error) {
            reject(error);
          }
        }, delay);
      });
    };
  }

  const mySearch = myDebounceSearch(fetchSuggestions, 2000);

  return (
    <Suspense>
      <Search
        placeholder={"Enter your recepies..."}
        fetchSuggestions={mySearch}
        datakey={"name"}
        customLoading={<>Loading Recepies....</>}
        onSelect={(res) => {}}
        onChange={(input) => {}}
        onBlur={(e) => {}}
        customStyle={{}}
      />
      <Navbar></Navbar>
    </Suspense>
  );
}
export default App;
